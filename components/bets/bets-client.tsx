"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useBets } from "./use-bets";
import { BetTable } from "./bet-table";
import { BetForm } from "./bet-form";
import { BetFilterBar, type BetFilters } from "./bet-filters";
import { DeleteBetDialog } from "./delete-bet-dialog";
import { MetricCardSkeleton } from "../dashboard/metric-card-skeleton";
import type { Bet, CreateBetInput, UpdateBetInput } from "../../types/bet";

const DEFAULT_FILTERS: BetFilters = {
  search: "",
  status: "all",
  sport: "all",
};

export function BetsClient() {
  const { bets, isLoading, error, createBet, updateBet, deleteBet } = useBets();

  const [filters, setFilters] = useState<BetFilters>(DEFAULT_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editingBet, setEditingBet] = useState<Bet | null>(null);
  const [deletingBet, setDeletingBet] = useState<Bet | null>(null);

  const filteredBets = useMemo(() => {
    return bets
      .filter((b) => {
        if (filters.status !== "all" && b.status !== filters.status) return false;
        if (filters.sport !== "all" && b.sport !== filters.sport) return false;
        if (filters.search) {
          const q = filters.search.toLowerCase();
          return (
            b.event.toLowerCase().includes(q) ||
            b.market.toLowerCase().includes(q) ||
            (b.league?.toLowerCase().includes(q) ?? false)
          );
        }
        return true;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [bets, filters]);

  function handleEdit(bet: Bet) {
    setEditingBet(bet);
    setFormOpen(true);
  }

  function handleAddNew() {
    setEditingBet(null);
    setFormOpen(true);
  }

  function handleCloseForm() {
    setFormOpen(false);
    setEditingBet(null);
  }

  async function handleFormSubmit(data: CreateBetInput | UpdateBetInput) {
    if (editingBet) {
      await updateBet(editingBet.id, data as UpdateBetInput);
    } else {
      await createBet(data as CreateBetInput);
    }
  }

  async function handleDeleteConfirm() {
    if (!deletingBet) return;
    await deleteBet(deletingBet.id);
    setDeletingBet(null);
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-48 rounded-xl border border-red-500/30 bg-red-500/5">
        <p className="text-sm text-red-500">Failed to load bets: {error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Bets</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
            {isLoading
              ? "Loading..."
              : `${bets.length} total · ${filteredBets.length} shown`}
          </p>
        </div>
        <Button onClick={handleAddNew} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Bet
        </Button>
      </div>

      {/* Filters */}
      <BetFilterBar filters={filters} onChange={setFilters} />

      {/* Table */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <MetricCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <BetTable
          bets={filteredBets}
          onEdit={handleEdit}
          onDelete={setDeletingBet}
        />
      )}

      {/* Add / Edit Sheet */}
      <BetForm
        open={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        editingBet={editingBet}
      />

      {/* Delete Confirmation */}
      <DeleteBetDialog
        open={Boolean(deletingBet)}
        eventName={deletingBet?.event}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingBet(null)}
      />
    </div>
  );
}