import React from "react";
import Invoice from "./Invoice";
import type {
  InvoiceContainerProps,
  Invoice as InvoiceType,
  DisplayCategory,
} from "../../types/billing";
import { tr } from "../../i18n/translate"; // ajustá la ruta

const InvoiceContainer = ({
  invoices,
  categories,
  busyId,
  invoicesBulkSelected,
  handleCheckbox,
  onMove,
  onChangeStatus,
}: InvoiceContainerProps) => {
  return (
    <div className="max-h-128 overflow-auto">
      <table className="w-full min-w-208 border-collapse text-left">
        <thead className="sticky top-0 z-10 bg-[#EEF7FF] text-xs uppercase tracking-wide dark:bg-[#2f3320]">
          <tr className="border-b border-[#CDE8E5] dark:border-[#616F39]">
            <th className="px-4 py-3 font-semibold opacity-70">
              {tr("Servicio")}
            </th>
            <th className="px-4 py-3 text-right font-semibold opacity-70">
              {tr("Importe")}
            </th>
            <th className="px-4 py-3 font-semibold opacity-70">
              {tr("Proveedor")}
            </th>
            <th className="px-4 py-3 font-semibold opacity-70">
              {tr("Categoría")}
            </th>
            <th className="px-4 py-3 text-right font-semibold opacity-70">
              {tr("Acciones")}
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#CDE8E5] dark:divide-[#f3f5f0]">
          {invoices.map((invoice) => (
            <Invoice
              key={invoice.id}
              invoice={invoice}
              categories={categories}
              busyId={busyId}
              isSelected={invoicesBulkSelected.includes(invoice.id)}
              handleCheckbox={handleCheckbox}
              onMove={onMove}
              onChangeStatus={onChangeStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceContainer;
