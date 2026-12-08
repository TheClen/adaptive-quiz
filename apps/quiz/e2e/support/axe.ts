import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/**
 * Scans the whole page with axe, every rule enabled, and fails with a readable list
 * of violations (NFR-2). Unlike the jsdom scans of the component tests, this one
 * renders, so it also checks colour contrast. Each Playwright project is named after
 * the theme it runs in, and the scan first checks that the page shows that theme, so
 * every screen is scanned in both themes (AC-3.1).
 */
export async function expectNoAxeViolations(page: Page, screen: string): Promise<void> {
  const theme = test.info().project.name;
  await expect(
    page.locator("html"),
    `the ${screen} screen is in the ${theme} theme`,
  ).toHaveAttribute("data-theme", theme);
  const results = await new AxeBuilder({ page }).analyze();
  const violations = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(" ")).join(", ")})`,
  );
  expect(violations, `axe violations on the ${screen} screen, ${theme} theme`).toEqual([]);
}
