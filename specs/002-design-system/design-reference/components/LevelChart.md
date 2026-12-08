# LevelChart

The level after each question as a line (AC-7.1): makes the adaptation visible.

**Consumer provides:** `history` (levels, one per question), optional `maxLevel`.

- One `accent` line, hollow points, the last point filled and labelled. Grid in `line`, axes in `ink-muted` `mono`.
- The SVG has an `aria-label` listing every level, so nothing depends on seeing the line.
