import { useI18n } from "@/lib/i18n/context";
import { formatFullDate } from "@/components/insights/formatters";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildActiveChips } from "./filter-bar/filter-active-footer";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  bangkokToday,
  buildPresetRange,
  defaultInsightsFilters,
  type DatePreset,
  type InsightsFilters,
} from "@/lib/insights/filters";
import { FilterActionsFooter } from "./filter-bar/filter-active-footer";
import { FilterFormFields } from "./filter-bar/filter-form-fields";
import { FilterPresetHeader } from "./filter-bar/filter-preset-header";

type GlobalFilterBarProps = {
  activeTab: "audience" | "daily-decks";
  filters: InsightsFilters;
  loading?: boolean;
  onApply: (next: InsightsFilters) => void;
  showDevMockToggle?: boolean;
  useDevMock?: boolean;
  onToggleDevMock?: (enabled: boolean) => void;
};

export function GlobalFilterBar({
  activeTab,
  filters,
  loading = false,
  onApply,
  showDevMockToggle = false,
  useDevMock = false,
  onToggleDevMock,
}: GlobalFilterBarProps) {
  const { locale, messages: m } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState<InsightsFilters>(filters);

  useEffect(() => {
    setDraft(filters);
  }, [filters]);

  const isDirty =
    draft.from !== filters.from ||
    draft.to !== filters.to ||
    draft.faculty !== filters.faculty ||
    draft.year !== filters.year ||
    draft.gender !== filters.gender ||
    draft.relationshipGoal !== filters.relationshipGoal ||
    draft.onboarded !== filters.onboarded ||
    draft.paused !== filters.paused ||
    draft.interest !== filters.interest;
  const today = bangkokToday();

  const applyPreset = (preset: DatePreset) => {
    const range = buildPresetRange(preset, today);
    const next = { ...draft, ...range };
    setDraft(next);
    onApply(next);
  };

  const removeChip = (key: keyof InsightsFilters) => {
    const next = { ...filters, [key]: "" };
    setDraft(next);
    onApply(next);
  };

  const handleReset = () => {
    const next = defaultInsightsFilters(today);
    setDraft(next);
    onApply(next);
  };

  return (
    <Card className="md:sticky md:top-[68px] md:z-30 md:max-h-[65vh] md:overflow-auto">
      <CardContent className="space-y-2 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <FilterPresetHeader
            filters={filters}
            today={today}
            loading={loading}
            onApplyPreset={applyPreset}
            showDevMockToggle={showDevMockToggle}
            useDevMock={useDevMock}
            onToggleDevMock={onToggleDevMock}
          />

          <span className="rounded-full bg-slate-50 px-2 py-1 text-xs font-semibold tabular-nums">
            {formatFullDate(filters.from, locale)} –{" "}
            {formatFullDate(filters.to, locale)}
          </span>
          <Button
            size="sm"
            variant="outline"
            aria-controls="filter-fields"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <SlidersHorizontal />
            {m.filters} ({buildActiveChips(filters, locale, m).length}{" "}
            {m.active})
          </Button>
          <Button
            form="insight-filters"
            type="submit"
            size="sm"
            variant="gradient"
            className={isDirty ? "ring-2 ring-pink-200" : ""}
            disabled={!isDirty || loading}
          >
            {isDirty && (
              <span className="size-2 rounded-full bg-white">
                <span className="sr-only">{m.dirty}</span>
              </span>
            )}
            {loading ? m.updating : m.apply}
          </Button>
        </div>
        <form
          id="insight-filters"
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!isDirty || loading) return;
            onApply(draft);
            if (window.innerWidth < 768) setExpanded(false);
          }}
        >
          <div id="filter-fields" hidden={!expanded} className="space-y-3">
            <FilterFormFields draft={draft} onChange={setDraft} />
          </div>

          <FilterActionsFooter
            filters={filters}
            loading={loading}
            onRemoveChip={removeChip}
            onReset={handleReset}
          />
        </form>
        <p className="text-xs text-slate-500" aria-live="polite">
          {(activeTab === "audience" ? m.scopeAudience : m.scopeDecks)
            .replace("{from}", formatFullDate(filters.from, locale))
            .replace("{to}", formatFullDate(filters.to, locale))}
        </p>
      </CardContent>
    </Card>
  );
}
