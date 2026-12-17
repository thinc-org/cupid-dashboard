import { Tooltip } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";

export function TooltipHint({
  hint,
  children,
}: {
  hint: string;
  children: ReactElement;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={6} className="z-50">
          <Tooltip.Popup className="rounded-lg bg-slate-900 px-2 py-1 text-xs text-white">
            {hint}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
