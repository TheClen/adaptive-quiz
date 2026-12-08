# Checks 002 — Visual design system

- Date: 2026-12-08
- Plan: [plan.md](plan.md), [section 11.3](plan.md#113-documented-manual-checks)
- Tasks: [tasks.md](tasks.md) (V1 and V2 in T05, V1 on the home screen again in T06)

This document records the manual checks of plan §11.3. The project owner runs them on the preview deployment of T05, before the spec is marked implemented. Each check gets its date, who ran it, and its result. A check that fails is fixed and run again; both runs stay in the record.

## Summary

| Id | Check | Task | Status |
| --- | --- | --- | --- |
| V1 | Visual review against the screen designs | T05 | Passed (2026-12-08) |
| V2 | Keyboard pass with a visible focus indicator | T05 | Passed (2026-12-08) |
| V1 | Visual review of the home screen with its topic cards (AC-1.5) | T06 | Passed (2026-12-08) |

## V1 — Visual review against the screen designs

Covers AC-1.1, AC-1.3 and NFR-3, and AC-1.5 for the home screen in T06.

### How to run

1. 👤 Open the preview deployment of the T05 pull request, and the screens canvas "Adaptive Quiz — écrans" next to it. The canvas has one artboard per screen: Main, Question, CodeQuestion, Loading, Feedback, CodeFeedback, Summary and Error.
2. Set the browser window to 1440 px wide, then to 1024 px wide. In each width, go through a session in the dark theme, then switch to the light theme with the "Light theme" button and go through a second session.
3. On each screen, compare the app with its artboard in the same theme. The error screen appears when the API fails, for example with the network turned off in the browser's developer tools before choosing a topic.

The app keeps its own text where an artboard shows text it does not have, such as key hints (plan §3, AC-1.2, AC-1.4). Those differences are not failures. Since T06, the home screen shows the eyebrow, the topic cards and the "Start" buttons of the "Main" artboard (AC-1.5); only its keyboard hint line stays out.

In T06, V1 runs again on the home screen only, in both themes and at both widths. It also checks that each card's sentence names four concepts of its topic and the right count of the others.

### Checklist for each screen

1. **Colours.** Backgrounds, surfaces, text, the accent and the status colours match the artboard in the theme in use. No white card in the dark theme.
2. **Type.** Sans for prose, mono for code, counters, the level change, the score and eyebrows. Sizes and weights match.
3. **Spacing and layout.** The column, the gaps between sections and the order of elements match.
4. **Components.** Pills for buttons, tags, the topic badge, the verdict and the level change; cards for options, panels and notices.
5. **The ludic peaks.** The verdict is a pill with no shadow; the score card is the only element with the offset shadow (AC-1.3).
6. **Nothing overlaps or is cut off**, at both widths.

### Pass condition

Every screen passes every point of the checklist in both themes and at both widths. A difference is either fixed, or recorded below with the owner's decision to keep it.

### Results

| Date | Run by | Deployment | Themes | Widths | Result |
| --- | --- | --- | --- | --- | --- |
| 2026-12-08 | Project owner | Preview of pull request #44, commit a4c1973 | Dark and light | 1440 px and 1024 px | Passed |
| 2026-12-08 | Project owner | Preview of pull request #47, commit 97a8130, home screen only (T06) | Dark and light | 1440 px and 1024 px | Passed |

## V2 — Keyboard pass with a visible focus indicator

Covers AC-3.2.

### How to run

1. 👤 On the same preview deployment, at 1440 px, complete one session in each theme with the keyboard only: Tab and Shift+Tab to move, Space or the arrow keys for options, Enter for buttons, Escape then Tab to leave the code editor.
2. Include at least one code exercise: type in the editor, run the tests and submit.
3. At every Tab press, look for the focus indicator.

### Pass condition

The focus indicator is visible on every element that receives focus, in both themes: the theme button, the topic buttons, the options, the code editor's frame, "Run tests", "Submit", "Next question", "Retry" and the summary's buttons.

### Results

| Date | Run by | Deployment | Theme | Result |
| --- | --- | --- | --- | --- |
| 2026-12-08 | Project owner | Preview of pull request #44, commit a4c1973 | Dark and light | Passed |
