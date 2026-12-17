import { useI18n } from "@/lib/i18n/context";
import { InfoPopover, type Help } from "@/components/ui/info-popover";
import type { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ChartCardProps = {
  icon?: ReactNode;
  help?: Help;
  title: string;
  description?: string;
  headerAction?: ReactNode;
  empty?: boolean;
  emptyMessage?: string;
  className?: string;
  children: ReactNode;
};

export function ChartCard({
  icon,
  help,
  title,
  description,
  headerAction,
  empty = false,
  emptyMessage,
  className,
  children,
}: ChartCardProps) {
  const { messages: m } = useI18n();
  return (
    <Card className={cn("min-w-0 flex flex-col", className)}>
      <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 border-b border-pink-50 pb-3">
        <div className="space-y-0.5">
          <CardTitle className="flex items-center gap-1.5">
            <span className="text-slate-500 [&_svg]:size-4">{icon}</span>
            {title}
            {help && <InfoPopover {...help} />}
          </CardTitle>
          {description ? (
            <CardDescription>{description}</CardDescription>
          ) : null}
        </div>
        {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
      </CardHeader>
      <CardContent className="flex-1">
        {empty ? (
          <div
            className="flex min-h-32 items-center justify-center rounded-lg border border-dashed border-border bg-secondary/40 px-4 py-6 text-center text-xs text-muted-foreground"
            role="status"
          >
            {emptyMessage ?? m.empty}
          </div>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}
