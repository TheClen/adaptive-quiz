import type { ReactNode } from "react";

import styles from "./Notice.module.css";

/**
 * A boxed message with a warning sign (plan 002 §7): `notice` for a caution that is
 * not an error, such as the AI notice, and `danger` for errors. The words carry the
 * meaning; the icon is decorative. `role="alert"` makes it a live region that
 * announces its words, as the error screen needs.
 */
export function Notice({
  tone,
  role,
  className,
  children,
}: {
  readonly tone: "notice" | "danger";
  readonly role?: "alert" | undefined;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <div
      className={className === undefined ? styles.notice : [styles.notice, className].join(" ")}
      data-tone={tone}
      role={role}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 20 20"
        width="18"
        height="18"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M10 2.5l8 14H2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M10 8v3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="10" cy="14" r="1" fill="currentColor" />
      </svg>
      <p className={styles.text}>{children}</p>
    </div>
  );
}
