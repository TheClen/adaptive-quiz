# SessionHeader

The banner on every screen of a session (AC-1.3): app name, topic badge, "Question n of 10" with ten progress segments, and "Level n/5" with five rising bars.

**Consumer provides:** `topic`, `position` (1–10), `level` (1–5); optional `appName`, `total` (default 10), `maxLevel` (default 5).

- The counters are written in words; segments and bars are `aria-hidden` decoration.
- Done segments are `ink-muted`, the current one `accent`, the rest empty with a `line-strong` edge.
- Full width, at the top of the page, on `surface` with a `line` bottom border.
