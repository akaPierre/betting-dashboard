import * as store from "../lib/store";
// import type { Bet } from "../types/bet";
import type { Bet } from "@prisma/client";
import type { CreateBetInput, UpdateBetInput } from "../types/bet";

/**
 * Service layer for bet operations.
 * Fully async because Prisma store is async.
 */

export async function getAll(): Promise<Bet[]> {
  return await store.getAllBets();
}

export async function getById(id: string): Promise<Bet | null> {
  return await store.getBetById(id);
}

export async function create(input: CreateBetInput): Promise<Bet> {
  const rest = input;
  return await store.createBet(rest);
}

export async function update(
  id: string,
  input: UpdateBetInput
): Promise<Bet | null> {
  return await store.updateBet(id, input);
}

export async function remove(id: string): Promise<boolean> {
  return await store.deleteBet(id);
}