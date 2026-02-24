import { PrismaClient } from "@prisma/client";
import type { Bet } from "../types/bet";
import type { BankrollConfig } from "../types/bankroll";
import { calculateProfit } from "./calculations";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * This file is now the persistence adapter.
 * If we ever replace Prisma with another DB,
 * ONLY this file changes.
 */

/* ───────────────────────────────
   Bankroll
─────────────────────────────── */

export async function getConfig(): Promise<BankrollConfig> {
  const config = await prisma.bankrollConfig.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      initialBankroll: 1000,
      unitSize: 0.01,
      currency: "R$",
    },
  });

  return config;
}

export async function setConfig(
  input: Partial<BankrollConfig>
): Promise<BankrollConfig> {
  return prisma.bankrollConfig.upsert({
    where: { id: 1 },
    update: input,
    create: {
      id: 1,
      initialBankroll: 1000,
      unitSize: 0.01,
      currency: "R$",
      ...input,
    },
  });
}

/* ───────────────────────────────
   Bets
─────────────────────────────── */

export async function getAllBets(): Promise<Bet[]> {
  return prisma.bet.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getBetById(id: string): Promise<Bet | null> {
  return prisma.bet.findUnique({
    where: { id },
  });
}

export async function createBet(
  input: Omit<Bet, "id" | "createdAt" | "profit">
): Promise<Bet> {
  const profit = calculateProfit(input);

  return prisma.bet.create({
    data: {
      ...input,
      profit,
    },
  });
}

export async function updateBet(
  id: string,
  input: Partial<Omit<Bet, "id" | "createdAt">>
): Promise<Bet | null> {
  const existing = await prisma.bet.findUnique({ where: { id } });
  if (!existing) return null;

  const updatedProfit = calculateProfit({
    odds: input.odds ?? existing.odds,
    stake: input.stake ?? existing.stake,
    status: input.status ?? existing.status,
  });

  return prisma.bet.update({
    where: { id },
    data: {
      ...input,
      profit: updatedProfit,
    },
  });
}

export async function deleteBet(id: string): Promise<boolean> {
  try {
    await prisma.bet.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}