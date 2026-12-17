import { useI18n } from "@/lib/i18n/context";
export function LanguageSwitcher() {
  const { locale, setLocale, messages } = useI18n();
  return (
    <div
      role="group"
      aria-label={messages.language}
      className="flex rounded-full border border-pink-100 bg-pink-50/50 p-0.5 text-xs font-bold"
    >
      {(["en", "th"] as const).map((code) => (
        <button
          type="button"
          key={code}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className="rounded-full px-2 py-1 text-slate-500 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-white aria-pressed:text-pink-700 aria-pressed:shadow-sm"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
