import { expect, type Locator, type Page } from "@playwright/test";

/** The theme control in the banner of every screen (plan 002 §6.4). */
export function themeToggle(page: Page): Locator {
  return page.getByRole("button", { name: "Light theme", exact: true });
}

/**
 * What spec 002 asks of every screen: the theme control (AC-2.2) and no keyboard
 * shortcut hint (AC-1.4).
 */
export async function expectThemeControlAndNoKeyHints(page: Page): Promise<void> {
  await expect(themeToggle(page)).toBeVisible();
  await expect(page.locator("kbd")).toHaveCount(0);
}
