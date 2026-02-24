"use client";

import { useCallback, useEffect, useState } from "react";
import type { BankrollConfig } from "../../types/bankroll";

interface UseConfigResult {
  config: BankrollConfig | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  saveConfig: (input: Partial<BankrollConfig>) => Promise<boolean>;
}

export function useConfig(): UseConfigResult {
  const [config, setConfig] = useState<BankrollConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/bankroll/config");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      setConfig(await res.json() as BankrollConfig);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const saveConfig = useCallback(
    async (input: Partial<BankrollConfig>): Promise<boolean> => {
      setIsSaving(true);
      try {
        const res = await fetch("/api/bankroll/config", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        setConfig(await res.json() as BankrollConfig);
        return true;
      } catch {
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    []
  );

  return { config, isLoading, isSaving, error, saveConfig };
}