import { useI18n } from "@/lib/i18n/context";
import {
  formatShortDate,
  formatFullDate,
} from "@/components/insights/formatters";
import { useState, useEffect, useRef } from "react";
import type { DailyDeckDay } from "@/lib/insights/daily-decks";
import { formatCount, formatPercent } from "../formatters";

export function usePlotWidth(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, width: Math.max(width, 100 + count * 58) };
}

export function DeckComboChart({ days }: { days: DailyDeckDay[] }) {
  const { locale, messages: m } = useI18n();
  const { ref, width } = usePlotWidth(days.length);
  const step = (width - 100) / days.length;
  const x = (i: number) => 50 + step * (i + 0.5);
  const peak =
    4 * Math.ceil(Math.max(...days.map((d) => d.decksGenerated)) / 4);
  const points = days.map((d, i) => [
    x(i),
    220 - (200 * d.completedDecks) / d.decksGenerated,
  ]);
  return (
    <>
      <div className="mb-2 flex flex-wrap gap-4 text-xs font-semibold">
        <span>
          <i className="mr-1 inline-block size-3 rounded bg-pink-200" />
          {m.generated}
        </span>
        <span>
          <i className="mr-1 inline-block size-3 rounded bg-rose-400" />
          {m.completed}
        </span>
        <span className="text-indigo-700">━ {m.completion} %</span>
      </div>
      <div ref={ref} className="overflow-x-auto">
        <svg
          width={width}
          height={260}
          className="text-[11px] tabular-nums"
          aria-label={m.help["chart.delivery"].title}
        >
          {[0, 1, 2, 3, 4].map((tick) => (
            <g key={tick} transform={`translate(0,${220 - 50 * tick})`}>
              <line
                x1="50"
                x2={width - 50}
                stroke="currentColor"
                className="text-slate-200"
                strokeDasharray="4 4"
              />
              <text x="44" y="4" textAnchor="end" className="fill-slate-500">
                {formatCount((peak * tick) / 4, locale)}
              </text>
              <text x={width - 44} y="4" className="fill-indigo-700">
                {tick * 25}%
              </text>
            </g>
          ))}
          {days.map((day, i) => (
            <g key={day.date}>
              {[day.decksGenerated, day.completedDecks].map((count, j) => (
                <rect
                  key={j}
                  x={x(i) - (j ? 11 : 19)}
                  width={j ? 22 : 38}
                  y={220 - (200 * count) / peak}
                  height={(200 * count) / peak}
                  rx={4}
                  className={j ? "fill-rose-400" : "fill-pink-200"}
                />
              ))}
              <text
                x={x(i)}
                y="244"
                textAnchor="middle"
                className="fill-slate-600"
              >
                {formatShortDate(day.date, locale)}
              </text>
            </g>
          ))}
          <polyline
            points={points.join(" ")}
            fill="none"
            strokeWidth="2.5"
            className="stroke-indigo-600"
          />
          {days.map((d, i) => {
            const hint = `${formatFullDate(d.date, locale)} · ${m.generated}: ${formatCount(d.decksGenerated, locale)} · ${m.completed}: ${formatCount(d.completedDecks, locale)} · ${m.unfinished}: ${formatCount(d.decksGenerated - d.completedDecks, locale)} · ${m.completion}: ${formatPercent(d.completedDecks, d.decksGenerated, locale)}`;
            return (
              <g key={d.date} tabIndex={0} aria-label={hint}>
                <circle
                  cx={x(i)}
                  cy={points[i][1]}
                  r="4"
                  className="fill-indigo-600 stroke-white"
                />
                <rect
                  x={x(i) - step / 2}
                  y={0}
                  height={225}
                  width={step}
                  className="fill-transparent hover:fill-indigo-500/5"
                >
                  <title>{hint}</title>
                </rect>
              </g>
            );
          })}
        </svg>
      </div>
    </>
  );
}
