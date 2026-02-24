export type BetStatus = "pending" | "won" | "lost" | "push";

export type Sport =
  | "football"
  | "basketball"
  | "tennis"
  | "baseball"
  | "hockey"
  | "soccer"
  | "mma"
  | "other";

export interface Bet {
  id: string;
  createdAt: string;        // ISO 8601
  settledAt?: string;       // ISO 8601, undefined if pending
  sport: Sport;
  league?: string;
  event: string;
  market: string;
  odds: number;             // decimal format, e.g. 1.95
  stake: number;            // in currency units
  status: BetStatus;
  profit: number;           // net profit/loss after settlement (0 if pending)
  notes?: string;
}

export type CreateBetInput = Omit<Bet, "id" | "createdAt" | "profit"> & {
  profit?: number;
};

export type UpdateBetInput = Partial<Omit<Bet, "id" | "createdAt">>;