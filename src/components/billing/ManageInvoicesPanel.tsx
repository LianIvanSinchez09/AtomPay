import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle,
  FileText,
  Loader2,
  Mail,
  Trash2,
  Settings2,
} from "lucide-react";
import "./billing.css";
import {
  getServices,
  updateInvoice,
  uploadManualInvoice,
} from "../../services/billingService";
import type { DisplayCategory, Invoice } from "../../types/types";
import { deleteInvoice, moveInvoice } from "../../services/billingService";
import {
  dateFormat,
  moneyFormat,
  sourceLabels,
} from "../../utils/billingFormat";
import { errorMessage } from "../../services/apiError";
import SortBy from "../Filters/SortBy";
import FilterBy from "../Filters/FilterBy";
import InvoiceContainer from "./InvoiceContainer";
import { source } from "motion/react-client";
import type { ManageinvoicesPanelProps } from "../../types/types";
import { tr } from "../../i18n/translate";

/**
 * Listado de comprobantes: cambiar de categoría, abrir el mail original o
 * eliminar el comprobante. Eliminar no borra el mail.
 */
export default function ManageinvoicesPanel({
  invoices,
  categories,
  onChanged,
}: ManageinvoicesPanelProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [ConfirmMarkAsPaid, setConfirmMarkAsPaid] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [services, setServices] = useState<BillableService[]>([]);

  const loadServices = async () => {
    try {
      setServices(await getServices());
      setServicesError(null);
    } catch (requestError) {
      setServicesError(errorMessage(requestError));
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);



  useEffect(() => {
    if (!feedback) return;

    const timer = setTimeout(() => setFeedback(null), 6000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const handleMove = async (invoice: Invoice, category: string) => {
    if (!category || category === invoice.category) return;

    setBusyId(invoice.id);
    setActionError(null);

    try {
      const rule = await moveInvoice(invoice.id, category);

      setFeedback(
        rule
          ? tr(
              "El comprobante de {service} ahora está en {category}. Los próximos de {sender} van a ir directo a {category}.",
              {
                service: invoice.service,
                category,
                sender: rule.sender,
              },
            )
          : tr("El comprobante de {service} ahora está en {category}.", {
              service: invoice.service,
              category,
            }),
      );
      await onChanged();
    } catch (requestError) {
      setActionError(errorMessage(requestError));
    } finally {
      setBusyId(null);
    }
  };

  const handleMarkAsPaid = async (invoice: Invoice) => {
    setBusyId(invoice.id);
    setActionError(null);
    try {
      invoice.status = "Pagado"
      await updateInvoice(invoice.id, invoice)
      setConfirmMarkAsPaid(null);
      setFeedback(
        tr("Se cambio a pago {service} del {date}.", {
          service: invoice.service,
          date: dateFormat(invoice.issueDate),
        }),
      );
      await onChanged();
    } catch (requestError) {
      setActionError(errorMessage(requestError));
    } finally {
      setBusyId(null);
    }
  };

  const [invoiceState, setInvoiceState] = useState<Invoice[]>(invoices);
  const invoiceCopy = [...invoices];
  const resetFilter = () => setInvoiceState(invoiceCopy);

  const checkProps = (input: string) => {
    const q = input.trim().toLowerCase();
    return invoiceCopy.filter((invoice) =>
      Object.values(invoice).some(
        (value) =>
          (typeof value === "string" || typeof value === "number") &&
          String(value).toLowerCase().includes(q),
      ),
    );
  };

  const search = (input: string) => {
    if (input.length > 0) {
      setInvoiceState(checkProps(input));
    } else {
      resetFilter();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mt-8 overflow-hidden rounded-2xl p-2  border-[#CDE8E5] bg-white shadow-sm dark:border-[#FFFF] dark:bg-[#000000]"
    >
      <div className="flex flex-col gap-5 justify-between border-b border-[#CDE8E5] p-5 dark:border-[#FFFF] md:flex-row md:items-center md:p-6">
        <div>
          <p className="mt-1 text-sm opacity-70">{" "}{tr("Cada comprobante está asociado a una categoría. Si quedó en la equivocada, cambiala; si no querés verlo más, eliminalo.")}{" "}</p>
          <p className="mt-2 text-xs opacity-60">{" "}{tr("Al cambiar la categoría se recuerda el remitente: los comprobantes nuevos de esa dirección van a ir directo a la categoría que elijas.")}{" "}</p>
        </div>
      <div className="flex">
        <FilterBy
          label={tr("Filtrar por")}
          icon={Settings2}
          items={invoices}
          services={services}
          setInvoiceState={setInvoiceState}
        />
        <SortBy
          label={tr("Ordenar por")}
          icon={Settings2}
          items={invoiceState}
          setInvoiceState={setInvoiceState}
        />
        <input
          placeholder={tr("Buscar...")}
          className="bg-[#181d1c] rounded-4xl p-2 w-full" 
          onChange={(e) => search(e.target.value)}
        />
      </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 self-start md:self-auto">
          <span className="rounded-full bg-[#EEF7FF] px-3 py-1 text-xs font-semibold dark:bg-black/20">
            {invoiceState.length}{" "}
            {invoiceState.length === 1 ? tr("comprobante") : tr("comprobantes")}
          </span>

          {invoiceState.filter((invoice) => invoice.amount <= 0).length > 0 && (
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
              {invoiceState.filter((invoice) => invoice.amount <= 0).length}{" "}{tr("sin importe")}{" "}</span>
          )}
        </div>
      </div>
      {actionError && (
        <div className="flex items-start gap-2 border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <p>{actionError}</p>
        </div>
      )}

      {feedback && (
        <div className="flex items-start gap-2 border-b border-[#CDE8E5] bg-[#CDE8E5]/40 px-5 py-3 text-sm dark:border-[#616F39] dark:bg-[#616F39]/40">
          <CheckCircle size={16} className="mt-0.5 shrink-0" />
          <p>{feedback}</p>
        </div>
      )}

      {invoiceState.length === 0 ? (
        <div className="p-8 text-center">
          <FileText size={32} className="mx-auto mb-3 opacity-50" />
          <p className="font-semibold">{" "}{tr("Todavía no hay comprobantes para administrar.")}{" "}</p>
          <p className="mt-1 text-sm opacity-65">{" "}{tr("Cuando se detecten, vas a poder moverlos de categoría o eliminarlos desde acá.")}{" "}</p>
        </div>
      ) : (
        <InvoiceContainer
          invoices={invoiceState}
          busyId={busyId}
          ConfirmMarkAsPaid={ConfirmMarkAsPaid}
          categories={categories}
          onMove={handleMove}
          MarkAsPaid={handleMarkAsPaid}
          onAskDelete={setConfirmMarkAsPaid}
          onCancelDelete={() => setConfirmMarkAsPaid(null)}
        />
      )}
    </motion.section>
  );
}
