import { Flame, Snowflake } from "lucide-react";
import { cn } from "../../lib/utils";
import type { BankrollMetrics } from "../../types/bankroll";

interface StreakBadgeProps {
  streak: BankrollMetrics["currentStreak"];
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  if (streak.type === "none" || streak.count === 0) {
    return (
      <span className="text-sm text-[var(--muted-foreground)]">
        No streak yet
      </span>
    );
  }

  const isWin = streak.type === "win";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
        isWin
          ? "bg-emerald-500/10 text-emerald-500"
          : "bg-red-500/10 text-red-500"
      )}
    >
      {isWin ? (
        <Flame className="w-3.5 h-3.5" />
      ) : (
        <Snowflake className="w-3.5 h-3.5" />
      )}
      {streak.count} {isWin ? "win" : "loss"} streak
    </div>
  );
}