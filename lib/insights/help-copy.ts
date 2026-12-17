export interface HelpCopy {
  title: string;
  subtitle: string;
  popover: string;
  privacyNote?: string;
}
export type HelpId =
  | "filter.semester"
  | "kpi.total"
  | "kpi.onboarded"
  | "kpi.active"
  | "kpi.daily"
  | "chart.funnel"
  | "chart.values"
  | "section.preferences"
  | "chart.age"
  | "chart.interests"
  | "kpi.generated"
  | "kpi.completion"
  | "kpi.size"
  | "kpi.volume"
  | "chart.delivery"
  | "chart.trend"
  | "chart.slots"
  | "chart.table";
export function describe(registry: Record<HelpId, HelpCopy>, id: HelpId) {
  const copy = registry[id];
  return {
    title: copy.title,
    description: copy.subtitle,
    help: {
      title: copy.title,
      body: copy.popover,
      privacyNote: copy.privacyNote,
    },
  };
}
