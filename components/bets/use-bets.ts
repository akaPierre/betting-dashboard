"use client";

import { useCallback, useEffect, useState } from "react";
import type { Bet, CreateBetInput, UpdateBetInput } from "../../types/bet";

interface UseBetsResult {
  bets: Bet[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
  createBet: (input: CreateBetInput) => Promise<Bet | null>;
  updateBet: (id: string, input: UpdateBetInput) => Promise<Bet | null>;
  deleteBet: (id: string) => Promise<boolean>;
}

export function useBets(): UseBetsResult {
  const [bets, setBets] = useState<Bet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bets");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json() as Bet[];
      setBets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const createBet = useCallback(async (input: CreateBetInput): Promise<Bet | null> => {
    try {
      const res = await fetch("/api/bets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const bet = await res.json() as Bet;
      setBets((prev) => [...prev, bet]);
      return bet;
    } catch {
      return null;
    }
  }, []);

  const updateBet = useCallback(async (id: string, input: UpdateBetInput): Promise<Bet | null> => {
    try {
      const res = await fetch(`/api/bets/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const updated = await res.json() as Bet;
      setBets((prev) => prev.map((b) => (b.id === id ? updated : b)));
      return updated;
    } catch {
      return null;
    }
  }, []);

  const deleteBet = useCallback(async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/bets/${id}`, { method: "DELETE" });
      if (!res.ok) return false;
      setBets((prev) => prev.filter((b) => b.id !== id));
      return true;
    } catch {
      return false;
    }
  }, []);

  return { bets, isLoading, error, refresh, createBet, updateBet, deleteBet };
}