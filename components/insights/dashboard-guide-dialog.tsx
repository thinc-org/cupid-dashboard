import { useI18n } from "@/lib/i18n/context";
import { Dialog } from "@base-ui/react/dialog";
import { BookOpen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TooltipHint } from "@/components/ui/tooltip-hint";

export function DashboardGuideDialog() {
  const { messages: m } = useI18n();
  const sections = [
    [m.privacy, m.privacyBody],
    [m.scope, m.scopeBody],
    [m.reading, m.readingBody],
    [m.glossary, m.glossaryBody],
  ];

  return (
    <Dialog.Root>
      <TooltipHint hint={m.guideTitle}>
        <Dialog.Trigger
          render={<Button variant="ghost" size="sm" />}
          aria-label={m.guide}
        >
          <BookOpen />
          <span className="hidden sm:inline">{m.guide}</span>
        </Dialog.Trigger>
      </TooltipHint>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-slate-900/30" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[85dvh] w-[min(92vw,32rem)] -translate-1/2 space-y-4 overflow-auto rounded-2xl bg-white p-6 shadow-xl transition-opacity data-[open]:opacity-100 data-[closed]:opacity-0">
          <Dialog.Title className="text-lg font-bold">
            {m.guideTitle}
          </Dialog.Title>
          {sections.map(([title, body]) => (
            <section key={title}>
              <h3 className="font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{body}</p>
            </section>
          ))}
          <Dialog.Close
            className="absolute top-5 right-5 rounded-full p-1 focus-visible:ring-3 focus-visible:ring-ring/50"
            aria-label={m.close}
          >
            <X size={18} />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
