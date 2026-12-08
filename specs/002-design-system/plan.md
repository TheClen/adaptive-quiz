# Plan 002 — Visual design system

- Status: Approved (2026-12-08), §5 amended and approved (2026-12-08, font subsets), implemented (2026-12-08, checks V1 and V2 in T05), §7 amended and approved (2026-12-08, home without topic cards), §1, §2, §7, §9, §10, §11.2 and §12 amended and approved (2026-12-08, home topic cards, spec AC-1.5), §7.1 implemented (2026-12-08, check V1 in T06)
- Date: 2026-12-08
- Constitution: 1.0.0
- Spec: [spec.md](spec.md) (Approved 2026-12-08)
- Builds on: [plan 001](../001-adaptive-quiz-mvp/plan.md), §13 (front-end)
- ADRs: [0003](../../docs/adr/0003-monorepo-pnpm-turborepo.md)

This document describes **how** spec 002 is built. It contains no code beyond short illustrative shapes. Tasks are derived from it in `tasks.md`, once this plan is approved.

The decisions that belonged to the project owner are recorded in [section 12](#12-decisions-for-the-project-owner).

## 1. Overview

Spec 002 restyles the quiz app (`apps/quiz`) and adds a theme control. Nothing else in the repository changes: `packages/*`, the API and the session logic stay as they are.

- The design system's values become the app's design tokens, for two themes, in `apps/quiz/src/styles/tokens.css` ([section 4](#4-design-tokens)).
- The existing React components keep their markup, text and behaviour, except the home screen, which gains the topic cards of spec AC-1.5. Their CSS Modules are rewritten to follow the design reference. A few small presentational components are added where the design has an element the app draws inline today ([section 7](#7-components-and-screens)).
- The theme is an attribute on `<html>`, set before the first paint by a tiny same-origin script, and switched by a toggle button in a banner at the top of every screen ([section 6](#6-theme)).
- Fonts are served by the app itself ([section 5](#5-fonts)).

No new package and no runtime dependency except the two font packages of decision D1.

## 2. Constitution check

| Principle | How this plan complies |
| --- | --- |
| I. Spec before code | Spec 002 approved on 2026-12-08, and its AC-1.5 on the same day. This plan and the tasks, and their amendments, are approved before any code. |
| II. Secrets stay on the server | No server change. The bundle check (`scripts/check-bundle.ts`) still runs on every build. |
| III. Bounded cost | No change: no AI request is added or removed. |
| IV. Strict, shared contracts | The theme is a closed union (`"dark" \| "light"`). A stored value is accepted only if it is one of them ([section 6.2](#62-storage)). |
| V. Stateless, portable backend | No backend change. The theme lives in the browser only. |
| VI. Tested acceptance criteria | Every criterion maps to a test or a documented manual check ([section 11](#11-test-strategy)). |
| VII. Small, traceable changes | Six tasks, one pull request each ([section 10](#10-implementation-order)). |
| VIII. Accessible and resilient | The axe scans run in both themes; focus, contrast and reduced motion are covered ([section 8](#8-accessibility)). |
| IX. Simplicity first | No component library, no CSS framework, no theming library. The only additions are two font packages (D1). |

## 3. Design reference

The design system lives in a claude.ai artifact that only the project owner can open. To keep this repository readable on its own, its documents are copied into [`design-reference/`](design-reference/), at design system version `1796740518-a483` (2026-12-08):

| File | Content |
| --- | --- |
| [`README.md`](design-reference/README.md) | Principles, content rules, visual foundations, iconography |
| [`tokens.json`](design-reference/tokens.json) | Every token, with both theme values and its intended use |
| [`components/*.md`](design-reference/components/) | One page per component: role, inputs, rules |
| [`components.css`](design-reference/components.css) | The design system's own stylesheet for those components (`aq-` classes) |

Rules for using the reference:

- **It is a reference, never imported.** The app does not load `components.css` or the design system's JavaScript bundle. The CSS Modules reproduce what it draws. In particular, the `@import` of Google Fonts at the top of `components.css` must not reach the app (spec NFR-1).
- **The app's text wins.** Where the screen designs show text the app does not have (a "Start JavaScript" label, a list of concepts under each topic), the app keeps its own text (AC-1.2).
- **No key hints.** `Kbd`, the `kbd` option of `Button` and the `showKeys` option of `ChoiceList` are not used (AC-1.4).
- **Later changes** to the design system go through an amendment to this plan, which refreshes `design-reference/` at the new version.

## 4. Design tokens

`apps/quiz/src/styles/tokens.css` is rewritten from `tokens.json`. The app adopts the design system's names, so that the design and the code share one vocabulary. The old `--color-*` names are removed in the same task, with no aliases left behind.

### 4.1 Themes

```css
:root,
[data-theme="dark"] { color-scheme: dark; --bg: #0d0e11; /* … every dark value */ }
[data-theme="light"] { color-scheme: light; --bg: #f7f7f5; /* … every light value */ }
```

- The dark values sit on `:root` too, so the page is dark if the attribute is missing (AC-2.1).
- `color-scheme` makes the browser's own controls and scrollbars follow the theme.
- Tokens without a theme (spacing, radius, strokes, type) are declared once on `:root`.

### 4.2 Renamed tokens

| Today | Becomes |
| --- | --- |
| `--color-background` | `--bg` |
| `--color-surface` | `--surface` (new: `--surface-raised` for hover and nested blocks) |
| `--color-text`, `--color-text-muted` | `--ink`, `--ink-muted` |
| `--color-border` | `--line-strong` on the edges of controls, `--line` on decorative outlines and dividers |
| `--color-primary`, `--color-primary-hover`, `--color-on-primary` | `--accent`, `--accent-hover`, `--on-accent` |
| `--color-option-selected-background` | `--accent-soft` |
| `--color-focus` | `--focus-ring` |
| `--color-success`, `--color-success-background` | `--success`, `--success-soft` |
| `--color-error-border`, `--color-error-background` | `--danger`, `--danger-soft` |
| `--color-notice-border`, `--color-notice-background` | `--notice`, `--notice-soft` |
| `--color-code-background`, `--color-code-border` | `--code-bg`, `--line` (new: `--code-ink`) |
| `--color-code-*` (seven syntax colours) | `--code-*` |
| `--radius-small`, `--radius` | `--radius-sm`, `--radius-md` (new: `--radius-pill`) |
| `--space-1` to `--space-7`, `--content-width`, `--border-width`, `--focus-ring-width`, `--focus-ring-offset` | Unchanged names, same values |
| `--font-size-*`, `--line-height-*` | Replaced by the type styles of section 4.3 |

New tokens: `--topic-js`, `--topic-react`, `--selected-width` (2px), `--control-height` (44px), `--shadow-pop`.

### 4.3 Type styles

Each text style of `tokens.json` becomes one `font` shorthand, plus a letter-spacing token where the style has one:

```css
--type-title: 700 2rem/2.5rem var(--font-sans);
--type-title-tracking: -0.01em;
```

The styles are `display`, `title`, `heading`, `lead`, `body`, `label` and `small` in `sans`, and `eyebrow`, `hud`, `score` and `code` in `mono`. CSS Modules use `font: var(--type-…)` rather than separate size and weight properties.

### 4.4 Units

The design system is written in pixels. The tokens are written in `rem` (16px = 1rem) for type, spacing and widths, so that the page follows the visitor's font size setting (WCAG 1.4.4). Borders, focus ring and shadow offsets stay in pixels.

## 5. Fonts

The design system sets `sans` in Geist and `mono` in JetBrains Mono, with system fallbacks. Spec NFR-1 rules out loading them from Google Fonts.

Decision D1 chose the variable font packages `@fontsource-variable/geist` and `@fontsource-variable/jetbrains-mono`, pinned to exact versions (5.3.1 on 2026-12-08). Both fonts are under the SIL Open Font License 1.1.

- `main.tsx` imports each package's `index.css`. The packages have no Latin-only entry point: `index.css` declares one `@font-face` per subset, each with its `unicode-range`. Vite bundles every subset's `woff2` file into `dist/assets`, so they are served from the quiz's own origin, and the browser downloads only the subsets the page's text needs: the Latin files, for this English interface.
- The CSP needs no change: `default-src 'self'` covers fonts.
- `font-display: swap` (the packages' default) shows the fallback font while the files load. The fallback stacks of `tokens.json` stay in `--font-sans` and `--font-mono`.
- The cost is one Latin `woff2` file per font on the first visit, cached afterwards: 29.4 KB for Geist and 40.4 KB for JetBrains Mono at 5.3.1. The build holds every subset, 160 KB in all, but the other files are never downloaded.
- Only the normal style is imported. Italic code comments use the browser's synthetic oblique.

## 6. Theme

### 6.1 State

- The theme is the `data-theme` attribute on `<html>`: `"dark"` or `"light"`. `index.html` ships with `data-theme="dark"`.
- `src/app/theme.ts` holds the `Theme` type, the storage key and two functions: `readTheme()` reads the attribute, and `applyTheme(theme)` sets the attribute, then tries to store the choice.
- A `useTheme()` hook gives the current theme and a `toggleTheme()` function. Only `ThemeToggle` uses it: no other component reads the theme, because the CSS does all the work.
- Switching theme changes an attribute and nothing in the session reducer, so the session, the selected answer and the editor's content stay as they are (AC-2.3). CodeMirror is styled through CSS variables and needs no reconfiguration.

### 6.2 Storage

- Key `adaptive-quiz-theme` in `localStorage`, with value `"dark"` or `"light"`. It is a display preference, not saved history (spec assumption 2).
- Reads and writes are wrapped in `try`/`catch`. When storage is unavailable or throws, the theme still switches for the current visit (AC-2.7).
- Any stored value other than `"light"` means dark.

### 6.3 First paint (AC-2.5)

The theme must be known before the browser paints anything, but the app's module script runs too late for that.

- `apps/quiz/public/theme-init.js` is a classic script of a few lines. It reads the stored theme and sets the attribute on `<html>`.
- `index.html` loads it with `<script src="/theme-init.js"></script>` at the top of `<head>`, before any stylesheet. A classic script without `async` or `defer` blocks rendering, so the first paint already uses the right theme.
- The file is served from the quiz's origin, so the CSP's `script-src 'self'` allows it. No inline script, no hash.
- The script repeats the storage key from `theme.ts`. A unit test runs `theme-init.js` against a test DOM, which catches any drift between the two.

### 6.4 Theme control

- `src/components/ThemeToggle.tsx` is a native `<button type="button">` with the visible text "Light theme" and `aria-pressed` set to `true` when the light theme is on (AC-2.6). A small sun icon sits next to the text and is `aria-hidden`.
- Its name never changes. Its state is in `aria-pressed`, which screen readers announce as "pressed" or "not pressed".
- It uses the secondary button style (pill, `surface`, `line-strong` edge), at the `small` type size so that it stays quieter than the screen's primary action.
- It sits at the right end of a banner at the top of every screen. During a session, the banner is the session header. On the home screen, which has no session header, the banner holds only the toggle (AC-2.2).
- In the tab order it comes first, before the screen's content. Focus still moves to the screen's heading when a screen appears (plan 001 §13.3), so it does not get in the way.

`QuizApp` renders the banner as one `<header>` that holds the session progress when there is one, and the toggle in every case. `SessionHeader` stops rendering its own `<header>` element.

## 7. Components and screens

Each app component is restyled after the component of the same role in the design reference. The markup changes only where the design needs an extra wrapper or a decorative element. Decorative elements are `aria-hidden`.

| App component or screen | Reference | Notes |
| --- | --- | --- |
| `styles/button.module.css`, `SubmitButton` | `Button` | Pill, at least `control-height` tall, primary in `accent` with `on-accent` text, secondary on `surface`. No key hint. |
| `SessionHeader` | `SessionHeader`, `TopicBadge` | The topic becomes a badge with its topic colour. Ten progress segments and five level bars are added, `aria-hidden`. "Question n of 10" and "Level n/5" stay as text. |
| `ChoiceFieldset`, `SingleChoice`, `MultipleChoice` | `ChoiceList` | Native radios and checkboxes kept. Selected option on `accent-soft` with a `selected-width` `accent` edge. No key hints. |
| `CodeSnippet`, `styles/codeTokens.module.css` | `CodeSnippet` | `code-bg`, `code-ink` and the seven `code-*` colours on the `tok-*` classes. |
| `CodeEditor`, `CodeExercise` | `CodeEditor` | Frame with a `line-strong` edge, focus ring around the whole frame, caret in `accent`. |
| `TestResults` | `TestResults` | Pass and fail rows with icon and word; a failed row on `danger-soft`. |
| `CodeReviewPanel` | `CodeReviewPanel` | Panel on `surface`, one block per aspect. |
| `VerdictIcon` and the feedback screens' `h1` | `Verdict`, `VerdictIcon` | New `Verdict` component: the existing `h1` ("Correct" or "Incorrect") as a pill with the icon, edged in `success` or `danger`, no shadow (AC-1.3). |
| `LevelChangeNotice` | `LevelChange` | Pill with an arrow disc; the text stays "Level up: 4/5". |
| Answer list of `Feedback` | `AnswerReview` | Correct option on `success-soft`, the visitor's wrong choice edged in `danger`, each with its word. |
| `LevelChart` | `LevelChart` | Line in `accent`. The text alternative and the hidden table stay. |
| Top of `Summary` | `ScoreCard` | New `ScoreCard` component: the existing sentence stays the `h1`; the big numeral is `aria-hidden`; framed in `ink` with `shadow-pop`, the only use of that shadow (AC-1.3). |
| Concept lists of `Summary` | `ConceptList` | Two cards, mastered and to review, with their existing empty-state sentences. |
| `LoadingState` | `LoadingState` | Three blinking dots replace the spinner, static under reduced motion. The message stays. |
| AI notice of `Home`, `ErrorState` | `Notice` | New `Notice` component with the `notice` and `danger` tones. |
| `Home` | Screen design "Main", `TopicBadge` | Decorative segment pattern, eyebrow, title in `display`, lead, notice, then one card per topic, as described in [section 7.1](#71-home-topic-cards) (AC-1.5). |
| `Question`, `Feedback`, `CodeFeedback`, `Summary`, `ErrorState` | Screen designs of the same name | Layout, spacing and order of the designs, with the app's own text. |

### 7.1 Home topic cards

Amended on 2026-12-08 for spec AC-1.5. An earlier amendment of the same day had removed the cards, because they held only a button; with their content, they come back.

- **Eyebrow.** Above the title, in the `eyebrow` style: "10 questions · levels 1 to 5", built from `SESSION_LENGTH`, `MIN_LEVEL` and `MAX_LEVEL`, so it follows them.
- **Cards.** Under "Choose a topic to start" (`h2`), a list with one card per topic on `surface`, as in the "Main" design. Each card holds:
  - an `h3` holding the topic's name in a new `TopicBadge` component, a pill in the topic colour. `SessionHeader` uses the same component, so both badges share one style;
  - one sentence in `small`, `ink-muted`, for example "Closures, this binding, promises, the event loop and 13 more concepts.";
  - the primary button "Start JavaScript" or "Start React". Its topic colour dot goes away: the badge now carries the colour.
- **Sentence.** `apps/quiz/src/app/topics.ts` gains, per topic, four highlighted concepts: each one is a concept id typed against the catalogue of `core` and the words the sentence uses for it, which may differ from the catalogue label ("the event loop" for "Event loop"). The sentence joins the four, then adds "and N more concepts", where N is the number of the topic's concepts in the catalogue minus four. A concept removed from the catalogue fails the type check, and a change in the count updates the sentence.
- **Names.** The buttons are named "Start JavaScript" and "Start React" (AC-1.5). The unit and end-to-end tests that find them by "JavaScript" or "React" move to the new names; no other assertion changes.

## 8. Accessibility

- **Contrast.** Every text and control colour pair of `tokens.json` reaches 4.5:1 for text and 3:1 for control edges and the focus ring, in both themes. The axe scans of the end-to-end suite render the page, so they check contrast. They run on every screen in both themes (AC-3.1).
- **Focus.** One global `:focus-visible` rule draws the `focus-ring` outline at `focus-ring-width` and `focus-ring-offset`. Options and the editor carry it on the whole row or frame (AC-3.2).
- **Reduced motion.** A global `@media (prefers-reduced-motion: reduce)` rule removes transitions and animations. The loading dots stay visible and static (AC-3.3).
- **Meaning.** Status colours always sit next to their word and icon, as in plan 001 §13.3 (AC-1.3).
- **Unchanged.** Focus moves to the heading of each new screen, live regions, `aria-disabled` Submit and the keyboard path all stay as plan 001 describes them.

## 9. Files

| Path | Change |
| --- | --- |
| `specs/002-design-system/design-reference/` | Added with this plan (section 3) |
| `apps/quiz/index.html` | `data-theme="dark"` on `<html>`, `theme-init.js` at the top of `<head>` |
| `apps/quiz/public/theme-init.js` | New |
| `apps/quiz/src/main.tsx` | Imports the two fonts |
| `apps/quiz/src/styles/tokens.css`, `global.css`, `button.module.css`, `codeTokens.module.css` | Rewritten |
| `apps/quiz/src/app/theme.ts`, `src/components/ThemeToggle.tsx` | New |
| `apps/quiz/src/app/QuizApp.tsx` | Renders the top banner with the toggle |
| `apps/quiz/src/components/Verdict.tsx`, `Notice.tsx`, `ScoreCard.tsx` | New, each with its CSS Module and test |
| `apps/quiz/src/components/TopicBadge.tsx` | New, with its CSS Module and test; used by `Home` and `SessionHeader` (section 7.1) |
| `apps/quiz/src/app/topics.ts` | Highlighted concepts and the sentence of each topic card (section 7.1) |
| `apps/quiz/src/components/*.module.css`, `src/screens/*.module.css` | Rewritten |
| `apps/quiz/e2e/` | Axe scans in both themes, theme tests, same-origin check |
| `apps/quiz/package.json`, `pnpm-lock.yaml` | The two font packages (D1) |

## 10. Implementation order

1. **Tokens and fonts.** New `tokens.css` and `global.css`, every CSS Module moved to the new names, fonts installed. The app turns dark; components keep their current shapes.
2. **Theme switching.** `theme-init.js`, `theme.ts`, `ThemeToggle`, the top banner, and the axe scans in both themes. From here on, every later task is checked in both themes.
3. **Shared components.** Button, session header, choices, code snippet and editor, test results, loading state, notice.
4. **Feedback and summary.** Verdict, level change, answer review, code review panel, score card, level chart, concept lists.
5. **Home, error and release.** Home and error screens, the manual checks of section 11.3, then status updates in the spec, plan and tasks.
6. **Home topic cards.** Eyebrow, `TopicBadge`, the topic cards and their sentences, the "Start" buttons, then manual check V1 again on the home screen (section 7.1).

Tasks 3 and 4 both depend on task 2. Task 4 also depends on task 3 for the button styles. Task 1 is the only one that changes `package.json` and the lockfile.

## 11. Test strategy

### 11.1 Levels

- **Unit (Vitest):** `theme.ts` and `theme-init.js` against a test DOM, with working, empty, invalid and throwing storage.
- **Component (Vitest, Testing Library, vitest-axe):** `ThemeToggle`, `Verdict`, `Notice`, `ScoreCard`. Existing component tests stay unchanged apart from class names; a change to their text or roles would break AC-1.2.
- **End to end (Playwright):** theme behaviour across reloads, the first paint, and axe scans of every screen in both themes.

### 11.2 Traceability

| Criterion | Test |
| --- | --- |
| AC-1.1 | Manual check V1 |
| AC-1.2 | The existing unit, component and end-to-end suites pass with their assertions on text, roles and names unchanged, except the topic button names of AC-1.5 |
| AC-1.3 | Component tests: `Verdict` shows the word and a hidden icon; `ScoreCard` keeps the sentence as the `h1` and hides the numeral. Manual check V1 |
| AC-1.4 | End to end: no `kbd` element on any screen |
| AC-1.5 | Unit test of `topics.ts`: four distinct highlighted concepts per topic, and the count in the sentence equals the topic's concepts minus four. Component test of `Home`: the eyebrow, one card per topic with its `h3` and sentence, and the buttons "Start JavaScript" and "Start React" that start a session. Manual check V1 on the home screen |
| AC-2.1 | End to end: a fresh browser context opens in the dark theme |
| AC-2.2 | End to end: the toggle is present on the home, question, feedback, loading, error and summary screens |
| AC-2.3 | End to end: with an answer selected, and with code typed in the editor, switching theme keeps both |
| AC-2.4 | End to end: switch to light, reload, the page is light |
| AC-2.5 | Unit test of `theme-init.js`. End to end: with light stored and the app's module script blocked, the page is already light |
| AC-2.6 | Component test: a button named "Light theme" whose `aria-pressed` follows the theme. End to end: reached with Tab, switched with Space and Enter |
| AC-2.7 | Unit test: with storage that throws, `applyTheme` still sets the attribute |
| AC-3.1 | End to end: axe scans with no violation on every screen, in both themes |
| AC-3.2 | Manual check V2 |
| AC-3.3 | End to end with `reducedMotion: "reduce"`: no running animation or transition on the loading screen |
| NFR-1 | End to end: during a full session, every request goes to the quiz's own origin |
| NFR-2 | Unchanged: the plan 001 tests of the loading indicator still pass |
| NFR-3 | Manual check V1 at 1024 px and 1440 px |

### 11.3 Documented manual checks

Run by the project owner on the preview deployment of the last task. The results are recorded in `specs/002-design-system/checks.md`.

| Id | Check | Pass when |
| --- | --- | --- |
| V1 | Visual review of every screen against the screen designs, in both themes, at 1024 px and 1440 px | Colours, type, spacing and components match the design reference; nothing overlaps or is cut off |
| V2 | Keyboard pass in both themes, from the home screen to the summary, the code editor included | The focus indicator is visible on every element that receives focus |

## 12. Decisions for the project owner

Decided by the project owner on 2026-12-08, while writing the spec:

| Decision | Chosen | Rejected alternative |
| --- | --- | --- |
| Where to write the change | A new spec 002 | An amendment to spec 001, which is closed |
| Theme | Dark by default, a toggle to switch to light, remembered in the browser | Follow the system preference; dark only |
| Key hints | Left out, with no shortcuts | Add the shortcuts the hints show (1, 2, Enter, Cmd+Enter) |

Decided by the project owner on 2026-12-08, when approving this plan:

| Id | Question | Chosen | Rejected alternative |
| --- | --- | --- | --- |
| D1 | Fonts | Geist and JetBrains Mono, self-hosted through the two `@fontsource-variable` packages (section 5) | System fonts only: no dependency, but the look moves away from the design |

Decided by the project owner on 2026-12-08, when amending spec 002 (AC-1.5):

| Question | Chosen | Rejected alternative |
| --- | --- | --- |
| Topic buttons of the home screen | "Start JavaScript" and "Start React", as in the design | Keep "JavaScript" and "React": no test changes, but each card shows the topic's name twice |
| Topic cards of the home screen | Kept, with the badge, the sentence and the button of the design | No cards, as amended earlier the same day |

Choices made in this plan without a dedicated question, open to challenge during review: the design system's token names replace the current ones, type and spacing in `rem`, a first-paint script in `public/`, the toggle labelled "Light theme" with `aria-pressed`, and the toggle placed first in the tab order.

## 13. Follow-ups outside this plan

- Add the theme toggle to the design system artifact and to the screen designs, so that the reference shows it.
- Keyboard shortcuts with their key hints, if they are wanted later: a separate spec.
