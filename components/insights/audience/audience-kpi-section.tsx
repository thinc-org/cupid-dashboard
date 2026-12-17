import { useI18n } from "@/lib/i18n/context";
import { formatShortDate } from "@/components/insights/formatters";
import { Users, UserCheck, HeartPulse, TrendingUp } from "lucide-react";
import { inclusiveDays } from "./audience-summary";
import type { InsightsFilters } from "@/lib/insights/filters";
import { describe } from "@/lib/insights/help-copy";
import type { AudienceInsights } from "@/lib/insights/audience";
import { formatCount, formatDecimal, formatPercent } from "../formatters";
import { KpiCard } from "../kpi-card";
import type { AudienceSummary } from "./audience-summary";

export function AudienceKpiSection({
  insights,
  filters,
  summary,
}: {
  insights: AudienceInsights;
  filters: InsightsFilters;
  summary: AudienceSummary;
}) {
  const { locale, messages: m } = useI18n();
  const visible = insights.signupsPerDay.length;
  const windowDays = inclusiveDays(filters.from, filters.to);
  const {
    totalSignups,
    previousSignups,
    signupDelta,
    onboardedTotal,
    activeTotal,
    avgDailySignups,
    peakSignupDay,
  } = summary;

  return (
    <section
      aria-label={m.metrics}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <KpiCard
        label={m.help["kpi.total"].title}
        icon={<Users />}
        help={describe(m.help, "kpi.total").help}
        value={totalSignups !== null ? formatCount(totalSignups, locale) : null}
        badge={
          signupDelta !== null
            ? {
                text: `${signupDelta >= 0 ? "+" : ""}${formatDecimal(signupDelta, locale)}%`,
                tone:
                  signupDelta > 0
                    ? "positive"
                    : signupDelta < 0
                      ? "negative"
                      : "neutral",
              }
            : null
        }
        subtext={
          totalSignups === null
            ? filters.onboarded
              ? m.few
              : m.subtract
            : filters.onboarded === "onboarded"
              ? m.onlyComplete
              : filters.onboarded
                ? m.onlyIncomplete
                : describe(m.help, "kpi.total").description
        }
        footer={
          previousSignups !== null
            ? {
                label: m.previous,
                value: formatCount(previousSignups, locale),
              }
            : null
        }
      />
      <KpiCard
        progress={
          insights.onboardedStatus && (
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pink-100">
              <div
                className="h-full bg-rose-400"
                style={{
                  width: formatPercent(
                    insights.onboardedStatus.onboarded,
                    onboardedTotal,
                    locale,
                  ),
                }}
              />
            </div>
          )
        }
        label={m.help["kpi.onboarded"].title}
        icon={<UserCheck />}
        help={describe(m.help, "kpi.onboarded").help}
        value={
          insights.onboardedStatus
            ? formatCount(insights.onboardedStatus.onboarded, locale)
            : null
        }
        valueAccentClass="text-[#f43f5e]"
        badge={
          insights.onboardedStatus
            ? {
                text: `${formatPercent(insights.onboardedStatus.onboarded, onboardedTotal, locale)} ${m.rate}`,
                tone: "pink",
              }
            : null
        }
        subtext={
          insights.onboardedStatus
            ? m.help["kpi.onboarded"].subtitle
            : filters.onboarded
              ? m.oneOnboarding
              : m.noSplit
        }
        footer={
          insights.onboardedStatus
            ? {
                label: m.incomplete,
                value: `${formatCount(insights.onboardedStatus.notOnboarded, locale)} (${formatPercent(insights.onboardedStatus.notOnboarded, onboardedTotal, locale)})`,
              }
            : null
        }
      />
      <KpiCard
        progress={
          insights.pausedStatus && (
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-amber-400">
              <div
                className="h-full bg-emerald-500"
                style={{
                  width: formatPercent(
                    insights.pausedStatus.active,
                    activeTotal,
                    locale,
                  ),
                }}
              />
            </div>
          )
        }
        label={m.help["kpi.active"].title}
        icon={<HeartPulse />}
        help={describe(m.help, "kpi.active").help}
        value={
          insights.pausedStatus
            ? formatCount(insights.pausedStatus.active, locale)
            : null
        }
        badge={
          insights.pausedStatus
            ? {
                text: `${formatPercent(insights.pausedStatus.paused, activeTotal, locale)} ${m.paused}`,
                tone: "neutral",
              }
            : null
        }
        subtext={
          insights.pausedStatus
            ? m.help["kpi.active"].subtitle
            : filters.paused
              ? m.oneAccount
              : m.noSplit
        }
        footer={
          insights.pausedStatus
            ? {
                label: m.pausedNow,
                value: formatCount(insights.pausedStatus.paused, locale),
                valueClass: "text-amber-600",
              }
            : null
        }
      />
      <KpiCard
        label={m.help["kpi.daily"].title}
        icon={<TrendingUp />}
        help={describe(m.help, "kpi.daily").help}
        value={
          avgDailySignups !== null
            ? `${formatDecimal(avgDailySignups, locale)} ${m.perDay}`
            : null
        }
        badge={{
          text: `${visible} ${m.of} ${windowDays} ${m.days}`,
          tone: visible < windowDays ? "neutral" : "pink",
        }}
        subtext={
          visible === windowDays
            ? m.across.replace("{days}", String(windowDays))
            : describe(m.help, "kpi.daily").description
        }
        footer={
          peakSignupDay
            ? {
                label: m.peakDay,
                value: `${formatShortDate(peakSignupDay.date, locale)} (${formatCount(peakSignupDay.count, locale)})`,
                valueClass: "text-[#f43f5e]",
              }
            : null
        }
      />
    </section>
  );
}
