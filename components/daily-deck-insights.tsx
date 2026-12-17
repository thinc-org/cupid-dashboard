"use client";
import { useI18n } from "@/lib/i18n/context";
import {
  formatShortDate,
  formatFullDate,
} from "@/components/insights/formatters";

import { useState } from "react";
import {
  Layers,
  Target,
  Scale,
  TrendingUp,
  ChartColumn,
  ChartSpline,
  Table2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  readDailyDeckInsights,
  type DailyDeckDay,
} from "@/lib/insights/daily-decks";
import {
  buildInsightsQueryString,
  type InsightsFilters,
} from "@/lib/insights/filters";
import { describe } from "@/lib/insights/help-copy";
import { useInsightsQuery } from "@/lib/insights/use-insights-query";
import { inclusiveDays } from "./insights/audience/audience-summary";
import { ChartCard } from "./insights/chart-card";
import { KpiCard } from "./insights/kpi-card";
import { VerticalBarChart } from "./insights/charts/bar-chart";
import { DeckComboChart } from "./insights/charts/deck-combo-chart";
import { LineTrendChart } from "./insights/charts/line-trend-chart";
import {
  formatCount,
  formatDecimal,
  formatPercent,
} from "./insights/formatters";

function summarize(days: DailyDeckDay[]) {
  const generated = days.reduce((n, d) => n + d.decksGenerated, 0);
  const completed = days.reduce((n, d) => n + d.completedDecks, 0);
  const slots = days.reduce((n, d) => n + d.totalCandidateSlots, 0);
  const peak = days.reduce((best, d) =>
    d.decksGenerated > best.decksGenerated ? d : best,
  );
  const low = Math.min(...days.map((d) => d.decksGenerated));
  return { generated, completed, slots, peak, low, size: slots / generated };
}

export function DailyDeckInsightsPanel({
  filters,
  onLoadingChange,
}: {
  filters: InsightsFilters;
  onLoadingChange?: (loading: boolean) => void;
}) {
  const { locale, messages: m } = useI18n();
  const { data, error, loading } = useInsightsQuery(
    `/api/insights/daily-decks?${buildInsightsQueryString(filters)}`,
    readDailyDeckInsights,
    m.deckInsights,
    onLoadingChange,
  );
  if (error)
    return (
      <p role="alert" aria-live="polite" className="text-destructive">
        {error}
      </p>
    );
  if (loading || !data) return <p aria-live="polite">{m.loading}</p>;
  const { days } = data;
  if (!days.length)
    return (
      <ChartCard {...describe(m.help, "chart.delivery")} empty>
        {null}
      </ChartCard>
    );
  const windowDays = inclusiveDays(filters.from, filters.to);
  const summary = summarize(days);
  const { generated, completed, slots, peak, low, size } = summary;
  const counts = new Map(days.map((d) => [d.date, d.totalCandidateSlots]));
  function metric(
    id: "kpi.generated" | "kpi.completion" | "kpi.size" | "kpi.volume",
  ) {
    const { title, description, help } = describe(m.help, id);
    return { label: title, subtext: description, help };
  }
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          {...metric("kpi.generated")}
          icon={<Layers />}
          value={formatCount(generated, locale)}
          badge={{
            text: `${days.length} ${m.of} ${windowDays} ${m.days}`,
            tone: days.length < windowDays ? "neutral" : "pink",
          }}
          footer={{
            label: m.peak,
            value: `${formatShortDate(peak.date, locale)} (${formatCount(peak.decksGenerated, locale)})`,
          }}
        />
        <KpiCard
          {...metric("kpi.completion")}
          icon={<Target />}
          value={formatPercent(completed, generated, locale)}
          badge={{ text: m.weighted, tone: "pink" }}
          footer={{
            label: m.completedLabel,
            value: formatCount(completed, locale),
          }}
        />
        <KpiCard
          {...metric("kpi.size")}
          icon={<Scale />}
          value={formatDecimal(size, locale) + " " + m.profiles}
          footer={{ label: m.slots, value: formatCount(slots, locale) }}
        />
        <KpiCard
          {...metric("kpi.volume")}
          icon={<TrendingUp />}
          value={
            formatDecimal(generated / days.length, locale) + " " + m.perDay
          }
          footer={{
            label: m.range,
            value: `${formatCount(low, locale)}–${formatCount(peak.decksGenerated, locale)} ${m.perDay}`,
          }}
        />
      </div>
      <ChartCard {...describe(m.help, "chart.delivery")} icon={<ChartColumn />}>
        <DeckComboChart days={days} />
      </ChartCard>
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard {...describe(m.help, "chart.trend")} icon={<ChartSpline />}>
          <LineTrendChart days={days} average={size} />
        </ChartCard>
        <ChartCard {...describe(m.help, "chart.slots")} icon={<Users />}>
          <VerticalBarChart
            highlightPeak
            title={describe(m.help, "chart.slots").title}
            categories={days.map(({ date }) => ({
              key: date,
              label: formatFullDate(date, locale),
              shortLabel: formatShortDate(date, locale),
            }))}
            series={[
              {
                label: m.candidate,
                getValue: (key) => counts.get(key) ?? null,
                colorClass: "bg-pink-200",
                getColorClass: (_, peak) =>
                  peak ? "bg-rose-500" : "bg-pink-300",
              },
            ]}
          />
        </ChartCard>
      </div>
      <DailyDeckBreakdownTable days={days} summary={summary} />
    </div>
  );
}

