# VerdictIcon

A filled disc with a check or a cross, drawn in `currentColor`, sized `1em` by default.

**Consumer provides:** `correct` (boolean), optional `size`, `className`. The parent sets `color` (`success` or `danger`).

- Decorative: always next to its word ("Correct", "Passed", "Your answer"), so it is `aria-hidden`.
- The mark is cut out in `surface`, so it reads in both themes.
