import { useI18n } from "@/lib/i18n/context";
import {
  formatFullDate,
  formatShortDate,
} from "@/components/insights/formatters";
import { ChartColumn } from "lucide-react";
import type { InsightsFilters } from "@/lib/insights/filters";
import { describe } from "@/lib/insights/help-copy";

import { ChartCard } from "../chart-card";
import { VerticalBarChart } from "../charts/bar-chart";

import type { AudienceSummary } from "./audience-summary";

export function AudienceHealthSection({
  filters,
  summary,
}: {
  filters: InsightsFilters;
  summary: AudienceSummary;
}) {
  const { locale, messages: m } = useI18n();
  const { dailyDates, signupMap, onboardedMap } = summary;

  return (
    <section className="grid items-start gap-6 lg:grid-cols-12">
      <ChartCard
        className="lg:col-span-12"
        icon={<ChartColumn />}
        {...describe(m.help, "chart.funnel")}
        empty={dailyDates.length === 0}
      >
        <VerticalBarChart
          title={
            describe(m.help, "chart.funnel").title +
            " " +
            formatFullDate(filters.from, locale) +
            " – " +
            formatFullDate(filters.to, locale)
          }
          highlightPeak
          categories={dailyDates.map((date) => ({
            key: date,
            label: formatFullDate(date, locale),
            shortLabel: formatShortDate(date, locale),
          }))}
          series={[
            {
              label: m.signups,
              colorClass: "bg-[#fb7185]",
              getColorClass: (_key, isPeak) =>
                isPeak ? "bg-[#f43f5e] ring-2 ring-pink-300" : "bg-[#fb7185]",
              getValue: (date) => signupMap.get(date) ?? null,
            },
            {
              label: m.onboarded,
              colorClass: "bg-[#fbcfe8] border border-[#f9a8d4]/70",
              getColorClass: (_key, isPeak) =>
                isPeak
                  ? "bg-[#f9a8d4] border border-[#f472b6]"
                  : "bg-[#fbcfe8] border border-[#f9a8d4]/70",
              getValue: (date) => onboardedMap.get(date) ?? null,
            },
          ]}
        />
      </ChartCard>
    </section>
  );
}
