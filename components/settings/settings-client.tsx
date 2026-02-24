"use client";

import { Separator } from "../../components/ui/separator";
import { BankrollConfigForm } from "./bankroll-config-form";
import { StakeCalculator } from "./stake-calculator";
import { ExposureView } from "./exposure-view";

interface Section {
  title: string;
  description: string;
  content: React.ReactNode;
}

export function SettingsClient() {
  const sections: Section[] = [
    {
      title: "Bankroll Configuration",
      description:
        "Set your starting bankroll, unit size, and currency. These values drive all metric calculations across the dashboard.",
      content: <BankrollConfigForm />,
    },
    {
      title: "Stake Calculator",
      description:
        "Calculate the recommended stake for any bet based on your current bankroll, unit size, and max risk tolerance.",
      content: <StakeCalculator />,
    },
    {
      title: "Exposure Monitor",
      description:
        "Live view of how much of your bankroll is currently at risk across all pending bets.",
      content: <ExposureView />,
    },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          Settings
        </h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
          Bankroll configuration and risk management tools
        </p>
      </div>

      {sections.map((section, i) => (
        <div key={section.title} className="flex flex-col gap-4">
          {i > 0 && <Separator />}
          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              {section.title}
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
              {section.description}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
            {section.content}
          </div>
        </div>
      ))}
    </div>
  );
}