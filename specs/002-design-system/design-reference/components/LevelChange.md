# LevelChange

Tells the visitor that their answer moved the level (AC-4.4): "Level up: 4/5" or "Level down: 2/5", in a polite live region.

**Consumer provides:** `change` (`"up"` | `"down"` | `"none"`), `level` (after the answer), optional `maxLevel`.

- Render it even with `"none"`: the empty live region keeps the screen's structure stable.
- Up is the accent disc, down is neutral: going down is information, not a failure.
