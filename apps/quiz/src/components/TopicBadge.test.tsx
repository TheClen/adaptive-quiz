import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { expectNoAxeViolations } from "../testing/axe.js";
import { TopicBadge } from "./TopicBadge.js";

describe("TopicBadge", () => {
  it.each([
    ["javascript", "JavaScript"],
    ["react", "React"],
  ] as const)("writes the name of %s and marks its topic for the colour", async (topic, name) => {
    const { container } = render(<TopicBadge topic={topic} />);

    const badge = screen.getByText(name);
    expect(badge.textContent).toBe(name);
    expect(badge.getAttribute("data-topic")).toBe(topic);
    await expectNoAxeViolations(container);
  });
});
