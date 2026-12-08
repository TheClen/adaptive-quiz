import styles from "./Verdict.module.css";
import { VerdictIcon } from "./VerdictIcon.js";

/**
 * The title of a feedback screen (plan 002 §7): "Correct" or "Incorrect" as the
 * screen's focusable `h1`, in a pill edged in `success` or `danger` with the
 * verdict icon. The word carries the meaning; the colour and the icon only
 * reinforce it (AC-1.3). No shadow: that belongs to the score card alone.
 */
export function Verdict({ id, correct }: { readonly id: string; readonly correct: boolean }) {
  return (
    <h1 id={id} className={styles.verdict} data-correct={correct} tabIndex={-1}>
      <VerdictIcon correct={correct} className={styles.icon} />
      {correct ? "Correct" : "Incorrect"}
    </h1>
  );
}
