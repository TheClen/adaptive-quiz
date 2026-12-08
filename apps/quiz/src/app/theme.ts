import { useState } from "react";

/** The two themes of the design system (plan 002 §6.1). Dark is the default. */
export type Theme = "dark" | "light";

/**
 * Where the visitor's choice is remembered (plan 002 §6.2). `public/theme-init.js`
 * reads the same key before the first paint.
 */
export const THEME_STORAGE_KEY = "adaptive-quiz-theme";

/** The theme the page shows: the `data-theme` attribute on `<html>`. */
export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/**
 * Shows `theme` at once, then tries to remember it for later visits (AC-2.4). When
 * storage is unavailable, the theme still applies to this visit (AC-2.7).
 */
export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Not remembered: the next visit opens in the default dark theme.
  }
}

/**
 * The current theme and a function that switches to the other one. Only the theme
 * control uses it: the CSS does the rest, so nothing else re-renders and the session
 * stays as it is (AC-2.3).
 */
export function useTheme(): { readonly theme: Theme; readonly toggleTheme: () => void } {
  const [theme, setTheme] = useState(readTheme);
  return {
    theme,
    toggleTheme() {
      const next = theme === "light" ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    },
  };
}
