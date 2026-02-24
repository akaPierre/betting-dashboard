import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// shadcn's required cn() utility
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ── Number Formatters ─────────────────────────────────────

export function formatCurrency(value: number, symbol = "R$"): string {
  const formatted = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));

  const sign = value < 0 ? "-" : value > 0 ? "+" : "";
  return `${sign}${symbol} ${formatted}`;
}

export function formatCurrencyPlain(value: number, symbol = "R$"): string {
  const formatted = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return `${symbol} ${formatted}`;
}

export function formatPercent(value: number): string {
  // value is a decimal: 0.1234 → "12.34%"
  return `${(value * 100).toFixed(2)}%`;
}

export function formatOdds(value: number): string {
  return value.toFixed(2);
}

export function formatCount(value: number): string {
  return String(value);
}

// ── Profit Helpers ────────────────────────────────────────

export type TrendDirection = "positive" | "negative" | "neutral";

export function getTrend(value: number): TrendDirection {
  if (value > 0) return "positive";
  if (value < 0) return "negative";
  return "neutral";
}