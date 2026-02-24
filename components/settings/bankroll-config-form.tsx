"use client";

import { useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useConfig } from "./use-config";
import { formatCurrencyPlain, formatPercent } from "../../lib/utils";

export function BankrollConfigForm() {
  const { config, isLoading, isSaving, saveConfig } = useConfig();

  const [initialBankroll, setInitialBankroll] = useState("");
  const [unitSize, setUnitSize] = useState("");
  const [currency, setCurrency] = useState("");
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync fields when config loads
  useEffect(() => {
    if (!config) return;
    setInitialBankroll(String(config.initialBankroll));
    setUnitSize(String(config.unitSize * 100)); // store as %, display as %
    setCurrency(config.currency);
  }, [config]);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const ib = parseFloat(initialBankroll);
    const us = parseFloat(unitSize);

    if (isNaN(ib) || ib <= 0)
      next.initialBankroll = "Must be a positive number";
    if (isNaN(us) || us <= 0 || us > 50)
      next.unitSize = "Must be between 0.1% and 50%";
    if (!currency.trim())
      next.currency = "Currency symbol is required";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const ok = await saveConfig({
      initialBankroll: parseFloat(initialBankroll),
      unitSize: parseFloat(unitSize) / 100, // convert % back to decimal
      currency: currency.trim(),
    });

    if (ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  // Live preview calculations
  const bankrollNum = parseFloat(initialBankroll) || 0;
  const unitSizeNum = parseFloat(unitSize) / 100 || 0;
  const unitValue   = bankrollNum * unitSizeNum;
  const maxSafe5pct = bankrollNum * 0.05;

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-[var(--muted)]" />
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Initial bankroll */}
      <div className="flex flex-col gap-1.5">
        <Label>Initial Bankroll</Label>
        <div className="flex gap-2">
          <span className="flex items-center px-3 rounded-l-md border border-r-0 border-[var(--border)] bg-[var(--muted)] text-sm text-[var(--muted-foreground)]">
            {currency || "R$"}
          </span>
          <Input
            type="number"
            step="0.01"
            min="1"
            value={initialBankroll}
            onChange={(e) => {
              setInitialBankroll(e.target.value);
              setSaved(false);
            }}
            className="rounded-l-none"
            placeholder="1000.00"
          />
        </div>
        {errors.initialBankroll && (
          <p className="text-xs text-red-500">{errors.initialBankroll}</p>
        )}
        <p className="text-xs text-[var(--muted-foreground)]">
          The starting amount your metrics are calculated from.
          Changing this recalculates all derived metrics.
        </p>
      </div>

      {/* Unit size */}
      <div className="flex flex-col gap-1.5">
        <Label>Unit Size (%)</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            step="0.1"
            min="0.1"
            max="50"
            value={unitSize}
            onChange={(e) => {
              setUnitSize(e.target.value);
              setSaved(false);
            }}
            placeholder="1"
          />
          <span className="flex items-center px-3 rounded-r-md border border-l-0 border-[var(--border)] bg-[var(--muted)] text-sm text-[var(--muted-foreground)]">
            %
          </span>
        </div>
        {errors.unitSize && (
          <p className="text-xs text-red-500">{errors.unitSize}</p>
        )}
        <p className="text-xs text-[var(--muted-foreground)]">
          1 unit = {formatPercent(unitSizeNum)} of bankroll ={" "}
          <strong className="text-[var(--foreground)]">
            {formatCurrencyPlain(unitValue, currency || "R$")}
          </strong>
        </p>
      </div>

      {/* Currency symbol */}
      <div className="flex flex-col gap-1.5">
        <Label>Currency Symbol</Label>
        <Input
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            setSaved(false);
          }}
          placeholder="R$"
          maxLength={5}
          className="w-24"
        />
        {errors.currency && (
          <p className="text-xs text-red-500">{errors.currency}</p>
        )}
      </div>

      <Separator />

      {/* Live preview */}
      <div className="rounded-lg bg-[var(--muted)] p-4 flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
          Live Preview
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
          <span className="text-[var(--muted-foreground)]">1 unit =</span>
          <span className="font-medium text-[var(--foreground)]">
            {formatCurrencyPlain(unitValue, currency || "R$")}
          </span>
          <span className="text-[var(--muted-foreground)]">5% max stake =</span>
          <span className="font-medium text-[var(--foreground)]">
            {formatCurrencyPlain(maxSafe5pct, currency || "R$")}
          </span>
          <span className="text-[var(--muted-foreground)]">5 units =</span>
          <span className="font-medium text-[var(--foreground)]">
            {formatCurrencyPlain(unitValue * 5, currency || "R$")}
          </span>
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-500">
            <CheckCircle2 className="w-4 h-4" />
            Saved successfully
          </span>
        )}
      </div>
    </form>
  );
}