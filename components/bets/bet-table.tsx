"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { StatusBadge } from "./status-badge";
import { formatCurrencyPlain, formatCurrency, formatOdds } from "../../lib/utils";
// import type { Bet } from "../../types/bet";
import type { Bet } from "@prisma/client";

interface BetTableProps {
  bets: Bet[];
  onEdit: (bet: Bet) => void;
  onDelete: (bet: Bet) => void;
}

export function BetTable({ bets, onEdit, onDelete }: BetTableProps) {
  if (bets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 rounded-xl border border-[var(--border)] border-dashed">
        <p className="text-sm text-[var(--muted-foreground)]">No bets found</p>
        <p className="text-xs text-[var(--muted-foreground)] mt-1">
          Add your first bet to get started
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
              {[
                "Event",
                "Sport",
                "Market",
                "Odds",
                "Stake",
                "P/L",
                "Status",
                "Date",
                "",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)] whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bets.map((bet, i) => (
              <tr
                key={bet.id}
                className={`border-b border-[var(--border)] last:border-0 transition-colors hover:bg-[var(--muted)]/50
                  ${i % 2 === 0 ? "bg-[var(--card)]" : "bg-[var(--background)]"}`}
              >
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-[var(--foreground)] max-w-[180px] truncate">
                      {bet.event}
                    </span>
                    {bet.league && (
                      <span className="text-xs text-[var(--muted-foreground)]">
                        {bet.league}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-[var(--muted-foreground)] capitalize whitespace-nowrap">
                  {bet.sport}
                </td>
                <td className="px-4 py-3 text-[var(--foreground)] max-w-[140px] truncate">
                  {bet.market}
                </td>
                <td className="px-4 py-3 text-[var(--foreground)] whitespace-nowrap font-mono">
                  {formatOdds(bet.odds)}
                </td>
                <td className="px-4 py-3 text-[var(--foreground)] whitespace-nowrap font-mono">
                  {formatCurrencyPlain(bet.stake)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap font-mono">
                  <span
                    className={
                      bet.profit > 0
                        ? "text-emerald-500"
                        : bet.profit < 0
                        ? "text-red-500"
                        : "text-[var(--muted-foreground)]"
                    }
                  >
                    {bet.status === "pending"
                      ? "—"
                      : formatCurrency(bet.profit)}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={bet.status} />
                </td>
                <td className="px-4 py-3 text-[var(--muted-foreground)] whitespace-nowrap text-xs">
                  {bet.settledAt
                    ? new Date(bet.settledAt).toLocaleDateString("pt-BR")
                    : new Date(bet.createdAt).toLocaleDateString("pt-BR")}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      onClick={() => onEdit(bet)}
                      aria-label={`Edit ${bet.event}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-[var(--muted-foreground)] hover:text-red-500"
                      onClick={() => onDelete(bet)}
                      aria-label={`Delete ${bet.event}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}