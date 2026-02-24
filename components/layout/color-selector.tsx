"use client";

import { THEME_COLORS } from "@/lib/theme-colors";
import { useTheme } from "@/components/layout/theme-provider";

// Preview swatch uses the light-mode primary since we can't know
// the resolved theme before mount, so we use a static bg trick
const SWATCH_COLORS: Record<string, string> = {
  neutral: "#1a1a1a",
  blue:    "#2563eb",
  green:   "#16a34a",
  orange:  "#ea580c",
  rose:    "#e11d48",
  violet:  "#7c3aed",
};

export function ColorSelector() {
  const { activeColor, setActiveColor } = useTheme();

  return (
    <div className="flex items-center gap-1.5" aria-label="Color theme selector">
      {THEME_COLORS.map((color) => (
        <button
          key={color.name}
          onClick={() => setActiveColor(color.name)}
          aria-label={`${color.label} theme`}
          aria-pressed={activeColor === color.name}
          title={color.label}
          className={`w-5 h-5 rounded-full transition-all ring-offset-1 ring-offset-[var(--background)]
            ${
              activeColor === color.name
                ? "ring-2 ring-[var(--primary)] scale-110"
                : "hover:scale-110 opacity-70 hover:opacity-100"
            }
          `}
          style={{ backgroundColor: SWATCH_COLORS[color.name] }}
        />
      ))}
    </div>
  );
}