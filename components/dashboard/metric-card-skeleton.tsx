export function MetricCardSkeleton() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col gap-3 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded bg-[var(--muted)]" />
        <div className="h-8 w-8 rounded-lg bg-[var(--muted)]" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-8 w-32 rounded bg-[var(--muted)]" />
        <div className="h-3 w-20 rounded bg-[var(--muted)]" />
      </div>
      <div className="flex items-center gap-1.5 pt-1 border-t border-[var(--border)]">
        <div className="h-3 w-3 rounded bg-[var(--muted)]" />
        <div className="h-3 w-28 rounded bg-[var(--muted)]" />
      </div>
    </div>
  );
}