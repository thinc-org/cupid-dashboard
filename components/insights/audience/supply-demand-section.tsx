import { useI18n } from "@/lib/i18n/context";
import { GraduationCap, Heart, Users, Landmark } from "lucide-react";
import type { AudienceInsights } from "@/lib/insights/audience";
import { describe } from "@/lib/insights/help-copy";
import { Badge } from "@/components/ui/badge";
import { ChartCard } from "../chart-card";
import { SupplyDemandBars } from "../charts/supply-demand-bars";
import { formatCount } from "../formatters";

export function SupplyDemandSection({
  insights,
}: {
  insights: AudienceInsights;
}) {
  const { locale, messages: m } = useI18n();
  const pairs = [
    ["gender", "genderInterest", m.gender, Users],
    ["relationshipGoal", "relationshipGoals", m.goals, Heart],
    ["year", "years", m.academic, GraduationCap],
    ["faculty", "faculties", m.faculty, Landmark],
  ] as const;
  return (
    <section className="grid items-start gap-5 lg:grid-cols-2">
      {pairs.map(([dim, filter, title, Icon]) => {
        const demand = insights.matchFilters[filter];
        const open = demand.find((item) => item.key === "no-restriction");
        const choices = demand.filter((item) => item.key !== "no-restriction");
        const cohort = insights[dim];
        return (
          <ChartCard
            key={dim}
            icon={<Icon />}
            title={title}
            help={{ ...describe(m.help, "section.preferences").help, title }}
            empty={!cohort.length && !choices.length}
            headerAction={
              open && (
                <Badge variant="emerald" className="tabular-nums">
                  {m.open}: {formatCount(open.count, locale)}
                </Badge>
              )
            }
          >
            <SupplyDemandBars
              dimension={dim}
              cohort={cohort}
              total={insights.totals.users}
              choices={choices}
            />
          </ChartCard>
        );
      })}
    </section>
  );
}
