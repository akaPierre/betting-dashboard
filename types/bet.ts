import { Bet as PrismaBet, BetStatus } from "@prisma/client";

export type Bet = PrismaBet;

export type { BetStatus };

export type Sport = string;

export type CreateBetInput = Omit<Bet, "id" | "createdAt" | "profit">;

export type UpdateBetInput = Partial<Omit<Bet, "id" | "createdAt">>;