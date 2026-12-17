import { useI18n } from "@/lib/i18n/context";
import {
  formatShortDate,
  formatFullDate,
} from "@/components/insights/formatters";
import type { DailyDeckDay } from "@/lib/insights/daily-decks";
import { formatDecimal } from "../formatters";
import { usePlotWidth } from "./deck-combo-chart";

export function LineTrendChart({
  days,
  average,
}: {
  days: DailyDeckDay[];
  average: number;
}) {
  const { locale, messages: m } = useI18n();
  const { ref, width } = usePlotWidth(days.length);
  const values = days.map((d) => d.totalCandidateSlots / d.decksGenerated);
  const peak = Math.max(1, ...values);
  const y = (value: number) => 160 - (120 * value) / peak;
  const points = values.map((v, i) => [
    50 + (width - 100) * (days.length === 1 ? 0.5 : i / (days.length - 1)),
    y(v),
  ]);
  return (
    <div ref={ref} className="overflow-x-auto">
      <svg
        width={width}
        height={190}
        className="text-[11px] tabular-nums"
        aria-label={m.help["chart.trend"].title}
      >
        <polygon
          points={`50,160 ${points.join(" ")} ${width - 50},160`}
          className="fill-rose-50"
        />
        <polyline
          points={points.join(" ")}
          fill="none"
          className="stroke-rose-400"
          strokeWidth="2.5"
        />
        <line
          x1={10}
          x2={width - 10}
          y1={y(average)}
          y2={y(average)}
          strokeDasharray="4 4"
          className="stroke-indigo-600"
        />
        <text x="10" y="16" className="fill-indigo-700">
          {m.weightedAverage}: {formatDecimal(average, locale)}
        </text>
        {points.map(([x, cy], i) => (
          <g key={days[i].date}>
            <circle cx={x} cy={cy} r="4" className="fill-rose-500">
              <title>
                {formatFullDate(days[i].date, locale)} ·{" "}
                {formatDecimal(values[i], locale)}
              </title>
            </circle>
            <text x={x} y={cy - 9} textAnchor="middle">
              {formatDecimal(values[i], locale)}
            </text>
            <text x={x} y={182} textAnchor="middle" className="fill-slate-500">
              {formatShortDate(days[i].date, locale)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
