import { conceptsOf } from "@ai-in-learning/core";
import { describe, expect, it } from "vitest";

import { TOPIC_HIGHLIGHTS, TOPICS, topicSummary } from "./topics.js";

describe("topic highlights (AC-1.5)", () => {
  it.each(TOPICS)("names four distinct concepts of the %s catalogue", (topic) => {
    const highlights: readonly { readonly id: string }[] = TOPIC_HIGHLIGHTS[topic];
    const ids = highlights.map(({ id }) => id);
    const catalogue = new Set<string>(conceptsOf(topic).map(({ id }) => id));

    expect(new Set(ids).size).toBe(4);
    expect(ids.every((id) => catalogue.has(id))).toBe(true);
  });

  it.each(TOPICS)("counts the other concepts of %s from the catalogue", (topic) => {
    const more = conceptsOf(topic).length - 4;

    expect(more).toBeGreaterThan(0);
    expect(topicSummary(topic)).toMatch(new RegExp(` and ${String(more)} more concepts\\.$`));
  });

  it("writes the sentences of the screen design", () => {
    expect(topicSummary("javascript")).toBe(
      "Closures, this binding, promises, the event loop and 13 more concepts.",
    );
    expect(topicSummary("react")).toBe(
      "State, useEffect, memoization, context and 9 more concepts.",
    );
  });
});
