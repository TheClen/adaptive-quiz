import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import themeInitSource from "../../public/theme-init.js?raw";
import { applyTheme, readTheme, THEME_STORAGE_KEY } from "./theme.js";

/** Runs `public/theme-init.js` the way the browser does: as a classic script. */
function runThemeInit(): void {
  const script = document.createElement("script");
  script.textContent = themeInitSource;
  document.head.append(script);
  script.remove();
}

beforeEach(() => {
  // index.html ships with the dark theme.
  document.documentElement.dataset.theme = "dark";
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("theme-init.js", () => {
  it("applies a stored light theme before the app runs (AC-2.4, AC-2.5)", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    runThemeInit();
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it.each([
    ["a stored dark theme", "dark"],
    ["an invalid value", "blue"],
  ])("keeps the dark theme with %s", (_case, stored) => {
    localStorage.setItem(THEME_STORAGE_KEY, stored);
    runThemeInit();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("keeps the dark theme on a first visit (AC-2.1)", () => {
    runThemeInit();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("keeps the dark theme when storage throws (AC-2.7)", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage is disabled");
    });
    runThemeInit();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

describe("readTheme", () => {
  it("reads the attribute on <html>, dark unless it says light", () => {
    expect(readTheme()).toBe("dark");
    document.documentElement.dataset.theme = "light";
    expect(readTheme()).toBe("light");
    delete document.documentElement.dataset.theme;
    expect(readTheme()).toBe("dark");
  });
});

describe("applyTheme", () => {
  it("shows the theme and remembers it (AC-2.4)", () => {
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");

    applyTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("still switches the theme when storage throws (AC-2.7)", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage is full");
    });
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("is what theme-init.js reads back (the shared storage key)", () => {
    applyTheme("light");
    document.documentElement.dataset.theme = "dark";
    runThemeInit();
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
