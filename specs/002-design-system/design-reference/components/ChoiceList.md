# ChoiceList

A question with its answer options: radio buttons for single choice, checkboxes and "Select all that apply" for multiple choice (AC-2.1, AC-2.2).

**Consumer provides:** `legend` (the question), `options` (strings or nodes; inline code in `<code>`), `type` (`"single"` | `"multiple"`), optional `defaultSelected` (indexes), `showKeys` (default true).

- The whole row is the label and the click target, at least `control-height` tall.
- The native control shows the state; the selected row adds `accent-soft` and a 2px `accent` edge. The row shows the focus ring, not the small control.
- Options are plain sentences or short code. No letters (A, B, C): the key hint carries the number.
