import React from "react";
import { Loader2, Mail, ArrowLeftRight } from "lucide-react";
import {
  dateFormat,
  moneyFormat,
  getSourceLabel,
} from "../../utils/billingFormat";
import ProviderImg from "./ProviderImg";
import type { InvoiceProps } from "../../types/types";
import { tr } from "../../i18n/translate";

const Invoice = ({
  invoice,
  categories,
  busyId,
  isSelected,
  handleCheckbox,
  onMove,
  onChangeStatus,
}: InvoiceProps) => {
  const isBusy = busyId === invoice.id;
  return (
    <tr className="align-middle bg-yellow transition-colors hover:bg-black/5 dark:hover:bg-black/20">
      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            className="cursor-pointer"
            type="checkbox"
            name={invoice.service}
            value={invoice.id}
            checked={isSelected}
            onChange={handleCheckbox}
          />
          <span className="font-semibold">{invoice.service}</span>
          {invoice.source && (
            <span className="text-xs opacity-60">
              {getSourceLabel(invoice.source)}
            </span>
          )}
        </div>

        <p className="mt-0.5 text-xs opacity-60">
          {dateFormat(invoice.issueDate)}
          {invoice.invoiceNumber ? ` · N° ${invoice.invoiceNumber}` : ""}
        </p>
      </td>

      <td className="whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums">
        {invoice.amount > 0 ? (
          moneyFormat(invoice.amount, invoice.currency)
        ) : (
          <span className="opacity-60">{tr("Sin importe")}</span>
        )}
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center">
            <ProviderImg provider={invoice.provider} />
          </span>

          <span className="truncate text-sm opacity-80">
            {invoice.provider || tr("Sin proveedor")}
          </span>
        </div>
      </td>

      <td className="px-4 py-3">
        <select
          value={invoice.category}
          disabled={isBusy}
          onChange={(e) => onMove(invoice, e.target.value)}
          aria-label={tr("Cambiar categoría")}
          className="max-w-44 rounded-xl border border-[#CDE8E5] bg-white px-3 py-2 text-sm text-[#4D869C] outline-none transition-colors focus:border-[#4D869C] disabled:cursor-wait disabled:opacity-50 dark:border-[#616F39] dark:bg-black/20 dark:text-white"
        >
          {categories.map((category) => (
            <option key={category.name} value={category.name}>
              {tr(category.name)}
            </option>
          ))}
        </select>
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          {invoice.emailUrl && (
            <a
              href={invoice.emailUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={tr("Abrir el mail original en Gmail")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#4D869C] px-3 py-2 text-xs font-semibold transition-colors hover:bg-[#EEF7FF] dark:border-[#A7D129] dark:hover:bg-black/30"
            >
              <Mail size={14} />
              {tr("Abrir correo")}
            </a>
          )}

          <div className="flex items-center gap-1.5">
            {isBusy ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <ArrowLeftRight size={15} className="opacity-60" />
            )}
            <select
              value={invoice.status}
              disabled={isBusy}
              onChange={(e) => onChangeStatus(invoice, e.target.value)}
              aria-label={tr("Cambiar estado del comprobante")}
              title={tr("Cambiar estado")}
              className="max-w-36 cursor-pointer rounded-xl border border-[#CDE8E5] bg-white px-3 py-2 text-xs font-semibold outline-none transition-colors focus:border-[#4D869C] disabled:cursor-wait disabled:opacity-50 dark:border-[#616F39] dark:bg-black/20 dark:text-white"
            >
              <option value="Pagado">{tr("Pagado")}</option>
              <option value="Pendiente">{tr("Pendiente")}</option>
              <option value="Vencido">{tr("Vencido")}</option>
            </select>
          </div>
        </div>
      </td>
    </tr>
  );
};

export default Invoice;
