import { useI18n } from "@/lib/i18n/context";
import { Combobox } from "@base-ui/react/combobox";
import { Activity, X } from "lucide-react";
import { getEnumOptions, type EnumOption } from "@/lib/insights/enums";
import type { InsightsFilters } from "@/lib/insights/filters";

type FilterFormFieldsProps = {
  draft: InsightsFilters;
  onChange: (next: InsightsFilters) => void;
};

export function FilterFormFields({ draft, onChange }: FilterFormFieldsProps) {
  const { locale, messages: m } = useI18n();
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DateInput
          label={m.from}
          value={draft.from}
          onChange={(value) => onChange({ ...draft, from: value })}
        />
        <DateInput
          label={m.to}
          value={draft.to}
          onChange={(value) => onChange({ ...draft, to: value })}
        />
        <SelectField
          label={m.faculty}
          value={draft.faculty}
          options={getEnumOptions("faculty", locale)}
          onChange={(value) => onChange({ ...draft, faculty: value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <SelectField
          label={m.year}
          value={draft.year}
          options={getEnumOptions("year", locale)}
          onChange={(value) => onChange({ ...draft, year: value })}
        />
        <SelectField
          label={m.gender}
          value={draft.gender}
          options={getEnumOptions("gender", locale)}
          onChange={(value) => onChange({ ...draft, gender: value })}
        />
        <SelectField
          label={m.goal}
          value={draft.relationshipGoal}
          options={getEnumOptions("relationshipGoal", locale)}
          onChange={(value) => onChange({ ...draft, relationshipGoal: value })}
        />
        <SelectField
          label={m.onboarding}
          value={draft.onboarded}
          options={getEnumOptions("onboarded", locale)}
          onChange={(value) => onChange({ ...draft, onboarded: value })}
        />
        <SelectField
          label={m.account}
          value={draft.paused}
          options={getEnumOptions("paused", locale)}
          onChange={(value) => onChange({ ...draft, paused: value })}
        />
        <InterestTagField
          value={draft.interest}
          onChange={(value) => onChange({ ...draft, interest: value })}
        />
      </div>
    </>
  );
}

const fieldLabelClass =
  "grid min-w-0 content-end gap-1 text-[11px] font-bold tracking-wider text-slate-600 uppercase";
const fieldControlClass =
  "h-10 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold normal-case text-slate-800 focus-visible:border-[#fb7185] focus-visible:ring-2 focus-visible:ring-[#fb7185]/20 focus-visible:outline-none";

function DateInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={fieldLabelClass}>
      {label}
      <input
        type="date"
        className={`${fieldControlClass} tabular-nums`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly EnumOption[];
  onChange: (value: string) => void;
}) {
  const { messages: m } = useI18n();
  return (
    <label className={fieldLabelClass}>
      <span className="flex items-center gap-1">
        {label === m.account && <Activity size={14} />}
        {label}
      </span>
      <select
        className={fieldControlClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{m.any}</option>
        {options.map(([optValue, optLabel]) => (
          <option key={optValue} value={optValue}>
            {optLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

function InterestTagField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { locale, messages: m } = useI18n();
  const items = getEnumOptions("interest", locale).map(([slug]) => slug);
  const labels = new Map(getEnumOptions("interest", locale));
  return (
    <div className={fieldLabelClass}>
      <label htmlFor="interest">{m.interest}</label>
      <Combobox.Root
        key={locale}
        items={items}
        value={value || null}
        onValueChange={(next) => onChange(next ?? "")}
        itemToStringLabel={(key) => labels.get(key) ?? key}
      >
        <div className="relative">
          <Combobox.Input
            id="interest"
            className={fieldControlClass + " pr-7"}
            placeholder={m.search}
          />
          <Combobox.Clear
            aria-label={m.clear}
            className="absolute top-2 right-1 p-1"
          >
            <X size={14} />
          </Combobox.Clear>
        </div>
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={6} className="z-50">
            <Combobox.Popup className="max-h-[min(18rem,var(--available-height))] w-72 overflow-auto rounded-xl border bg-white p-1 text-sm shadow-lg">
              <Combobox.Empty>{m.noMatch}</Combobox.Empty>
              <Combobox.List>
                {(key: string) => (
                  <Combobox.Item
                    key={key}
                    value={key}
                    className="rounded-lg p-2 data-[highlighted]:bg-pink-50"
                  >
                    {labels.get(key)}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}
