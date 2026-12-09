import { motion } from "motion/react";
import { ArrowDown, ArrowUp, CalendarDays, Minus } from "lucide-react";

import type { InvoiceStatus } from "../../types/types";
import type { PeriodComparisonProps } from "../../types/analysisComponents";
import { moneyFormat } from "../../utils/billingFormat";
import { tr } from "../../i18n/translate";
import AskAtomcito from "./AskAtomcito/AskAtomcito";
import { CARD, CardGlow, ICON_CHIP, PANEL } from "./analysisTheme";

const STATUS_DOT: Record<InvoiceStatus, string> = {
  Pagado: "bg-[#4D869C] dark:bg-[#A7D129]",
  Pendiente: "bg-yellow-400",
  Vencido: "bg-red-500",
};

export default function PeriodComparison({
  current,
  previous,
  currency,
  statusBreakdown,
}: PeriodComparisonProps) {
  const difference = current - previous;

  const percentage =
    previous === 0 ? null : Math.round((difference / previous) * 100);

  const increased = difference > 0;
  const unchanged = difference === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`@container ${CARD} p-9`}
    >
      <CardGlow />

      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <h2 className="font-bold text-slate-900 dark:text-white">
            {" "}
            {tr("Comparación mensual")}{" "}
          </h2>

          <p className="text-sm text-slate-500 dark:text-gray-400">
            {" "}
            {tr("Este mes vs. mes anterior")}{" "}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 @lg:grid-cols-2">
        <div className={`min-w-0 ${PANEL} p-4`}>
          <p className="text-xs text-slate-500 dark:text-gray-400">
            {" "}
            {tr("Este mes")}{" "}
          </p>

          <p className="mt-1 wrap-break-word text-lg font-bold text-slate-900 @xl:text-xl dark:text-white">
            {moneyFormat(current, currency)}
          </p>
        </div>

        <div className={`min-w-0 ${PANEL} p-4`}>
          <p className="text-xs text-slate-500 dark:text-gray-400">
            {" "}
            {tr("Mes anterior")}{" "}
          </p>

          <p className="mt-1 wrap-break-word text-lg font-bold text-slate-900 @xl:text-xl dark:text-white">
            {moneyFormat(previous, currency)}
          </p>
        </div>
      </div>

      <div
        className={`mt-5 flex items-center gap-2 text-sm font-semibold ${
          unchanged
            ? "text-slate-500 dark:text-gray-400"
            : increased
              ? "text-red-500"
              : "text-[#4D869C] dark:text-[#A7D129]"
        }`}
      >
        <span className="shrink-0">
          {unchanged ? (
            <Minus size={18} />
          ) : increased ? (
            <ArrowUp size={18} />
          ) : (
            <ArrowDown size={18} />
          )}
        </span>

        <span className="min-w-0">
          {percentage === null
            ? previous === 0
              ? tr("Sin gastos el mes anterior para comparar")
              : tr("Sin variación")
            : increased
              ? tr("{percent}% más que el período anterior", {
                  percent: Math.abs(percentage),
                })
              : tr("{percent}% menos que el período anterior", {
                  percent: Math.abs(percentage),
                })}
        </span>
      </div>

      {statusBreakdown && statusBreakdown.length > 0 && (
        <div className="mt-6 border-t border-[#CDE8E5] pt-4 dark:border-[#3E432E]/60">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            {" "}
            {tr("Estado de los pagos")}{" "}
          </h3>

          <div className="space-y-2">
            {statusBreakdown.map((item) => (
              <div
                key={item.status}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0  ${
                      STATUS_DOT[item.status]
                    }`}
                  />

                  <span className="text-slate-600 dark:text-gray-300">
                    {item.status}
                  </span>

                  <span className="text-xs text-slate-400 dark:text-gray-500">
                    ({item.count})
                  </span>
                </div>

                <span className="shrink-0 text-right font-semibold text-slate-900 dark:text-white">
                  {moneyFormat(item.amount, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 min-w-0">
        <AskAtomcito
          messageUser={
            "¿En qué servicios y categorías se concentra mi gasto de los últimos 6 meses? "
          }
        />
      </div>
    </motion.div>
  );
}