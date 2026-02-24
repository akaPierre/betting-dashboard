import { type LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, type TrendDirection } from "../../lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: TrendDirection;
  icon: LucideIcon;
  description?: string;
}

export function MetricCard({
  label,
  value,
  subValue,
  trend = "neutral",
  icon: Icon,
  description,
}: MetricCardProps) {
  const TrendIcon =
    trend === "positive"
      ? TrendingUp
      : trend === "negative"
      ? TrendingDown
      : Minus;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col gap-3 transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
          {label}
        </span>
        <span
          className={cn(
            "flex items-center justify-center w-8 h-8 rounded-lg",
            trend === "positive" && "bg-emerald-500/10 text-emerald-500",
            trend === "negative" && "bg-red-500/10 text-red-500",
            trend === "neutral" && "bg-[var(--muted)] text-[var(--muted-foreground)]"
          )}
        >
          <Icon className="w-4 h-4" />
        </span>
      </div>

      {/* Value */}
      <div className="flex flex-col gap-0.5">
        <span
          className={cn(
            "text-2xl font-bold tracking-tight",
            trend === "positive" && "text-emerald-500",
            trend === "negative" && "text-red-500",
            trend === "neutral" && "text-[var(--foreground)]"
          )}
        >
          {value}
        </span>
        {subValue && (
          <span className="text-xs text-[var(--muted-foreground)]">
            {subValue}
          </span>
        )}
      </div>

      {/* Footer trend indicator */}
      {description && (
        <div className="flex items-center gap-1.5 mt-auto pt-1 border-t border-[var(--border)]">
          <TrendIcon
            className={cn(
              "w-3 h-3",
              trend === "positive" && "text-emerald-500",
              trend === "negative" && "text-red-500",
              trend === "neutral" && "text-[var(--muted-foreground)]"
            )}
          />
          <span className="text-xs text-[var(--muted-foreground)]">
            {description}
          </span>
        </div>
      )}
    </div>
  );
}