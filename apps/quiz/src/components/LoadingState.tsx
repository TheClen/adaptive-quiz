import styles from "./LoadingState.module.css";

/**
 * Three blinking dots, the design system's loading mark (plan 002 §7). Decorative:
 * a message always sits next to them. Under reduced motion they stay still and
 * visible (AC-3.3).
 */
export function LoadingDots() {
  return (
    <span className={styles.dots} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/**
 * The loading screen of a step that waits for the AI. It appears in the render
 * that follows the click (NFR-1) and is announced as a status (plan §13.3).
 */
export function LoadingState({ message }: { readonly message: string }) {
  return (
    <div className={styles.loading} role="status">
      <LoadingDots />
      <h1 className={styles.title} tabIndex={-1}>
        {message}
      </h1>
    </div>
  );
}
