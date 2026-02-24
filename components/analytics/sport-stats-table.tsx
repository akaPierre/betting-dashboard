import { ChartCard } from "./chart-card";
import { formatPercent, formatCurrency } from "../../lib/utils";
import type { SportStat } from "../../types/bankroll";

interface Props {
  data: SportStat[];
}

export function SportStatsTable({ data }: Props) {
  return (
    <ChartCard
      title="Sport Stats"
      description="Detailed breakdown per sport"
      isEmpty={data.length === 0}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Sport", "Bets", "W/L", "Win Rate", "ROI", "Net P/L"].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left pb-2 text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.sport}
                className="border-b border-[var(--border)] last:border-0"
              >
                <td className="py-2.5 capitalize font-medium text-[var(--foreground)]">
                  {row.sport}
                </td>
                <td className="py-2.5 text-[var(--muted-foreground)]">
                  {row.bets}
                </td>
                <td className="py-2.5 text-[var(--muted-foreground)]">
                  {row.won}W / {row.lost}L
                </td>
                <td className="py-2.5">
                  <span
                    className={
                      row.winRate >= 0.55
                        ? "text-emerald-500"
                        : row.winRate >= 0.45
                        ? "text-[var(--foreground)]"
                        : "text-red-500"
                    }
                  >
                    {formatPercent(row.winRate)}
                  </span>
                </td>
                <td className="py-2.5">
                  <span
                    className={
                      row.roi > 0
                        ? "text-emerald-500"
                        : row.roi < 0
                        ? "text-red-500"
                        : "text-[var(--muted-foreground)]"
                    }
                  >
                    {formatPercent(row.roi)}
                  </span>
                </td>
                <td className="py-2.5 font-mono">
                  <span
                    className={
                      row.profit > 0
                        ? "text-emerald-500"
                        : row.profit < 0
                        ? "text-red-500"
                        : "text-[var(--muted-foreground)]"
                    }
                  >
                    {formatCurrency(row.profit)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartCard>
  );
}