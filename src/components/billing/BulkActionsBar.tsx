import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Clock, AlertTriangle, Loader2, X } from "lucide-react";
import { tr } from "../../i18n/translate";

type BulkStatus = "Pagado" | "Pendiente" | "Vencido";

type BulkActionsBarProps = {
  /** Cantidad de comprobantes seleccionados */
  count: number;
  /** Cantidad de comprobantes visibles (para "Seleccionar todos") */
  totalVisible: number;
  /** true mientras updateBulkInvoice está en curso */
  busy: boolean;
  onApply: (status: BulkStatus) => void | Promise<void>;
  onClear: () => void;
  onSelectAll: () => void;
};

const STATUS_OPTIONS: {
  value: BulkStatus;
  label: string;
  icon: typeof CheckCircle;
  className: string;
}[] = [
  {
    value: "Pagado",
    label: "Pagado",
    icon: CheckCircle,
    className:
      "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-200 dark:hover:bg-emerald-900/70",
  },
  {
    value: "Pendiente",
    label: "Pendiente",
    icon: Clock,
    className:
      "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-200 dark:hover:bg-yellow-900/70",
  },
  {
    value: "Vencido",
    label: "Vencido",
    icon: AlertTriangle,
    className:
      "bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/40 dark:text-red-200 dark:hover:bg-red-900/70",
  },
];

export default function BulkActionsBar({
  count,
  totalVisible,
  busy,
  onApply,
  onClear,
  onSelectAll,
}: BulkActionsBarProps) {
  const [pending, setPending] = useState<BulkStatus | null>(null);
  const apply = async () => {
    if (!pending) return;
    await onApply(pending);
    setPending(null);
  };
  const clear = () => {
    setPending(null);
    onClear();
  };
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          role="region"
          aria-label={tr("Acciones sobre comprobantes seleccionados")}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-[calc(100%-2rem)] max-w-3xl flex-col gap-3 rounded-2xl border border-[#CDE8E5] bg-white p-3 shadow-xl dark:border-[#616F39] dark:bg-[#0c0f0e] sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Resumen de la selección */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clear}
              disabled={busy}
              aria-label={tr("Deseleccionar todo")}
              title={tr("Deseleccionar todo")}
              className="rounded-full p-1.5 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-[#4D869C] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <X size={16} />
            </button>
            <div className="text-sm leading-tight">
              <p className="font-semibold" aria-live="polite">
                {count === 1
                  ? tr("1 comprobante seleccionado")
                  : tr("{count} comprobantes seleccionados", { count })}
              </p>
              {count < totalVisible && (
                <button
                  type="button"
                  onClick={onSelectAll}
                  disabled={busy}
                  className="text-xs text-[#4D869C] underline-offset-2 hover:underline disabled:opacity-40"
                >
                  {tr("Seleccionar los {total} visibles", {
                    total: totalVisible,
                  })}
                </button>
              )}
            </div>
          </div>
          {pending === null ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs opacity-70">
                {tr("Marcar como")}
              </span>
              {STATUS_OPTIONS.map(({ value, label, icon: Icon, className }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setPending(value)}
                  disabled={busy}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-[#4D869C] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
                >
                  <Icon size={14} />
                  {tr(label)}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm">
                {tr("¿Pasar {count} a {status}?", {
                  count,
                  status: pending,
                })}
              </span>
              <button
                type="button"
                onClick={apply}
                disabled={busy}
                className="inline-flex min-w-24 items-center justify-center gap-1.5 rounded-xl bg-[#4D869C] px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#4D869C] disabled:cursor-wait disabled:opacity-60"
              >
                {busy ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    {tr("Aplicando...")}
                  </>
                ) : (
                  tr("Confirmar")
                )}
              </button>
              <button
                type="button"
                onClick={() => setPending(null)}
                disabled={busy}
                className="rounded-xl px-3 py-2 text-xs font-semibold opacity-70 transition-opacity hover:opacity-100 disabled:opacity-40"
              >
                {tr("Cancelar")}
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}