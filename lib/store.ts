import { PrismaClient, BetStatus } from "@prisma/client";
import { calculateProfit } from "./calculations";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/* ───────────────────────────────
   Bankroll
─────────────────────────────── */

export async function getConfig() {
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

export async function setConfig(input: {
  initialBankroll?: number;
  unitSize?: number;
  currency?: string;
}) {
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

export async function getAllBets() {
  return prisma.bet.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getBetById(id: string) {
  return prisma.bet.findUnique({
    where: { id },
  });
}

export async function createBet(input: {
  sport: string;
  league?: string | null;
  event: string;
  market: string;
  odds: number;
  stake: number;
  status: BetStatus,
  settledAt?: Date | null;
  notes?: string | null;
}) {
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
  input: Partial<{
    sport: string;
    league?: string | null;
    event: string;
    market: string;
    odds: number;
    stake: number;
    status: BetStatus;
    settledAt?: Date | null;
    notes?: string | null;
  }>
) {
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

export async function deleteBet(id: string) {
  try {
    await prisma.bet.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}