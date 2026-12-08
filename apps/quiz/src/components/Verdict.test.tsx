import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { expectNoAxeViolations } from "../testing/axe.js";
import { Verdict } from "./Verdict.js";

describe("Verdict", () => {
  it.each([
    [true, "Correct"],
    [false, "Incorrect"],
  ])(
    "keeps its word as the focusable h1 and hides its icon (correct: %s)",
    async (correct, word) => {
      const { container } = render(<Verdict id="feedback-title" correct={correct} />);

      const heading = screen.getByRole("heading", { level: 1, name: word });
      expect(heading.textContent).toBe(word);
      expect(heading.id).toBe("feedback-title");
      expect(heading.tabIndex).toBe(-1);
      expect(heading.getAttribute("data-correct")).toBe(String(correct));
      expect(heading.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
      await expectNoAxeViolations(container);
    },
  );
});
