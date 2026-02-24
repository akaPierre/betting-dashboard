"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  THEME_COLORS,
  DEFAULT_COLOR,
  COLOR_STORAGE_KEY,
  type ThemeColor,
} from "@/lib/theme-colors";

type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
  activeColor: string;
  setActiveColor: (name: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_STORAGE_KEY = "betting-theme";

function applyColor(colorName: string, resolved: "light" | "dark") {
  const color: ThemeColor =
    THEME_COLORS.find((c) => c.name === colorName) ??
    THEME_COLORS[0];

  const root = document.documentElement;
  root.style.setProperty(
    "--primary",
    resolved === "dark" ? color.dark : color.light
  );
  root.style.setProperty(
    "--primary-foreground",
    resolved === "dark" ? color.darkFg : color.lightFg
  );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [activeColor, setActiveColorState] = useState<string>(DEFAULT_COLOR);

  // Hydrate from localStorage
  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    const storedColor = localStorage.getItem(COLOR_STORAGE_KEY);
    if (storedTheme) setThemeState(storedTheme);
    if (storedColor) setActiveColorState(storedColor);
  }, []);

  // Apply theme class + color on every theme/color change
  useEffect(() => {
    const root = document.documentElement;

    const resolve = (t: Theme): "light" | "dark" =>
      t === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : t;

    const resolved = resolve(theme);
    root.classList.remove("light", "dark");
    root.classList.add(resolved);
    setResolvedTheme(resolved);
    applyColor(activeColor, resolved);
    localStorage.setItem(THEME_STORAGE_KEY, theme);

    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => {
        const r = mq.matches ? "dark" : "light";
        root.classList.remove("light", "dark");
        root.classList.add(r);
        setResolvedTheme(r);
        applyColor(activeColor, r);
      };
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [theme, activeColor]);

  const setTheme = (t: Theme) => setThemeState(t);

  const setActiveColor = (name: string) => {
    setActiveColorState(name);
    localStorage.setItem(COLOR_STORAGE_KEY, name);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, resolvedTheme, activeColor, setActiveColor }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}