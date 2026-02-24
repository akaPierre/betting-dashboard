import { Badge } from "../../components/ui/badge";
import { cn } from "../../lib/utils";
import type { BetStatus } from "../../types/bet";

interface StatusBadgeProps {
  status: BetStatus;
}

const STATUS_STYLES: Record<BetStatus, string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  won:     "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  lost:    "bg-red-500/10 text-red-500 border-red-500/20",
  push:    "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

const STATUS_LABELS: Record<BetStatus, string> = {
  pending: "Pending",
  won:     "Won",
  lost:    "Lost",
  push:    "Push",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium capitalize", STATUS_STYLES[status])}
    >
      {STATUS_LABELS[status]}
    </Badge>
  );
}