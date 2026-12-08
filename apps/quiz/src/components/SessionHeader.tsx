import { MAX_LEVEL } from "@ai-in-learning/core";
import { SESSION_LENGTH } from "@ai-in-learning/shared-types";

import { APP_NAME } from "../app/appName.js";
import type { SessionProgress } from "../app/sessionReducer.js";
import { TOPIC_LABELS } from "../app/topics.js";
import styles from "./SessionHeader.module.css";

const POSITIONS = Array.from({ length: SESSION_LENGTH }, (_, index) => index + 1);
const LEVELS = Array.from({ length: MAX_LEVEL }, (_, index) => index + 1);

/**
 * The session progress shown on every screen of a session: topic, "Question n of
 * 10" and "Level n/5" (AC-1.3). It sits in the app's banner, next to the theme
 * control (plan 002 §6.4). The topic is a badge in its topic colour; ten progress
 * segments and five rising level bars repeat the counters, which stay written in
 * words, so they are decorative (plan 002 §7).
 */
export function SessionHeader({ progress }: { readonly progress: SessionProgress }) {
  return (
    <div className={styles.header}>
      <p className={styles.appName}>{APP_NAME}</p>
      <ul className={styles.progress} aria-label="Session progress">
        <li className={styles.topic} data-topic={progress.topic}>
          {TOPIC_LABELS[progress.topic]}
        </li>
        <li className={styles.item}>
          <span className={styles.segments} aria-hidden="true">
            {POSITIONS.map((position) => (
              <span
                key={position}
                className={styles.segment}
                data-state={
                  position < progress.position
                    ? "done"
                    : position === progress.position
                      ? "current"
                      : "todo"
                }
              />
            ))}
          </span>
          <span>
            Question {progress.position} of {SESSION_LENGTH}
          </span>
        </li>
        <li className={styles.item}>
          <span className={styles.bars} aria-hidden="true">
            {LEVELS.map((level) => (
              <span
                key={level}
                className={styles.bar}
                data-level={level}
                data-on={level <= progress.level}
              />
            ))}
          </span>
          <span>
            Level {progress.level}/{MAX_LEVEL}
          </span>
        </li>
      </ul>
    </div>
  );
}
