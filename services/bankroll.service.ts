import * as store from "../lib/store";
import { calculateBankrollMetrics } from "../lib/calculations";
import type { BankrollConfig, BankrollMetrics } from "../types/bankroll";

export async function getMetrics(): Promise<BankrollMetrics> {
  const [config, bets] = await Promise.all([
    store.getConfig(),
    store.getAllBets(),
  ]);
  return calculateBankrollMetrics(config, bets);
}

export async function getConfig(): Promise<BankrollConfig> {
  return store.getConfig();
}

export async function updateConfig(
  input: Partial<BankrollConfig>
): Promise<BankrollConfig> {
  return store.setConfig(input);
}