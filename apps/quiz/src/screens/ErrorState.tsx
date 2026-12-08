import type { RequestFailure } from "../api/client.js";
import { errorContent } from "../app/errorMessages.js";
import { Notice } from "../components/Notice.js";
import buttons from "../styles/button.module.css";
import styles from "./ErrorState.module.css";
import screen from "./Screen.module.css";

/**
 * The error screen: the catalogue message for the failure, never upstream text
 * (AC-8.4) in a `danger` notice, with Retry when retrying can help (AC-8.1) and
 * a way home otherwise.
 */
export function ErrorState({
  failure,
  onRetry,
  onHome,
}: {
  readonly failure: RequestFailure;
  readonly onRetry: () => void;
  readonly onHome: () => void;
}) {
  const content = errorContent(failure);
  return (
    <section className={[screen.screen, styles.screen].join(" ")} aria-labelledby="error-title">
      <h1 id="error-title" className={styles.title} tabIndex={-1}>
        {content.title}
      </h1>
      <Notice tone="danger" role="alert" className={styles.message}>
        {content.message}
      </Notice>
      <button
        type="button"
        className={buttons.primary}
        onClick={content.action === "retry" ? onRetry : onHome}
      >
        {content.actionLabel}
      </button>
    </section>
  );
}
