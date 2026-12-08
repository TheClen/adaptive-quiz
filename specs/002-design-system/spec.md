# Spec 002 — Visual design system

- Status: Approved (2026-12-08), implemented (2026-12-08, checks V1 and V2 in T05), AC-1.2 amended and AC-1.5 added, approved (2026-12-08, home topic cards), AC-1.5 implemented (2026-12-08, check V1 in T06)
- Date: 2026-12-08
- Constitution: 1.0.0
- Builds on: [spec 001](../001-adaptive-quiz-mvp/spec.md) (implemented 2026-12-01)

This document describes **what** changes in the quiz's appearance and **why**. It contains no technical choices: those belong in `plan.md`, written once this spec is approved.

## 1. Summary

The quiz built in spec 001 works, but its look is plain and generic. The project owner approved a design system on 2026-12-08, named "Adaptive Quiz", along with screen designs for every screen of the quiz. This spec applies that design to the quiz. The quiz becomes dark by default: quiet surfaces, one accent colour for what moves the quiz forward, monospaced type for code and counters, and a few visible moments when the quiz reacts to an answer. A visitor who prefers a light page can switch to a light theme, and the quiz remembers that choice.

The quiz behaves as before. Only its appearance changes, plus the theme switch and a richer home screen: each topic gets a card that says what it covers.

## 2. Goals

- Make the quiz look like a polished developer tool with a game feel, so that an evaluator takes it seriously at first glance.
- Make the moments when the quiz reacts stand out: the verdict, the level change and the final score.
- Keep everything spec 001 guarantees: the same flow, the same text, and WCAG 2.2 AA accessibility, now in two themes.

## 3. Design reference

The visual reference is made of two documents, both approved by the project owner on 2026-12-08:

- the **"Adaptive Quiz" design system**: colours for two themes, type, spacing, shapes, focus states, and one component per element of the quiz;
- the **screen designs**: the home, question, code question, loading, feedback, code feedback, summary and error screens, built from those components.

Both are claude.ai artifacts that only the project owner can open. The plan therefore records every value the code needs, so that this repository stays readable on its own. The sample questions, answers and scores shown in the screen designs are examples, not requirements.

## 4. User stories and acceptance criteria

Acceptance criteria are numbered so that each one can be linked to a test (constitution, principle VI).

### US-1 — The quiz looks like the approved design (P1)

*As a visitor, I want a clear and attractive interface, so that the quiz is pleasant to use and easy to read.*

- **AC-1.1** Given any screen of the quiz, then its colours, type, spacing, shapes and components follow the design reference (section 3), in the theme in use.
- **AC-1.2** Given any screen of the quiz, then its behaviour, its text and the names that assistive technologies read are the same as in spec 001. The only additions and changes are the ones this spec describes.
- **AC-1.3** Given a feedback screen, then the verdict and the level change are shown in their highlighted form from the design reference. Given the summary, then the score is shown on the highlighted score card. Words and icons still carry the meaning, never colour alone.
- **AC-1.4** Given the interface, then it shows no keyboard shortcut hints. The quiz has no shortcuts beyond standard keyboard navigation.
- **AC-1.5** Given the home screen, then, as in the screen design, it shows in addition to the content of spec 001:
  - a line above the title: "10 questions · levels 1 to 5";
  - one card per topic, titled with the topic's name in its badge, with one sentence that names four concepts of the topic and how many more it covers, for example "Closures, this binding, promises, the event loop and 13 more concepts.";
  - in each card, a button named "Start JavaScript" or "Start React". It replaces the button named "JavaScript" or "React" of spec 001, and starts a session on that topic as before.

  The numbers in the line, and the concepts and the count in each sentence, match what the quiz actually covers.

### US-2 — Choose a light or dark theme (P1)

*As a visitor, I want to switch between a dark and a light theme, so that I can read the quiz comfortably.*

- **AC-2.1** Given a first visit, then the quiz is shown in the dark theme, whatever the operating system's colour preference.
- **AC-2.2** Given any screen, home and summary included, then a theme control is visible and switches between the dark and light themes.
- **AC-2.3** Given a session in progress, when the visitor switches theme, then the session continues where it was: same question, same answer selected, same code in the editor.
- **AC-2.4** Given a visitor who chose a theme, when they come back later in the same browser, then the quiz opens in that theme.
- **AC-2.5** Given a returning visitor who chose the light theme, when the page loads, then the dark theme never appears, not even briefly.
- **AC-2.6** Given the theme control, then it can be reached and used with the keyboard. Assistive technologies read its name and whether the light theme is on.
- **AC-2.7** Given a browser that cannot remember the choice, then switching theme still works for the current visit.

### US-3 — Accessible in both themes (P1)

*As a visitor using a keyboard or a screen reader, or with low vision, I want the quiz to stay accessible whatever the theme.*

- **AC-3.1** Given each theme, then every screen meets WCAG 2.2 AA, in particular contrast for text, controls and the focus indicator.
- **AC-3.2** Given each theme, then every interactive element shows a visible focus indicator, the code editor included.
- **AC-3.3** Given a visitor whose system asks for reduced motion, then the interface shows no blinking and no animated transitions.

## 5. Non-functional requirements

- **NFR-1 Same origin.** Displaying the quiz needs no request to a third-party server: fonts and every other visual resource are served with the quiz.
- **NFR-2 Responsiveness.** The new design keeps spec 001's NFR-1: a loading indicator still appears within 200 ms of any action that waits for the AI.
- **NFR-3 Desktop first.** As in spec 001 (NFR-7), the design targets desktop browsers 1024 px wide and more. Phone layouts remain out of scope.

## 6. Out of scope

- Keyboard shortcuts (choosing a topic with 1 or 2, submitting with Enter or Cmd+Enter) and the key hints the design system offers for them. They may come in a later spec.
- Following the operating system's colour preference.
- New screens, new content, or changes to the text of the quiz beyond the theme control and the home screen additions of AC-1.5.
- Phone layouts.
- Publishing the design system as a package that other apps can use.

## 7. Assumptions

1. **The design reference is final for this spec.** A later change to the design system goes through its own amendment or spec.
2. **The theme choice is a display preference.** Remembering it on the visitor's browser is not saved history, which spec 001 rules out.
