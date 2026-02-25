import * as store from "../lib/store";
import type { Bet, CreateBetInput, UpdateBetInput } from "../types/bet";

export async function getAll(): Promise<Bet[]> {
  return store.getAllBets();
}

export async function getById(id: string) {
  return store.getBetById(id); // returns Bet | null
}

export async function create(input: CreateBetInput) {
  return store.createBet(input);
}

export async function update(
  id: string,
  input: UpdateBetInput
): Promise<Bet | null> {
  return store.updateBet(id, input);
}

export async function remove(id: string): Promise<boolean> {
  return store.deleteBet(id);
}