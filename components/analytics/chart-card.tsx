import { cn } from "../../lib/utils";

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  isEmpty?: boolean;
  emptyMessage?: string;
}

export function ChartCard({
  title,
  description,
  children,
  className,
  isEmpty,
  emptyMessage = "No data yet — add settled bets to see this chart.",
}: ChartCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col gap-4",
        className
      )}
    >
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
            {description}
          </p>
        )}
      </div>

      {isEmpty ? (
        <div className="flex items-center justify-center h-48 rounded-lg border border-dashed border-[var(--border)]">
          <p className="text-xs text-[var(--muted-foreground)]">
            {emptyMessage}
          </p>
        </div>
      ) : (
        children
      )}
    </div>
  );
}