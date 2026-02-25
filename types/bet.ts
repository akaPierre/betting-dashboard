import type { Bet as PrismaBet } from "@prisma/client";

export type Bet = PrismaBet;

export type BetStatus = PrismaBet["status"];
export type Sport = PrismaBet["sport"];

export type CreateBetInput = Omit<
  Bet,
  "id" | "createdAt" | "profit"
>;

export type UpdateBetInput = Partial<
  Omit<Bet, "id" | "createdAt">
>;