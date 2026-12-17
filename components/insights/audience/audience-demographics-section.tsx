import { useI18n } from "@/lib/i18n/context";
import { getInterestCategoryLabel } from "@/lib/insights/enums";
import { useState } from "react";
import { Cake, Tags, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { AudienceInsights } from "@/lib/insights/audience";
import { describe } from "@/lib/insights/help-copy";
import { ChartCard } from "../chart-card";
import { Segments } from "../segments";
import { VerticalBarChart } from "../charts/bar-chart";
import { HorizontalBarList } from "../charts/horizontal-bar-list";
import { TagPills } from "../charts/tag-pills";
import { formatDecimal } from "../formatters";
import { buildBucketBarProps, toLabeled } from "./audience-summary";

export function AudienceDemographicsSection({
  insights,
}: {
  insights: AudienceInsights;
}) {
  const { locale, messages: m } = useI18n();
  const [grouped, setGrouped] = useState(false);
  const { ageBands, valueTags, interestTags } = insights;
  const tags = toLabeled("interest", interestTags, locale).sort(
    (a, b) => b.count - a.count,
  );
  const categories = new Set(tags.map((tag) => tag.key.split("-")[0]));
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <ChartCard
        {...describe(m.help, "chart.age")}
        icon={<Cake />}
        empty={!ageBands.buckets.length}
        headerAction={
          ageBands.medianAge !== null && (
            <Badge variant="soft" className="tabular-nums">
              {m.median} {formatDecimal(ageBands.medianAge, locale)} {m.years}
            </Badge>
          )
        }
      >
        <VerticalBarChart
          showValues
          title={describe(m.help, "chart.age").title}
          {...buildBucketBarProps(ageBands.buckets, "ageBand", locale, m.users)}
        />
      </ChartCard>
      <ChartCard
        {...describe(m.help, "chart.values")}
        icon={<Heart />}
        empty={!valueTags.length}
        headerAction={<Badge variant="outline">{m.multi}</Badge>}
      >
        <HorizontalBarList
          items={toLabeled("value", valueTags, locale)}
          ranked={false}
          unitLabel="selections"
        />
      </ChartCard>
      <ChartCard
        {...describe(m.help, "chart.interests")}
        icon={<Tags />}
        className="lg:col-span-2"
        empty={!tags.length}
        headerAction={
          <Segments
            labels={[m.top, m.category]}
            second={grouped}
            onChange={setGrouped}
            title={m.groups}
          />
        }
      >
        {grouped ? (
          [...categories].map((category) => (
            <div className="mb-4" key={category}>
              <h4 className="mb-2 text-sm font-bold capitalize">
                {getInterestCategoryLabel(category, locale)}
              </h4>
              <TagPills
                items={tags.filter((tag) => tag.key.split("-")[0] === category)}
              />
            </div>
          ))
        ) : (
          <TagPills items={tags.slice(0, 15)} />
        )}
      </ChartCard>
    </section>
  );
}
