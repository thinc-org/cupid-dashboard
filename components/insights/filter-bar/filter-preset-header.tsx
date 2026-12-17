import { useI18n } from "@/lib/i18n/context";
import { InfoPopover } from "@/components/ui/info-popover";
import { describe } from "@/lib/insights/help-copy";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildPresetRange,
  type DatePreset,
  type InsightsFilters,
} from "@/lib/insights/filters";

type FilterPresetHeaderProps = {
  filters: InsightsFilters;
  today: string;
  loading: boolean;
  onApplyPreset: (preset: DatePreset) => void;
  showDevMockToggle: boolean;
  useDevMock: boolean;
  onToggleDevMock?: (enabled: boolean) => void;
};

export function FilterPresetHeader({
  filters,
  today,
  loading,
  onApplyPreset,
  showDevMockToggle,
  useDevMock,
  onToggleDevMock,
}: FilterPresetHeaderProps) {
  const { messages: m } = useI18n();
  const datePresets: readonly { id: DatePreset; label: string }[] = [
    { id: "7d", label: m.week },
    { id: "14d", label: m.fortnight },
    { id: "30d", label: m.month },
    { id: "semester", label: m.semester },
  ];

  return (
    <>
      {datePresets.map((preset) => {
        const range = buildPresetRange(preset.id, today);
        const isCurrent =
          filters.from === range.from && filters.to === range.to;
        return (
          <Button
            key={preset.id}
            type="button"
            size="xs"
            variant={isCurrent ? "gradient" : "secondary"}
            disabled={loading}
            onClick={() => onApplyPreset(preset.id)}
          >
            {preset.label}
          </Button>
        );
      })}
      <InfoPopover {...describe(m.help, "filter.semester").help} />
      {showDevMockToggle && onToggleDevMock ? (
        <Button
          type="button"
          size="xs"
          variant={useDevMock ? "gradient" : "outline"}
          onClick={() => onToggleDevMock(!useDevMock)}
          title={m.sampleHint}
        >
          <Sparkles className="size-3" aria-hidden="true" />
          {useDevMock ? m.sampleOn : m.sample}
        </Button>
      ) : null}
    </>
  );
}
