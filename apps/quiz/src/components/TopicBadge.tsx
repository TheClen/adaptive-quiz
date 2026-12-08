import type { TopicId } from "@ai-in-learning/shared-types";

import { TOPIC_LABELS } from "../app/topics.js";
import styles from "./TopicBadge.module.css";

/**
 * The topic's name in a pill of its topic colour (plan 002 §7.1). The colour only
 * identifies the topic, never right or wrong; the name carries the meaning.
 */
export function TopicBadge({ topic }: { readonly topic: TopicId }) {
  return (
    <span className={styles.badge} data-topic={topic}>
      {TOPIC_LABELS[topic]}
    </span>
  );
}
