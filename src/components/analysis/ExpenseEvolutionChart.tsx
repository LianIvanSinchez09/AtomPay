import { motion } from "motion/react";
import { LineChart as LineChartIcon } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ExpenseEvolutionChartProps } from "../../types/analysisComponents";
import { tr } from "../../i18n/translate";
import { CARD, CardGlow } from "./analysisTheme";

const money = (value: number, currency: string) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

const compact = (value: number, currency: string) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

export default function ExpenseEvolutionChart({
  data,
  currency = "ARS",
}: ExpenseEvolutionChartProps) {
  const hasData = data.some((month) => month.amount > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${CARD} p-6`}
    >
      <CardGlow />

      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{" "}{tr("Evolución de gastos")}{" "}</h2>

        <p className="text-sm text-slate-500 dark:text-gray-400">{" "}{tr("Gastos totales durante los últimos meses en")}{" "}{currency}.
        </p>
      </div>

      {hasData ? (
        // El color de la grilla sale de este text-*: stroke="currentColor".
        <div className="h-80 w-full text-[#CDE8E5] dark:text-[#3E432E]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" />

              <XAxis dataKey="month" tick={{ fontSize: 12 }} />

              <YAxis
                tick={{ fontSize: 12 }}
                width={70}
                tickFormatter={(value) => compact(Number(value), currency)}
              />

              <Tooltip
                formatter={(value, _name, item) => {
                  const count = item?.payload?.count as number | undefined;

                  return [
                    money(Number(value), currency) +
                      (count !== undefined ? tr(" · {count} factura(s)", { count }) : ""),
                    tr("Gastos"),
                  ];
                }}
              />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#a7d129"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-80 flex-col items-center justify-center gap-2 text-center">
          <LineChartIcon
            size={32}
            className="text-slate-300 dark:text-gray-600"
          />

          <p className="text-sm text-slate-500 dark:text-gray-400">{" "}{tr("Todavía no hay gastos en los últimos meses.")}{" "}</p>
        </div>
      )}
    </motion.div>
  );
}