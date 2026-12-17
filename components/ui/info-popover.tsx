import { Popover } from "@base-ui/react/popover";
import { HelpCircle } from "lucide-react";

export type Help = { title: string; body: string; privacyNote?: string };

export function InfoPopover({ title, body, privacyNote }: Help) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={250}
        aria-label={title}
        className="inline-grid size-6 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-pink-50 focus-visible:ring-3 focus-visible:ring-ring/50 data-[open]:text-pink-700"
      >
        <HelpCircle size={14} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8} className="z-50">
          <Popover.Popup className="max-w-xs rounded-xl border bg-white p-4 text-sm shadow-lg transition-opacity data-[open]:opacity-100 data-[closed]:opacity-0">
            <Popover.Title className="font-bold">{title}</Popover.Title>
            <Popover.Description className="mt-1 text-xs leading-relaxed text-slate-600">
              {body}
              {privacyNote && (
                <span className="mt-2 block border-t pt-2">{privacyNote}</span>
              )}
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
