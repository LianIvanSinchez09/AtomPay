import { motion } from "motion/react";
import type { StatCardProps } from "../../types/analysisComponents";
import { tr } from "../../i18n/translate";
import { CARD, CardGlow, ICON_CHIP } from "./analysisTheme";

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  delay = 0,
}: StatCardProps) {
  const hasTrend = trend !== undefined && trend !== null;
  const increased = hasTrend && (trend as number) > 0;
  const unchanged = hasTrend && (trend as number) === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`${CARD} flex min-h-40 flex-col p-5`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
            {title}
          </p>

          <h3 className="mt-2 wrap-break-word text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            {value}
          </h3>

          {description && (
            <p className="mt-1 text-xs text-slate-400 dark:text-gray-500">
              {description}
            </p>
          )}
        </div>
      </div>

      {hasTrend && (
        <div
          className={`mt-4 text-sm font-medium ${
            unchanged
              ? "text-slate-500 dark:text-gray-400"
              : increased
                ? "text-red-500"
                : "text-[#4D869C] dark:text-[#A7D129]"
          }`}
        >
          {unchanged ? "→" : increased ? "↑" : "↓"}{" "}
          {Math.abs(trend as number).toFixed(1)}
          {tr("% vs. mes anterior")}
        </div>
      )}
    </motion.div>
  );
}