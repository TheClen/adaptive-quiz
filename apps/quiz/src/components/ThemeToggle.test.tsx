import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { THEME_STORAGE_KEY } from "../app/theme.js";
import { expectNoAxeViolations } from "../testing/axe.js";
import { ThemeToggle } from "./ThemeToggle.js";

function toggle() {
  return screen.getByRole("button", { name: "Light theme" });
}

describe("ThemeToggle", () => {
  it('is a button named "Light theme", not pressed in the dark theme (AC-2.6)', async () => {
    const { container } = render(<ThemeToggle />);

    expect(toggle().getAttribute("aria-pressed")).toBe("false");
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    await expectNoAxeViolations(container);
  });

  it("switches to light and back, keeping its name, and remembers the choice (AC-2.2, AC-2.4, AC-2.6)", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(toggle());
    expect(toggle().getAttribute("aria-pressed")).toBe("true");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");

    await user.click(toggle());
    expect(toggle().getAttribute("aria-pressed")).toBe("false");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("starts pressed when the page is already light (AC-2.4)", () => {
    document.documentElement.dataset.theme = "light";
    render(<ThemeToggle />);

    expect(toggle().getAttribute("aria-pressed")).toBe("true");
  });

  it("works with the keyboard: Space and Enter (AC-2.6)", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.tab();
    expect(document.activeElement).toBe(toggle());
    await user.keyboard(" ");
    expect(toggle().getAttribute("aria-pressed")).toBe("true");
    await user.keyboard("{Enter}");
    expect(toggle().getAttribute("aria-pressed")).toBe("false");
  });
});
