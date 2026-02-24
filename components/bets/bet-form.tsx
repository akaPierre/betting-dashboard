"use client";

import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { BET_STATUSES, SPORTS } from "../../lib/constants";
import type { Bet, CreateBetInput, UpdateBetInput, BetStatus, Sport } from "../../types/bet";

interface BetFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBetInput | UpdateBetInput) => Promise<void>;
  editingBet?: Bet | null;
}

interface FormState {
  sport: Sport;
  league: string;
  event: string;
  market: string;
  odds: string;
  stake: string;
  status: BetStatus;
  settledAt: string;
  notes: string;
}

const EMPTY_FORM: FormState = {
  sport: "football",
  league: "",
  event: "",
  market: "",
  odds: "",
  stake: "",
  status: "pending",
  settledAt: "",
  notes: "",
};

function betToForm(bet: Bet): FormState {
  return {
    sport: bet.sport,
    league: bet.league ?? "",
    event: bet.event,
    market: bet.market,
    odds: String(bet.odds),
    stake: String(bet.stake),
    status: bet.status,
    settledAt: bet.settledAt
      ? new Date(bet.settledAt).toISOString().slice(0, 16)
      : "",
    notes: bet.notes ?? "",
  };
}

export function BetForm({ open, onClose, onSubmit, editingBet }: BetFormProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const isEditing = Boolean(editingBet);

  // Sync form when editing bet changes
  useEffect(() => {
    if (editingBet) {
      setForm(betToForm(editingBet));
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingBet, open]);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.event.trim())   next.event  = "Event is required";
    if (!form.market.trim())  next.market = "Market is required";

    const odds = parseFloat(form.odds);
    if (isNaN(odds) || odds <= 1) next.odds = "Odds must be greater than 1";

    const stake = parseFloat(form.stake);
    if (isNaN(stake) || stake <= 0) next.stake = "Stake must be positive";

    if (
      form.status !== "pending" &&
      !form.settledAt
    ) {
      next.settledAt = "Settlement date required for non-pending bets";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const payload: CreateBetInput = {
      sport: form.sport,
      league: form.league || undefined,
      event: form.event.trim(),
      market: form.market.trim(),
      odds: parseFloat(form.odds),
      stake: parseFloat(form.stake),
      status: form.status,
      settledAt: form.settledAt
        ? new Date(form.settledAt).toISOString()
        : undefined,
      notes: form.notes || undefined,
    };

    await onSubmit(isEditing ? payload : payload);
    setIsSubmitting(false);
    onClose();
  }

  function field(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{isEditing ? "Edit Bet" : "Add New Bet"}</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-6">
          {/* Sport + League */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Sport</Label>
              <Select value={form.sport} onValueChange={(v) => field("sport", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SPORTS.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>League <span className="text-[var(--muted-foreground)]">(optional)</span></Label>
              <Input
                placeholder="e.g. Premier League"
                value={form.league}
                onChange={(e) => field("league", e.target.value)}
              />
            </div>
          </div>

          {/* Event */}
          <div className="flex flex-col gap-1.5">
            <Label>Event</Label>
            <Input
              placeholder="e.g. Arsenal vs Chelsea"
              value={form.event}
              onChange={(e) => field("event", e.target.value)}
            />
            {errors.event && (
              <p className="text-xs text-red-500">{errors.event}</p>
            )}
          </div>

          {/* Market */}
          <div className="flex flex-col gap-1.5">
            <Label>Market</Label>
            <Input
              placeholder="e.g. Arsenal Win, Over 2.5"
              value={form.market}
              onChange={(e) => field("market", e.target.value)}
            />
            {errors.market && (
              <p className="text-xs text-red-500">{errors.market}</p>
            )}
          </div>

          {/* Odds + Stake */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Odds (decimal)</Label>
              <Input
                type="number"
                step="0.01"
                min="1.01"
                placeholder="e.g. 1.95"
                value={form.odds}
                onChange={(e) => field("odds", e.target.value)}
              />
              {errors.odds && (
                <p className="text-xs text-red-500">{errors.odds}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Stake (R$)</Label>
              <Input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="e.g. 50.00"
                value={form.stake}
                onChange={(e) => field("stake", e.target.value)}
              />
              {errors.stake && (
                <p className="text-xs text-red-500">{errors.stake}</p>
              )}
            </div>
          </div>

          {/* Status + Settled At */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => field("status", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BET_STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>
                Settled At{" "}
                {form.status === "pending" && (
                  <span className="text-[var(--muted-foreground)]">(optional)</span>
                )}
              </Label>
              <Input
                type="datetime-local"
                value={form.settledAt}
                onChange={(e) => field("settledAt", e.target.value)}
              />
              {errors.settledAt && (
                <p className="text-xs text-red-500">{errors.settledAt}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-1.5">
            <Label>Notes <span className="text-[var(--muted-foreground)]">(optional)</span></Label>
            <Textarea
              placeholder="Analysis, rationale, tips source..."
              value={form.notes}
              onChange={(e) => field("notes", e.target.value)}
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving..."
                : isEditing
                ? "Save Changes"
                : "Add Bet"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}