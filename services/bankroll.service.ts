import * as store from "../lib/store";
import { calculateBankrollMetrics } from "../lib/calculations";
import type { BankrollConfig, BankrollMetrics } from "../types/bankroll";

export function getMetrics(): BankrollMetrics {
  const config = store.getConfig();
  const bets = store.getAllBets();
  return calculateBankrollMetrics(config, bets);
}

export function getConfig(): BankrollConfig {
  return store.getConfig();
}

export function updateConfig(input: Partial<BankrollConfig>): BankrollConfig {
  return store.setConfig(input);
}