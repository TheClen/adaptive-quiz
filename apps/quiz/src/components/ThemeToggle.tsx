import { useTheme } from "../app/theme.js";
import styles from "./ThemeToggle.module.css";

/**
 * Switches between the dark and light themes (plan 002 §6.4). Its name stays
 * "Light theme"; `aria-pressed` says whether the light theme is on, so screen
 * readers announce the state (AC-2.6). The icon is decorative.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={theme === "light"}
      onClick={toggleTheme}
    >
      <SunIcon />
      Light theme
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <path
        d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
