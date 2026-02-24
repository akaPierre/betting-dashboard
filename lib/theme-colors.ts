export interface ThemeColor {
  name: string;
  label: string;
  light: string; // oklch value for --primary in light mode
  dark: string;  // oklch value for --primary in dark mode
  lightFg: string; // --primary-foreground in light mode
  darkFg: string;  // --primary-foreground in dark mode
}

export const THEME_COLORS: ThemeColor[] = [
  {
    name: "neutral",
    label: "Neutral",
    light: "oklch(0.205 0 0)",
    dark: "oklch(0.922 0 0)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.205 0 0)",
  },
  {
    name: "blue",
    label: "Blue",
    light: "oklch(0.546 0.245 262.881)",
    dark: "oklch(0.707 0.165 254.624)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.985 0 0)",
  },
  {
    name: "green",
    label: "Green",
    light: "oklch(0.527 0.154 150.069)",
    dark: "oklch(0.696 0.17 162.48)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.985 0 0)",
  },
  {
    name: "orange",
    label: "Orange",
    light: "oklch(0.646 0.222 41.116)",
    dark: "oklch(0.75 0.183 55.934)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.985 0 0)",
  },
  {
    name: "rose",
    label: "Rose",
    light: "oklch(0.596 0.232 10.249)",
    dark: "oklch(0.712 0.194 13.428)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.985 0 0)",
  },
  {
    name: "violet",
    label: "Violet",
    light: "oklch(0.511 0.262 276.966)",
    dark: "oklch(0.702 0.183 293.541)",
    lightFg: "oklch(0.985 0 0)",
    darkFg: "oklch(0.985 0 0)",
  },
];

export const DEFAULT_COLOR = "neutral";
export const COLOR_STORAGE_KEY = "betting-color";