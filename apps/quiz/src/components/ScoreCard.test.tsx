import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { expectNoAxeViolations } from "../testing/axe.js";
import { ScoreCard } from "./ScoreCard.js";

describe("ScoreCard", () => {
  it("keeps its sentence as the focusable h1 and hides the numeral (AC-1.3)", async () => {
    const { container } = render(
      <ScoreCard id="summary-title" topic="javascript" score={7} finalLevel={4} />,
    );

    const heading = screen.getByRole("heading", { level: 1, name: "7 out of 10 correct" });
    expect(heading.id).toBe("summary-title");
    expect(heading.tabIndex).toBe(-1);
    expect(screen.getByText("JavaScript quiz complete")).toBeDefined();
    expect(screen.getByText("You finished at level 4/5.")).toBeDefined();

    const numeral = container.querySelector("[aria-hidden='true']");
    expect(numeral?.textContent).toBe("7/10");
    expect(heading.contains(numeral)).toBe(false);
    await expectNoAxeViolations(container);
  });
});
