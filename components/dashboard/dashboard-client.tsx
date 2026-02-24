"use client";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Target,
  BarChart2,
  Activity,
  Hash,
  Layers,
} from "lucide-react";
import { useBankroll } from "./use-bankroll";
import { MetricCard } from "./metric-card";
import { MetricCardSkeleton } from "./metric-card-skeleton";
import { StreakBadge } from "./streak-badge";
import {
  formatCurrencyPlain,
  formatCurrency,
  formatPercent,
  formatOdds,
  formatCount,
  getTrend,
} from "../../lib/utils";

export function DashboardClient() {
  const { metrics, isLoading, error } = useBankroll();

  if (error) {
    return (
      <div className="flex items-center justify-center h-48 rounded-xl border border-red-500/30 bg-red-500/5">
        <p className="text-sm text-red-500">Failed to load metrics: {error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">
            Dashboard
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
            Your betting performance at a glance
          </p>
        </div>
        {metrics && (
          <StreakBadge streak={metrics.currentStreak} />
        )}
      </div>

      {/* Primary metrics — bankroll */}
      <section>
        <h2 className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)] mb-3">
          Bankroll
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <MetricCardSkeleton key={i} />
            ))
          ) : metrics ? (
            <>
              <MetricCard
                label="Current Bankroll"
                value={formatCurrencyPlain(metrics.currentBankroll, "R$")}
                subValue={`Initial: ${formatCurrencyPlain(metrics.initialBankroll, "R$")}`}
                trend="neutral"
                icon={Wallet}
                description="Total available funds"
              />
              <MetricCard
                label="Total Profit / Loss"
                value={formatCurrency(metrics.totalProfit, "R$")}
                subValue={`From ${metrics.settledBets} settled bets`}
                trend={getTrend(metrics.totalProfit)}
                icon={metrics.totalProfit >= 0 ? TrendingUp : TrendingDown}
                description={`${formatPercent(metrics.roi)} ROI on staked`}
              />
              <MetricCard
                label="Total Staked"
                value={formatCurrencyPlain(metrics.totalStaked, "R$")}
                subValue={`Avg odds: ${formatOdds(metrics.averageOdds)}`}
                trend="neutral"
                icon={Layers}
                description={`Across ${metrics.settledBets} settled bets`}
              />
              <MetricCard
                label="Unit Size"
                value={formatCurrencyPlain(metrics.unitSize, "R$")}
                subValue="1 unit = 1% of bankroll"
                trend="neutral"
                icon={Hash}
                description="Recalculates with bankroll"
              />
            </>
          ) : null}
        </div>
      </section>

      {/* Secondary metrics — performance */}
      <section>
        <h2 className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)] mb-3">
          Performance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <MetricCardSkeleton key={i} />
            ))
          ) : metrics ? (
            <>
              <MetricCard
                label="Win Rate"
                value={formatPercent(metrics.winRate)}
                subValue={`${metrics.wonBets}W / ${metrics.lostBets}L / ${metrics.pushBets}P`}
                trend={
                  metrics.winRate >= 0.55
                    ? "positive"
                    : metrics.winRate >= 0.45
                    ? "neutral"
                    : "negative"
                }
                icon={Target}
                description="Won ÷ (Won + Lost)"
              />
              <MetricCard
                label="ROI"
                value={formatPercent(metrics.roi)}
                subValue="Return on investment"
                trend={getTrend(metrics.roi)}
                icon={BarChart2}
                description="Profit ÷ Total staked"
              />
              <MetricCard
                label="Total Bets"
                value={formatCount(metrics.totalBets)}
                subValue={`${metrics.pendingBets} pending`}
                trend="neutral"
                icon={Activity}
                description={`${metrics.settledBets} settled`}
              />
              <MetricCard
                label="Best / Worst Streak"
                value={`${metrics.longestWinStreak}W / ${metrics.longestLoseStreak}L`}
                subValue="All-time record streaks"
                trend={
                  metrics.longestWinStreak > metrics.longestLoseStreak
                    ? "positive"
                    : "neutral"
                }
                icon={TrendingUp}
                description="Longest consecutive runs"
              />
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}