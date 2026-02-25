import { PrismaClient } from "@prisma/client";
import type { Bet } from "@/types/bet";
import type { BankrollConfig } from "@/types/bankroll";
import { calculateProfit } from "./calculations";
import { getPrisma } from "./prisma";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/* ───────────────────────────────
   Bankroll
─────────────────────────────── */

export async function getConfig(): Promise<BankrollConfig> {
  const prisma = getPrisma();
  return prisma.bankrollConfig.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      initialBankroll: 1000,
      unitSize: 0.01,
      currency: "R$",
    },
  });
}

export async function setConfig(
  input: Partial<BankrollConfig>
): Promise<BankrollConfig> {
  const prisma = getPrisma();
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
  const prisma = getPrisma();
  return prisma.bet.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getBetById(id: string): Promise<Bet | null> {
  const prisma = getPrisma();
  return prisma.bet.findUnique({ where: { id } });
}

export async function createBet(
  input: Omit<Bet, "id" | "createdAt" | "profit">
): Promise<Bet> {
  const prisma = getPrisma();
  const profit = calculateProfit({
    odds: input.odds,
    stake: input.stake,
    status: input.status,
  });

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
  const prisma = getPrisma();
  const existing = await prisma.bet.findUnique({
    where: { id },
  });

  if (!existing) return null;

  const profit = calculateProfit({
    odds: input.odds ?? existing.odds,
    stake: input.stake ?? existing.stake,
    status: input.status ?? existing.status,
  });

  return prisma.bet.update({
    where: { id },
    data: {
      ...input,
      profit,
    },
  });
}

export async function deleteBet(id: string): Promise<boolean> {
  const prisma = getPrisma();
  try {
    await prisma.bet.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}