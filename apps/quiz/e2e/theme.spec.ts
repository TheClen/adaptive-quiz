import { expect, type Page, test } from "@playwright/test";

import { THEME_STORAGE_KEY } from "../src/app/theme.js";
import { countVowelsExercise, javascript } from "./fixtures/javascript.js";
import { codeEditor, replaceCode, tabTo } from "./support/keyboard.js";
import { mockQuizApi } from "./support/mockApi.js";
import { themeToggle } from "./support/theme.js";

/**
 * The theme control and the first paint (spec 002, US-2). These tests set the
 * theme themselves, so they run in the dark project only (playwright.config.ts).
 */

/** The page background of each theme: `--bg` in tokens.css. */
const BACKGROUND = { dark: "rgb(13, 14, 17)", light: "rgb(247, 247, 245)" } as const;

async function expectTheme(page: Page, theme: keyof typeof BACKGROUND): Promise<void> {
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await expect(page.locator("body")).toHaveCSS("background-color", BACKGROUND[theme]);
}

/** Starts a JavaScript session whose first question is `questions[0]`. */
async function startSession(page: Page, questions = javascript.questions): Promise<void> {
  const api = await mockQuizApi(page, { ...javascript, questions });
  await page.goto("/");
  await page.getByRole("button", { name: "Start JavaScript" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Question 1" })).toBeVisible();
  expect(api.problems).toEqual([]);
}

test("a first visit opens in the dark theme (AC-2.1)", async ({ page }) => {
  await page.goto("/");
  await expectTheme(page, "dark");
  await expect(themeToggle(page)).toHaveAttribute("aria-pressed", "false");
});

test("the choice survives a reload (AC-2.4)", async ({ page }) => {
  await page.goto("/");
  await themeToggle(page).click();
  await expectTheme(page, "light");

  await page.reload();
  await expectTheme(page, "light");
  await expect(themeToggle(page)).toHaveAttribute("aria-pressed", "true");

  await themeToggle(page).click();
  await page.reload();
  await expectTheme(page, "dark");
});

test("a stored light theme is set before the app runs (AC-2.5)", async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem(key, "light");
  }, THEME_STORAGE_KEY);
  // Without the app's scripts, only theme-init.js can set the theme.
  await page.route("**/assets/*.js", (route) => route.abort());

  await page.goto("/");
  await expectTheme(page, "light");
  await expect(page.getByRole("heading")).toHaveCount(0);
});

test("the toggle works with the keyboard and says whether light is on (AC-2.6)", async ({
  page,
}) => {
  await page.goto("/");
  await tabTo(page, themeToggle(page));

  await page.keyboard.press("Space");
  await expectTheme(page, "light");
  await expect(themeToggle(page)).toHaveAttribute("aria-pressed", "true");

  await page.keyboard.press("Enter");
  await expectTheme(page, "dark");
  await expect(themeToggle(page)).toHaveAttribute("aria-pressed", "false");
});

test("switching theme keeps the selected answer (AC-2.3)", async ({ page }) => {
  await startSession(page);
  const option = page.getByRole("radio").nth(1);
  await option.check();

  await themeToggle(page).click();
  await expectTheme(page, "light");
  await expect(option).toBeChecked();
  await expect(page.getByRole("heading", { level: 1, name: "Question 1" })).toBeVisible();
});

test("switching theme keeps the code in the editor (AC-2.3)", async ({ page }) => {
  await startSession(page, [countVowelsExercise]);
  await codeEditor(page).click();
  await replaceCode(page, "function countVowels(text) { return 42; }");

  await themeToggle(page).click();
  await expectTheme(page, "light");
  await expect(codeEditor(page)).toHaveText("function countVowels(text) { return 42; }");
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("nothing animates on the loading screen (AC-3.3)", async ({ page }) => {
    await mockQuizApi(page, javascript);
    // Holds the first question back, so the loading screen stays.
    await page.route("**/api/quiz/next-question", () => undefined, { times: 1 });

    await page.goto("/");
    await page.getByRole("button", { name: "Start JavaScript" }).click();
    await expect(page.getByRole("status")).toHaveText("Preparing your question…");
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});
