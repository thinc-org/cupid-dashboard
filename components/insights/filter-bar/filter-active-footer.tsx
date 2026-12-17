import { useI18n } from "@/lib/i18n/context";
import type { Locale, Messages } from "@/lib/i18n/types";
import { RotateCcw, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatInsightLabel } from "@/lib/insights/enums";
import type { InsightsFilters } from "@/lib/insights/filters";

export type ActiveFilterChip = {
  key: keyof InsightsFilters;
  name: string;
  label: string;
};

type FilterActionsFooterProps = {
  filters: InsightsFilters;
  loading: boolean;
  onRemoveChip: (key: keyof InsightsFilters) => void;
  onReset: () => void;
};

export function FilterActionsFooter({
  filters,
  loading,
  onRemoveChip,
  onReset,
}: FilterActionsFooterProps) {
  const { locale, messages: m } = useI18n();
  const activeChips = buildActiveChips(filters, locale, m);

  if (!activeChips.length) return null;
  return (
    <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-1.5">
        {activeChips.length > 0 ? (
          <>
            <span className="mr-1 text-[11px] font-semibold text-slate-400">
              {m.applied}
            </span>
            {activeChips.map((chip) => (
              <Badge
                key={chip.key}
                variant="soft"
                className="max-w-full whitespace-normal pr-1.5"
              >
                <span>
                  {chip.name}: {chip.label}
                </span>
                <button
                  type="button"
                  className="ml-0.5 inline-flex size-4 items-center justify-center rounded-full text-[#fb7185] hover:bg-pink-100 hover:text-[#db2777]"
                  onClick={() => onRemoveChip(chip.key)}
                  aria-label={`${m.remove} · ${chip.name}`}
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </Badge>
            ))}
            <Button
              size="xs"
              type="button"
              variant="ghost"
              disabled={loading}
              onClick={onReset}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function buildActiveChips(
  filters: InsightsFilters,
  locale: Locale,
  m: Messages,
): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];
  if (filters.faculty) {
    chips.push({
      key: "faculty",
      name: m.faculty,
      label: formatInsightLabel("faculty", filters.faculty, locale),
    });
  }
  if (filters.year) {
    chips.push({
      key: "year",
      name: m.year,
      label: formatInsightLabel("year", filters.year, locale),
    });
  }
  if (filters.gender) {
    chips.push({
      key: "gender",
      name: m.gender,
      label: formatInsightLabel("gender", filters.gender, locale),
    });
  }
  if (filters.relationshipGoal) {
    chips.push({
      key: "relationshipGoal",
      name: m.goal,
      label: formatInsightLabel(
        "relationshipGoal",
        filters.relationshipGoal,
        locale,
      ),
    });
  }
  if (filters.onboarded) {
    chips.push({
      key: "onboarded",
      name: m.onboarding,
      label: formatInsightLabel("onboarded", filters.onboarded, locale),
    });
  }
  if (filters.paused) {
    chips.push({
      key: "paused",
      name: m.account,
      label: formatInsightLabel("paused", filters.paused, locale),
    });
  }
  if (filters.interest) {
    chips.push({
      key: "interest",
      name: m.interest,
      label: formatInsightLabel("interest", filters.interest, locale),
    });
  }
  return chips;
}
