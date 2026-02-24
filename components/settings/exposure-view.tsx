"use client";

import { AlertTriangle, ShieldCheck, Clock } from "lucide-react";
import { useExposure } from "./use-exposure";
import { useBankroll } from "../dashboard/use-bankroll";
import { formatCurrencyPlain, formatPercent, cn } from "../../lib/utils";

export function ExposureView() {
  const { exposure, isLoading } = useExposure();
  const { metrics } = useBankroll();

  const currency = "R$";

  if (isLoading || !exposure) {
    return (
      <div className="animate-pulse space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-12 rounded-lg bg-[var(--muted)]" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Summary banner */}
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border p-4",
          exposure.isHighExposure
            ? "border-yellow-500/30 bg-yellow-500/5 text-yellow-500"
            : "border-emerald-500/30 bg-emerald-500/5 text-emerald-500"
        )}
      >
        {exposure.isHighExposure ? (
          <AlertTriangle className="w-5 h-5 shrink-0" />
        ) : (
          <ShieldCheck className="w-5 h-5 shrink-0" />
        )}
        <div className="flex flex-col">
          <span className="text-sm font-semibold">
            {exposure.isHighExposure
              ? "High exposure — over 20% of bankroll at risk"
              : "Exposure within safe limits"}
          </span>
          <span className="text-xs opacity-80">
            {formatCurrencyPlain(exposure.totalPendingStake, currency)} staked
            across {exposure.pendingBetCount} pending bet
            {exposure.pendingBetCount !== 1 ? "s" : ""} (
            {formatPercent(exposure.exposurePercent)} of bankroll)
          </span>
        </div>
      </div>

      {/* Bankroll reference bar */}
      {metrics && exposure.totalPendingStake > 0 && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
            <span>Current exposure</span>
            <span>{formatPercent(exposure.exposurePercent)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--muted)] overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                exposure.isHighExposure ? "bg-yellow-500" : "bg-emerald-500"
              )}
              style={{
                width: `${Math.min(exposure.exposurePercent * 100, 100)}%`,
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-[var(--muted-foreground)]">
            <span>0%</span>
            <span className="text-yellow-500">20% warning</span>
            <span>100%</span>
          </div>
        </div>
      )}

      {/* Pending bets list */}
      {exposure.pendingBets.length === 0 ? (
        <div className="flex items-center justify-center h-20 rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-sm text-[var(--muted-foreground)]">
            No pending bets — no exposure
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {exposure.pendingBets.map((bet) => (
            <div
              key={bet.id}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[var(--muted-foreground)] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {bet.event}
                  </span>
                  <span className="text-xs text-[var(--muted-foreground)]">
                    Odds {bet.odds.toFixed(2)} · {formatPercent(bet.exposurePercent)} of bankroll
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-[var(--foreground)]">
                  {formatCurrencyPlain(bet.stake, currency)}
                </span>
                <span className="text-xs text-emerald-500">
                  +{formatCurrencyPlain(bet.potentialProfit, currency)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}