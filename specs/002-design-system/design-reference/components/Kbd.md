# Kbd

A keyboard key, set in `mono`, used to teach the shortcuts of the quiz.

**Consumer provides:** `children` (the key: a digit, "↵", "Esc").

- Show the digits 1 to 6 on answer options and "↵" on the primary button of a screen. The app must handle those keys before showing them.
- Hints are decorative help: the action must also work by click and Tab. Mark a hint `aria-hidden` when it repeats a visible label.
