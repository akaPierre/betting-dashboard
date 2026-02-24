"use client";

import { useState, useMemo } from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { AlertTriangle, TrendingUp, TrendingDown, Info } from "lucide-react";
import { useConfig } from "./use-config";
import { useBankroll } from "../dashboard/use-bankroll";
import { calculateSuggestedStake } from "../../lib/calculations";
import { formatCurrencyPlain, formatCurrency, formatPercent, cn } from "../../lib/utils";

export function StakeCalculator() {
  const { config } = useConfig();
  const { metrics } = useBankroll();

  const [odds, setOdds] = useState("");
  const [units, setUnits] = useState("1");
  const [maxRiskPct, setMaxRiskPct] = useState("5");
  const [winProb, setWinProb] = useState("");

  const suggestion = useMemo(() => {
    if (!config || !metrics) return null;
    const o = parseFloat(odds);
    const u = parseFloat(units);
    const m = parseFloat(maxRiskPct) / 100;
    const w = winProb ? parseFloat(winProb) / 100 : undefined;

    if (isNaN(o) || o <= 1) return null;
    if (isNaN(u) || u <= 0) return null;
    if (isNaN(m) || m <= 0) return null;

    return calculateSuggestedStake(
      metrics.currentBankroll,
      config.unitSize,
      u,
      o,
      m,
      w
    );
  }, [config, metrics, odds, units, maxRiskPct, winProb]);

  const currency = config?.currency ?? "R$";

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        {/* Odds */}
        <div className="flex flex-col gap-1.5">
          <Label>Odds (decimal)</Label>
          <Input
            type="number"
            step="0.01"
            min="1.01"
            placeholder="e.g. 1.95"
            value={odds}
            onChange={(e) => setOdds(e.target.value)}
          />
        </div>

        {/* Units */}
        <div className="flex flex-col gap-1.5">
          <Label>Units to stake</Label>
          <Input
            type="number"
            step="0.5"
            min="0.5"
            placeholder="1"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
          />
        </div>

        {/* Max risk */}
        <div className="flex flex-col gap-1.5">
          <Label>Max risk (% of bankroll)</Label>
          <Input
            type="number"
            step="0.5"
            min="0.5"
            max="50"
            placeholder="5"
            value={maxRiskPct}
            onChange={(e) => setMaxRiskPct(e.target.value)}
          />
        </div>

        {/* Win probability override */}
        <div className="flex flex-col gap-1.5">
          <Label className="flex items-center gap-1">
            Win probability (%)
            <span className="text-[var(--muted-foreground)] font-normal">
              — optional
            </span>
          </Label>
          <Input
            type="number"
            step="1"
            min="1"
            max="99"
            placeholder="Implied from odds"
            value={winProb}
            onChange={(e) => setWinProb(e.target.value)}
          />
        </div>
      </div>

      {/* Result panel */}
      {suggestion ? (
        <div
          className={cn(
            "rounded-xl border p-5 flex flex-col gap-4",
            suggestion.isOverLimit
              ? "border-yellow-500/30 bg-yellow-500/5"
              : "border-emerald-500/30 bg-emerald-500/5"
          )}
        >
          {suggestion.isOverLimit && (
            <div className="flex items-center gap-2 text-yellow-500 text-sm font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Suggested stake exceeds your max risk limit —
              capped at {formatCurrencyPlain(suggestion.maxSafeStake, currency)}
            </div>
          )}

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide">
                Suggested stake
              </span>
              <span className="text-xl font-bold text-[var(--foreground)]">
                {formatCurrencyPlain(
                  suggestion.isOverLimit
                    ? suggestion.maxSafeStake
                    : suggestion.suggestedStake,
                  currency
                )}
              </span>
              <span className="text-xs text-[var(--muted-foreground)]">
                {units} unit{parseFloat(units) !== 1 ? "s" : ""} ×{" "}
                {formatCurrencyPlain(suggestion.unitSize, currency)}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide">
                Max safe stake
              </span>
              <span className="text-xl font-bold text-[var(--foreground)]">
                {formatCurrencyPlain(suggestion.maxSafeStake, currency)}
              </span>
              <span className="text-xs text-[var(--muted-foreground)]">
                {formatPercent(parseFloat(maxRiskPct) / 100)} of bankroll
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[var(--muted-foreground)]">If won:</span>
              <span className="font-medium text-emerald-500">
                {formatCurrency(suggestion.potentialProfit)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-red-500" />
              <span className="text-[var(--muted-foreground)]">If lost:</span>
              <span className="font-medium text-red-500">
                {formatCurrency(-suggestion.potentialLoss)}
              </span>
            </div>

            <div className="col-span-2 flex items-center gap-1.5 pt-1 border-t border-[var(--border)]">
              <Info className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
              <span className="text-[var(--muted-foreground)]">
                Expected value:
              </span>
              <span
                className={cn(
                  "font-medium",
                  suggestion.expectedValue > 0
                    ? "text-emerald-500"
                    : "text-red-500"
                )}
              >
                {formatCurrency(suggestion.expectedValue)}
              </span>
              <span className="text-xs text-[var(--muted-foreground)]">
                (based on{" "}
                {winProb
                  ? `${winProb}% win prob`
                  : `implied ${formatPercent(1 / parseFloat(odds))}`}
                )
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-28 rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-sm text-[var(--muted-foreground)]">
            Enter odds to see stake suggestion
          </p>
        </div>
      )}
    </div>
  );
}