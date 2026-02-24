import * as store from "../lib/store";
import type { Bet } from "../types/bet";
import type { CreateBetInput, UpdateBetInput } from "../types/bet";

export function getAll(): Bet[] {
  return store.getAllBets();
}

export function getById(id: string): Bet | undefined {
  return store.getBetById(id);
}

export function create(input: CreateBetInput): Bet {
  const { profit: _, ...rest } = input;
  return store.createBet(rest);
}

export function update(id: string, input: UpdateBetInput): Bet | null {
  return store.updateBet(id, input);
}

export function remove(id: string): boolean {
  return store.deleteBet(id);
}