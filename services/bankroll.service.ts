import * as store from "../lib/store";
import { calculateBankrollMetrics } from "../lib/calculations";
import type { BankrollConfig, BankrollMetrics } from "../types/bankroll";

/**
 * Service layer for bankroll domain logic.
 * Now fully async because the store uses Prisma.
 */

export async function getMetrics(): Promise<BankrollMetrics> {
  const config = await store.getConfig();
  const bets = await store.getAllBets();
  return calculateBankrollMetrics(config, bets);
}

export async function getConfig(): Promise<BankrollConfig> {
  return await store.getConfig();
}

export async function updateConfig(
  input: Partial<BankrollConfig>
): Promise<BankrollConfig> {
  return await store.setConfig(input);
}