import { MAX_LEVEL } from "@ai-in-learning/core";
import { type Level, SESSION_LENGTH, type TopicId } from "@ai-in-learning/shared-types";

import { TOPIC_LABELS } from "../app/topics.js";
import styles from "./ScoreCard.module.css";

/**
 * The top of the summary (AC-7.1, plan 002 §7): "JavaScript quiz complete", the
 * score sentence as the screen's focusable `h1`, and the final level, next to the
 * score as a big numeral. The numeral repeats the sentence, so it is hidden from
 * assistive technologies (AC-1.3). The card is the only element with the
 * `shadow-pop` shadow.
 */
export function ScoreCard({
  id,
  topic,
  score,
  finalLevel,
}: {
  /** The `h1`'s id, which labels the summary screen. */
  readonly id: string;
  readonly topic: TopicId;
  readonly score: number;
  readonly finalLevel: Level;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.text}>
        <p className={styles.eyebrow}>{TOPIC_LABELS[topic]} quiz complete</p>
        <h1 id={id} className={styles.title} tabIndex={-1}>
          {score} out of {SESSION_LENGTH} correct
        </h1>
        <p className={styles.lead}>
          You finished at level {finalLevel}/{MAX_LEVEL}.
        </p>
      </div>
      <p className={styles.number} aria-hidden="true">
        {score}
        <span className={styles.total}>/{SESSION_LENGTH}</span>
      </p>
    </div>
  );
}
