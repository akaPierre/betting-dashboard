"use client";

import { useAnalytics } from "./use-analytics";
import { CumulativeProfitChart } from "./cumulative-profit-chart";
import { ROIChart } from "./roi-chart";
import { SportBreakdownChart } from "./sport-breakdown-chart";
import { MonthlyPerformanceChart } from "./monthly-performance-chart";
import { SportStatsTable } from "./sport-stats-table";
import { MetricCardSkeleton } from "../dashboard/metric-card-skeleton";

export function AnalyticsClient() {
  const { data, isLoading, error } = useAnalytics();

  if (error) {
    return (
      <div className="flex items-center justify-center h-48 rounded-xl border border-red-500/30 bg-red-500/5">
        <p className="text-sm text-red-500">Failed to load analytics: {error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          Analytics
        </h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
          Performance trends and breakdowns
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <MetricCardSkeleton key={i} />
          ))}
        </div>
      ) : data ? (
        <>
          {/* Row 1: full-width profit chart */}
          <CumulativeProfitChart data={data.dailyProfit} />

          {/* Row 2: ROI + Sport breakdown side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ROIChart data={data.roiOverTime} />
            <SportBreakdownChart data={data.sportStats} />
          </div>

          {/* Row 3: Monthly + Sport stats table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <MonthlyPerformanceChart data={data.monthlyPerformance} />
            <SportStatsTable data={data.sportStats} />
          </div>
        </>
      ) : null}
    </div>
  );
}