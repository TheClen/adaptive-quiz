import type { Locator, Page } from "@playwright/test";

/** The theme control in the banner of every screen (plan 002 §6.4). */
export function themeToggle(page: Page): Locator {
  return page.getByRole("button", { name: "Light theme", exact: true });
}
