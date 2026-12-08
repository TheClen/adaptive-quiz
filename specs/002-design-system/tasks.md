# Tasks 002 — Visual design system

- Status: Approved (2026-12-08), T01 amended and approved (2026-12-08, font subsets), implemented (2026-12-08, checks V1 and V2 in T05), T06 added and approved (2026-12-08, home topic cards), T06 implemented (2026-12-08, check V1)
- Date: 2026-12-08
- Constitution: 1.0.0
- Spec: [spec.md](spec.md) (Approved 2026-12-08, AC-1.5 added and approved 2026-12-08)
- Plan: [plan.md](plan.md) (Approved 2026-12-08, §7.1 added and approved 2026-12-08)

This document splits the approved plan into small tasks. Each task is independently verifiable and ships as one pull request.

## Conventions

- The conventions of [tasks 001](../001-adaptive-quiz-mvp/tasks.md#conventions) apply. Branch names use this spec's number: `002/T<nn>-<short-name>`, for example `002/T02-theme`. Commit subjects end with `(002/T<nn>)`.
- **Done** means: every item under "Done when" is true, `pnpm turbo lint typecheck test build` passes, the end-to-end suite passes, and CI is green.
- **The design reference** is [`design-reference/`](design-reference/) (plan §3). Each task reproduces it in the app's CSS Modules and never imports its files.
- **The app's text does not change** (AC-1.2). A pull request that changes the text, role or accessible name in an existing test assertion must say why in its description. The only acceptable reasons are the theme control and, in T06, the topic button names of AC-1.5.
- **Every screen is checked in both themes** from T02 on.

## Overview

| Task | Outcome | Depends on |
| --- | --- | --- |
| T01 | Design tokens, both themes, fonts; the app turns dark | none |
| T02 | Theme control, first paint, axe scans in both themes | T01 |
| T03 | Shared components restyled | T02 |
| T04 | Feedback and summary restyled | T03 |
| T05 | Home and error screens, manual checks, release | T04 |
| T06 | Home topic cards (AC-1.5) | T05 |

```mermaid
flowchart LR
  T01 --> T02 --> T03 --> T04 --> T05 --> T06
```

The tasks run one after the other. T03 and T04 touch different files but share the button and notice styles of T03, and T05 needs every screen finished for its manual checks. T06 was added after T05, by the amendment for AC-1.5.

---

### T01 — Design tokens and fonts

- **Depends on:** none
- **Plan:** §4, §5, §9
- **Covers:** first part of AC-1.1, AC-2.1 (dark by default), NFR-1 (fonts)
- **Deliverables:**
  - `apps/quiz/src/styles/tokens.css` rewritten from `design-reference/tokens.json`: dark values on `:root` and `[data-theme="dark"]`, light values on `[data-theme="light"]`, `color-scheme` in each, and the shared tokens of plan §4.2 to §4.4 in `rem`;
  - every CSS Module moved to the new token names, with no `--color-*`, `--font-size-*` or `--line-height-*` name left;
  - `global.css` on the new tokens: `font: var(--type-body)`, the `:focus-visible` rule on `--focus-ring`, and the reduced-motion rule of plan §8;
  - `@fontsource-variable/geist` and `@fontsource-variable/jetbrains-mono` added at exact versions, their `index.css` imported in `main.tsx`, so that the browser downloads only the Latin subset (plan §5);
  - `data-theme="dark"` on `<html>` in `index.html`.
- **Done when:**
  - the app renders in the dark theme with the design system's colours and fonts; components keep their current shapes until T03 and T04;
  - `grep` finds no old token name in `apps/quiz/src`;
  - the built `dist/` holds the font files, and no file in it refers to `fonts.googleapis.com` or `fonts.gstatic.com`;
  - every existing test passes, the e2e axe scans included;
  - the pull request gives the size of the font files.

### T02 — Theme switching

- **Depends on:** T01
- **Plan:** §6, §8, §11
- **Covers:** AC-2.1 to AC-2.7, AC-3.1 (scans in both themes), AC-3.3, NFR-1 (end-to-end check)
- **Deliverables:**
  - `apps/quiz/public/theme-init.js`, loaded at the top of `<head>` in `index.html` (plan §6.3);
  - `src/app/theme.ts` with `Theme`, the storage key, `readTheme`, `applyTheme` and `useTheme` (plan §6.1, §6.2);
  - `src/components/ThemeToggle.tsx` and its CSS Module: a button "Light theme" with `aria-pressed` and a hidden sun icon (plan §6.4);
  - `QuizApp` renders one `<header>` banner with the session progress when there is one and the toggle in every case; `SessionHeader` no longer renders its own `<header>`;
  - end-to-end support: a way to open any screen in a given theme, used by the axe scans, which now run on every screen in both themes.
- **Done when:**
  - unit tests cover `theme.ts` and `theme-init.js` with stored `"light"`, stored `"dark"`, no value, an invalid value, and storage that throws (AC-2.4, AC-2.5, AC-2.7);
  - a component test shows the toggle's name and `aria-pressed` following the theme (AC-2.6);
  - end-to-end tests show that:
    - a fresh context opens dark (AC-2.1);
    - the toggle is on the home, loading, question, feedback, error and summary screens (AC-2.2);
    - an answer selected, and code typed in the editor, survive a switch (AC-2.3);
    - a reload keeps the light theme (AC-2.4);
    - with light stored and the app's module script blocked, the page is already light (AC-2.5);
    - the toggle is reached with Tab and switched with Space and Enter (AC-2.6);
    - with `reducedMotion: "reduce"`, nothing animates on the loading screen (AC-3.3);
    - every request of a full mocked session goes to the quiz's own origin (NFR-1);
    - the axe scans pass on every screen in both themes (AC-3.1).

### T03 — Shared components

- **Depends on:** T02
- **Plan:** §7 (rows from `button.module.css` to `LoadingState`, and `Notice`), §8
- **Covers:** AC-1.1 for these components, AC-1.4, AC-3.2
- **Deliverables:**
  - `button.module.css` and `SubmitButton`: primary and secondary pills, at least `control-height` tall, no key hint;
  - `SessionHeader`: topic badge, ten progress segments and five level bars, all decorative and `aria-hidden`, with the counters still written as text;
  - `ChoiceFieldset`, `SingleChoice`, `MultipleChoice`: option rows of `ChoiceList`, native inputs kept, selected state on `accent-soft` with a `selected-width` edge;
  - `CodeSnippet`, `codeTokens.module.css`, `CodeEditor`, `CodeExercise`: code colours of the design, editor frame with the focus ring around the whole frame and an `accent` caret;
  - `TestResults`: pass and fail rows with icon and word;
  - `LoadingState`: three dots instead of the spinner, static under reduced motion;
  - new `src/components/Notice.tsx` with the `notice` and `danger` tones and a hidden warning icon, used by the home screen's AI notice.
- **Done when:**
  - a component test covers `Notice`: its text is read and its icon is hidden;
  - an end-to-end test finds no `kbd` element on any screen (AC-1.4);
  - existing tests pass with their text and role assertions unchanged;
  - the axe scans pass in both themes;
  - the pull request shows screenshots of the question and code question screens in both themes next to the matching screen designs.

### T04 — Feedback and summary

- **Depends on:** T03
- **Plan:** §7 (rows from `VerdictIcon` to the concept lists), §8
- **Covers:** AC-1.1 for these screens, AC-1.3
- **Deliverables:**
  - new `src/components/Verdict.tsx`: the feedback screens' `h1` as a pill with the verdict icon, edged in `success` or `danger`, with no shadow;
  - `LevelChangeNotice` in the `LevelChange` style;
  - the answer list of `Feedback` in the `AnswerReview` style;
  - `CodeReviewPanel` restyled;
  - new `src/components/ScoreCard.tsx` at the top of `Summary`: the existing sentence as the `h1`, the big numeral `aria-hidden`, framed in `ink` with `shadow-pop`;
  - `LevelChart` with its line in `accent`, its text alternative and hidden table kept;
  - the concept lists of `Summary` in the `ConceptList` style.
- **Done when:**
  - component tests show that `Verdict` keeps its word as the `h1`, with a hidden icon, and that `ScoreCard` keeps its sentence as the focusable `h1` with the numeral hidden (AC-1.3);
  - no CSS Module but the score card's uses `--shadow-pop`;
  - existing tests pass with their text and role assertions unchanged;
  - the axe scans pass in both themes;
  - the pull request shows screenshots of the feedback, code feedback and summary screens in both themes next to the matching screen designs.

### T05 — Home, error and release

- **Depends on:** T04
- **Plan:** §7 (`Home`, `ErrorState`), §11.3
- **Covers:** AC-1.1 for the remaining screens, AC-3.2, NFR-3; 👤 manual checks V1 and V2
- **Deliverables:**
  - `Home` after the "Main" screen design: `display` title, lead, the AI notice, one card per topic with its colour mark, a decorative segment pattern; the topic buttons keep their names;
  - `ErrorState` with the `danger` tone of `Notice` and its Retry button;
  - `specs/002-design-system/checks.md`, with the procedure and the results of V1 and V2;
  - the README mentions spec 002 next to spec 001;
  - after the checks pass, the status of the spec, plan and tasks set to implemented.
- **Done when:**
  - existing tests pass with their text and role assertions unchanged, and the axe scans pass in both themes;
  - 👤 the project owner runs V1 and V2 on the preview deployment, and both pass (AC-1.1, AC-3.2, NFR-3);
  - the results are recorded in `checks.md`.

### T06 — Home topic cards

- **Depends on:** T05
- **Plan:** §7.1, §11.2
- **Covers:** AC-1.5, AC-1.1 for the home screen; 👤 manual check V1 on the home screen
- **Deliverables:**
  - new `src/components/TopicBadge.tsx`, with its CSS Module and test: the topic's name in a pill of its topic colour; `SessionHeader` moves to it, with its text unchanged;
  - `src/app/topics.ts`: four highlighted concepts per topic, each a concept id typed against the catalogue of `core` with the words the sentence uses, and a function that builds the sentence with "and N more concepts" from the catalogue;
  - `Home`:
    - the eyebrow "10 questions · levels 1 to 5", built from `SESSION_LENGTH`, `MIN_LEVEL` and `MAX_LEVEL`;
    - one card per topic on `surface`, with an `h3` holding the `TopicBadge`, the sentence in `small` and `ink-muted`, and the primary button "Start JavaScript" or "Start React";
    - the topic colour dot of the buttons removed;
  - the unit and end-to-end tests that find the topic buttons by "JavaScript" or "React" moved to "Start JavaScript" and "Start React";
  - `checks.md`: a new V1 row for the home screen;
  - after V1 passes, the status lines of the spec, plan and tasks record that AC-1.5 is implemented.
- **Done when:**
  - a unit test of `topics.ts` shows four distinct highlighted concepts per topic, and a count equal to the topic's concepts in the catalogue minus four;
  - a component test of `Home` shows the eyebrow, one card per topic with its `h3` and sentence, and the two "Start" buttons, each starting a session on its topic;
  - no other text, role or name assertion changes, and the axe scans pass in both themes;
  - 👤 the project owner runs V1 on the home screen, in both themes at 1024 px and 1440 px, and it passes; the result is recorded in `checks.md`.

---

## Traceability

| Criterion | Tasks |
| --- | --- |
| AC-1.1 | T01, T03, T04, T05 (V1), T06 (V1, home) |
| AC-1.2 | T01 to T06 (existing tests unchanged, except the button names of AC-1.5 in T06) |
| AC-1.3 | T04, T05 (V1) |
| AC-1.4 | T03 |
| AC-1.5 | T06 |
| AC-2.1 | T01, T02 |
| AC-2.2 | T02 |
| AC-2.3 | T02 |
| AC-2.4 | T02 |
| AC-2.5 | T02 |
| AC-2.6 | T02 |
| AC-2.7 | T02 |
| AC-3.1 | T02, then every later task |
| AC-3.2 | T03, T05 (V2) |
| AC-3.3 | T01, T02 |
| NFR-1 | T01, T02 |
| NFR-2 | T01 to T05 (plan 001 tests unchanged) |
| NFR-3 | T05 (V1) |
