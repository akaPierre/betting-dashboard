"use client";

import { useEffect, useState, useCallback } from "react";
import type { BankrollMetrics } from "../../types/bankroll";

interface UseBankrollResult {
  metrics: BankrollMetrics | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useBankroll(): UseBankrollResult {
  const [metrics, setMetrics] = useState<BankrollMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch_ = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bankroll");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json() as BankrollMetrics;
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch_();
  }, [fetch_]);

  return { metrics, isLoading, error, refresh: fetch_ };
}