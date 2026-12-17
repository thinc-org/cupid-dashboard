import { Button } from "@/components/ui/button";

export function Segments({
  labels,
  second,
  onChange,
  title,
}: {
  labels: [string, string];
  second: boolean;
  onChange: (value: boolean) => void;
  title: string;
}) {
  return (
    <div
      role="group"
      aria-label={title}
      className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border bg-white p-1"
    >
      {labels.map((label, i) => (
        <Button
          type="button"
          key={i}
          size="sm"
          variant={second === Boolean(i) ? "secondary" : "ghost"}
          aria-pressed={second === Boolean(i)}
          onClick={() => onChange(Boolean(i))}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
