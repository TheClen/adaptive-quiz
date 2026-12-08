import type { TopicId } from "@ai-in-learning/shared-types";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { expectNoAxeViolations } from "../testing/axe.js";
import { Home } from "./Home.js";

describe("Home topic cards (AC-1.5)", () => {
  it("shows the eyebrow and one card per topic with its heading, sentence and button", async () => {
    const { container } = render(<Home onStart={() => undefined} />);

    expect(screen.getByText("10 questions · levels 1 to 5")).toBeDefined();

    const cards = within(
      screen.getByRole("list", { name: "Choose a topic to start" }),
    ).getAllByRole("listitem");
    expect(cards).toHaveLength(2);
    const [javascript, react] = cards;
    if (javascript === undefined || react === undefined) {
      throw new Error("Expected two topic cards");
    }

    expect(within(javascript).getByRole("heading", { level: 3, name: "JavaScript" })).toBeDefined();
    expect(
      within(javascript).getByText(
        "Closures, this binding, promises, the event loop and 13 more concepts.",
      ),
    ).toBeDefined();
    expect(within(javascript).getByRole("button", { name: "Start JavaScript" })).toBeDefined();

    expect(within(react).getByRole("heading", { level: 3, name: "React" })).toBeDefined();
    expect(
      within(react).getByText("State, useEffect, memoization, context and 9 more concepts."),
    ).toBeDefined();
    expect(within(react).getByRole("button", { name: "Start React" })).toBeDefined();

    await expectNoAxeViolations(container);
  });

  it("starts a session on the topic of the button", async () => {
    const started: TopicId[] = [];
    const user = userEvent.setup();
    render(<Home onStart={(topic) => started.push(topic)} />);

    await user.click(screen.getByRole("button", { name: "Start React" }));
    await user.click(screen.getByRole("button", { name: "Start JavaScript" }));

    expect(started).toEqual(["react", "javascript"]);
  });
});
