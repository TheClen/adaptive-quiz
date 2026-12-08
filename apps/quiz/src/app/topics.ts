import { type ConceptIdOf, conceptsOf } from "@ai-in-learning/core";
import type { TopicId } from "@ai-in-learning/shared-types";

/** The name of each topic, as the visitor sees it. */
export const TOPIC_LABELS = {
  javascript: "JavaScript",
  react: "React",
} as const satisfies Record<TopicId, string>;

/** The topics in the order the home screen offers them. */
export const TOPICS = ["javascript", "react"] as const satisfies readonly TopicId[];

/** The topic a visitor can switch to from the summary (AC-7.3). */
export function otherTopic(topic: TopicId): TopicId {
  return topic === "javascript" ? "react" : "javascript";
}

/** A concept named on a topic's home card, with the words the sentence uses for it. */
interface Highlight<T extends TopicId> {
  readonly id: ConceptIdOf<T>;
  readonly words: string;
}

type Highlights<T extends TopicId> = readonly [
  Highlight<T>,
  Highlight<T>,
  Highlight<T>,
  Highlight<T>,
];

/**
 * Four concepts of each topic, named on its home card (AC-1.5, plan 002 §7.1).
 * The ids are typed against the catalogue, so a concept removed from it fails
 * the type check. The words may differ from the catalogue label, to read as a
 * sentence.
 */
export const TOPIC_HIGHLIGHTS: { readonly [T in TopicId]: Highlights<T> } = {
  javascript: [
    { id: "closures", words: "Closures" },
    { id: "this-binding", words: "this binding" },
    { id: "promises", words: "promises" },
    { id: "event-loop", words: "the event loop" },
  ],
  react: [
    { id: "state-and-immutable-updates", words: "State" },
    { id: "use-effect", words: "useEffect" },
    { id: "memoization", words: "memoization" },
    { id: "context", words: "context" },
  ],
};

/**
 * The sentence of a topic's home card: its four highlighted concepts and how
 * many more the catalogue holds, for example "Closures, this binding, promises,
 * the event loop and 13 more concepts." (AC-1.5).
 */
export function topicSummary(topic: TopicId): string {
  const highlights: readonly { readonly words: string }[] = TOPIC_HIGHLIGHTS[topic];
  const more = conceptsOf(topic).length - highlights.length;
  return `${highlights.map(({ words }) => words).join(", ")} and ${String(more)} more concepts.`;
}