function DailyDeckBreakdownTable({
  days,
  summary,
}: {
  days: DailyDeckDay[];
  summary: ReturnType<typeof summarize>;
}) {
  const { locale, messages: m } = useI18n();
  const [open, setOpen] = useState(false);
  const { generated, completed, slots, size, peak } = summary;
  return (
    <ChartCard
      {...describe(m.help, "chart.table")}
      title={`${m.help["chart.table"].title} · ${days.length} ${m.visible}`}
      icon={<Table2 />}
      headerAction={
        <Button
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls="deck-table"
          onClick={() => setOpen(!open)}
        >
          {open ? m.hide : m.show}
        </Button>
      }
    >
      <div id="deck-table" hidden={!open} className="overflow-x-auto">
        <table className="w-full text-right text-xs whitespace-nowrap tabular-nums [&_td]:p-3 [&_th]:p-3">
          <thead className="text-slate-500">
            <tr>
              {[
                m.date,
                m.generated,
                m.completed,
                m.completion,
                m.candidate,
                m.averageSize,
              ].map((label) => (
                <th key={label}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => {
              const rate = formatPercent(
                d.completedDecks,
                d.decksGenerated,
                locale,
              );
              return (
                <tr
                  key={d.date}
                  className={
                    d === peak ? "bg-pink-50" : "border-t border-slate-100"
                  }
                >
                  <th>{formatFullDate(d.date, locale)}</th>
                  <td>{formatCount(d.decksGenerated, locale)}</td>
                  <td>{formatCount(d.completedDecks, locale)}</td>
                  <td>
                    <span className="mr-2 inline-block h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                      <span
                        className="block h-full bg-rose-400"
                        style={{ width: rate }}
                      />
                    </span>
                    {rate}
                  </td>
                  <td>{formatCount(d.totalCandidateSlots, locale)}</td>
                  <td>
                    {formatDecimal(
                      d.totalCandidateSlots / d.decksGenerated,
                      locale,
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="border-t font-bold">
            <tr>
              <th>{m.weightedTotal}</th>
              <td>{formatCount(generated, locale)}</td>
              <td>{formatCount(completed, locale)}</td>
              <td>{formatPercent(completed, generated, locale)}</td>
              <td>{formatCount(slots, locale)}</td>
              <td>{formatDecimal(size, locale)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </ChartCard>
  );
}
