"use client";

import { useCallback, useEffect, useState } from "react";
import type { ExposureSummary } from "../../types/bankroll";

interface UseExposureResult {
  exposure: ExposureSummary | null;
  isLoading: boolean;
  refresh: () => void;
}

export function useExposure(): UseExposureResult {
  const [exposure, setExposure] = useState<ExposureSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/risk");
      if (!res.ok) throw new Error();
      setExposure(await res.json() as ExposureSummary);
    } catch {
      // silent — non-critical
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { exposure, isLoading, refresh };
}