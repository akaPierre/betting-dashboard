"use client";

import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Button } from "../../components/ui/button";
import { X } from "lucide-react";
import { BET_STATUSES, SPORTS } from "../../lib/constants";
import type { BetStatus, Sport } from "../../types/bet";

export interface BetFilters {
  search: string;
  status: BetStatus | "all";
  sport: Sport | "all";
}

interface BetFiltersProps {
  filters: BetFilters;
  onChange: (filters: BetFilters) => void;
}

const DEFAULT_FILTERS: BetFilters = {
  search: "",
  status: "all",
  sport: "all",
};

export function BetFilterBar({ filters, onChange }: BetFiltersProps) {
  const isDirty =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.sport !== "all";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search event, league, market..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="w-full sm:w-64"
      />

      <Select
        value={filters.status}
        onValueChange={(v) =>
          onChange({ ...filters, status: v as BetStatus | "all" })
        }
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {BET_STATUSES.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.sport}
        onValueChange={(v) =>
          onChange({ ...filters, sport: v as Sport | "all" })
        }
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Sport" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All sports</SelectItem>
          {SPORTS.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {isDirty && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(DEFAULT_FILTERS)}
          className="gap-1.5 text-[var(--muted-foreground)]"
        >
          <X className="w-3.5 h-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}