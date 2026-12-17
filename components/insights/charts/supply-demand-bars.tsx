import { useI18n } from "@/lib/i18n/context";
import { useState } from "react";
import type { BucketCount } from "@/lib/insights/audience";
import {
  formatInsightLabel,
  ROLLED_OTHER_KEY,
  type LabelDimension,
} from "@/lib/insights/enums";
import { Button } from "@/components/ui/button";
import { formatCount, formatPercent } from "../formatters";

export function SupplyDemandBars({
  dimension,
  cohort,
  choices,
  total,
}: {
  dimension: LabelDimension;
  cohort: BucketCount[];
  choices: BucketCount[];
  total: number | null;
}) {
  const { locale, messages: m } = useI18n();
  const [all, setAll] = useState(false);
  const selectionCount = choices.reduce((sum, item) => sum + item.count, 0);
  const rows = [...new Set([...cohort, ...choices].map((item) => item.key))]
    .map((key) => ({
      key,
      supply: cohort.find((item) => item.key === key)?.count,
      demand: choices.find((item) => item.key === key)?.count,
    }))
    .sort((a, b) =>
      a.key === ROLLED_OTHER_KEY
        ? 1
        : b.key === ROLLED_OTHER_KEY
          ? -1
          : dimension === "year"
            ? a.key.localeCompare(b.key)
            : (b.supply ?? -1) - (a.supply ?? -1),
    );
  const limit = dimension === "faculty" && rows.length > 8;
  const supplyLabel = m.cohort;
  const demandLabel = m.demand;
  return (
    <div className="space-y-4 text-xs">
      <div className="space-y-1 text-slate-600">
        <p>
          <span className="mr-2 inline-block size-2 rounded-full bg-rose-400" />
          {supplyLabel}
        </p>
        <p>
          <span className="mr-2 inline-block size-2 rounded-full bg-indigo-500" />
          {demandLabel}
        </p>
      </div>
      {rows
        .slice(0, limit && !all ? 8 : undefined)
        .map(({ key, supply, demand }) => (
          <div key={key} className="space-y-1">
            <p className="font-semibold">
              {formatInsightLabel(dimension, key, locale)}
            </p>
            {(
              [
                [supply, total, supplyLabel, "bg-rose-400"],
                [demand, selectionCount, demandLabel, "bg-indigo-500"],
              ] as const
            ).map(([count, base, label, color]) => {
              const share =
                count !== undefined && base
                  ? formatPercent(count, base, locale)
                  : null;
              return (
                <div
                  key={label}
                  className="flex items-center gap-2 tabular-nums"
                >
                  <span className="sr-only">{label}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                    {share && (
                      <div
                        className={"h-full rounded-full " + color}
                        style={{ width: share }}
                      />
                    )}
                  </div>
                  <span className="w-24 text-right">
                    {count === undefined ? "—" : formatCount(count, locale)}{" "}
                    <b className="inline-block w-12">{share ?? "—"}</b>
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      {limit && (
        <Button
          variant="outline"
          size="sm"
          aria-expanded={all}
          onClick={() => setAll(!all)}
        >
          {all ? m.less : `${m.all} ${rows.length}`}
        </Button>
      )}
    </div>
  );
}
