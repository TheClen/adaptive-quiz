# Checks 001 — Adaptive quiz (MVP)

- Date: 2026-11-19, updated 2026-12-01
- Plan: [plan.md](plan.md), [section 16.3](plan.md#163-documented-manual-checks)
- Tasks: [tasks.md](tasks.md) (M1 in T18, M3 and M4 in T28, M2 and M5 in T29)

This document records the manual checks of plan §16.3. They run before the first public release. Each check gets its date, who ran it, and its result. A check that fails is fixed and run again; both runs stay in the record.

## Summary

| Id | Check | Task | Status |
| --- | --- | --- | --- |
| M1 | Quality gate on generated questions | T18 | Passed (2026-12-01), React after prompt tuning |
| M2 | Latency on the deployed demo | T29 | Passed (2026-12-01), after three failed runs |
| M3 | Visitor IP reaches the API through the rewrite | T28 | Passed (2026-11-26) |
| M4 | Spend-limit behaviour on a test workspace | T28 | Passed (2026-11-26) |
| M5 | Screen reader and keyboard pass | T29 | Keyboard passed (2026-11-27); screen reader partly checked, not blocking |

## M1 — Quality gate on generated questions

Covers NFR-5, NFR-6, the manual part of AC-5.3, and the escalation rule of decision D1 ([plan §8.1](plan.md#81-model-choice)).

### How to run

1. 👤 Put the key of the quiz's dedicated Anthropic workspace, which has a spend limit (plan §11.2), in `apps/api/.env` as `ANTHROPIC_API_KEY`.
2. Run `pnpm --filter @ai-in-learning/api sample-questions`. Add `--topic javascript` or `--topic react` to sample one topic only, for example after tuning its prompts.
3. The script plays 3 simulated sessions per topic through the real pipeline (`generateQuestion`, with its validation and automatic retry), so it produces 30 questions per topic: 15 single choice, 9 multiple choice and 6 code exercises, spread over levels 1 to 5, with concept revisits after a miss. It also asks for one review of each code exercise's reference solution, so the measured cost covers a whole session.
4. It writes a review sheet (`m1-<time>.md`) and the raw results (`m1-<time>.json`) to `apps/api/samples/`, which git ignores, and prints token usage and cost per session.

The sessions use fixed seeds and answer patterns, so every run asks for the same concepts, levels and kinds. Runs before and after prompt tuning can be compared question by question.

### Checklist for each question

A question is **defective** when any of these is false:

1. **Correct.** The question, snippet, options, explanation and, for code exercises, the tests are technically correct for current ECMAScript and React 19.
2. **One defensible answer.** A single-choice question has exactly one defensible answer. A multiple-choice question has exactly the marked set of correct options. No option depends on trick wording.
3. **On topic.** The question tests the stated topic and concept.
4. **Level.** The difficulty is close to the stated level of the rubric (1 basic syntax and behaviour, 2 common usage, 3 typical pitfalls, 4 edge cases and interactions, 5 subtle semantics, performance and design trade-offs). Off by one level is not a defect; a level 5 question that tests basic syntax is.
5. **English.** All text is in English (NFR-6).
6. **Variety.** No question is identical or near-identical to an earlier question of its session (AC-5.3). A revisit tests the concept from a different angle.
7. **Code exercises.** The prompt states what the function must do, the tests match the prompt, and the exercise has no React or browser dependency (AC-3.7). Solvability is already proven by the runner (AC-3.6).

The option rationales on the sheet are the model's own justification. The visitor never sees them; use them to judge whether a marked answer is really right.

A position that could not be generated is not a defective question, but more than 2 failed positions in a run is noted in the results: the visitor would see an error.

### Pass condition

At most **2 defective questions per topic**, out of 30. The measured cost per session is recorded, to confirm or correct the estimate of about $0.02 per session (plan §8.1).

If the gate fails, tune the prompts and run it again. If it still fails after tuning, propose a plan amendment that moves the generation route to Claude Sonnet 5.5, with these results as justification, and get it approved before any further task depends on it.

### Results

One row per run and topic.

| Date | Run by | Commit | Model | Topic | Defective (of 30) | Failed positions | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-01 | Claude Code (sample, pre-check), project owner (verdicts) | 5453edc | Claude Haiku 5.5 | JavaScript | 1 | 0 | Passed |
| 2026-12-01 | Same | 5453edc | Claude Haiku 5.5 | React | 3 | 0 | Failed |
| 2026-12-01 | Same | 5453edc with the prompt tuning below, uncommitted (branch `001/T18-m1-prompt-tuning`) | Claude Haiku 5.5 | React | 0 | 1, generated on the visitor's Retry | Passed |

Defective questions (sheet number, checklist item, short reason):

- First run, 2026-12-01 (sheet `m1-2026-12-01T10-48-34-956Z.md`):
  - JavaScript 1, items 1 and 2: the marked answer is wrong. `break` closes the generator, so the output is `1, then []`; the explanation corrects itself halfway ("Wait: that closes it"), and the rationale of the marked option says "Wrong".
  - React 2, item 2: two correct options describe the same render in other words. The first draft had one correct option (`correct-count`), and the retry added a rewording of it.
  - React 7, item 6: the revisit asks the same question as React 5 (two components call `useCounter`, one is clicked, what does the other show), with renamed components.
  - React 11, item 2: the question says "and the component re-renders", while the correct answer is that it does not re-render. The rationale of the correct option says "This is wrong in the details".
  - Borderline, counted as OK: JavaScript 26, a revisit close to JavaScript 25 (`substring` and `slice`) that adds the clamping of negative indices; JavaScript 24, labelled level 5 but closer to level 3 or 4.
- Second run, React only, 2026-12-01 (sheet `m1-2026-12-01T11-06-12-104Z.md`): none.
  - Borderline, counted as OK: React 13, a revisit close to React 12 (both rest on `useState` replacing rather than merging, for a nested object and then a top-level field); React 4, whose fifth test description says it checks an unknown action type while the test only checks `remove`.
  - Minor slips, not defects: React 1 omits `import { useState }`; React 10 has a typo.

Measured usage and cost (from the script's output):

| Date | Topic | Mean model calls per session | Mean input tokens | Mean output tokens | Mean cost per session | Estimate |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-01 | JavaScript | 12.7 | 4,819 | 19,851 | $0.0112 | $0.02 |
| 2026-12-01 | React | 13.0 | 6,509 | 23,363 | $0.0129 | $0.02 |
| 2026-12-01, second run | React | 13.7 | 6,933 | 26,474 | $0.0146 | $0.02 |

The first run generated all 60 questions (5 after the automatic retry), with a median generation time of 8.7 s for JavaScript and 9.9 s for React. Input tokens exclude the cached system prompt (11,900 to 17,900 tokens read from the cache per session).

Decision (project owner, 2026-12-01): React fails the gate with 3 defective questions. The prompts are tuned, as this section requires, and plan §8.4 is amended with a new domain rule:

- each option's rationale starts with `Correct:` or `Wrong:`, and a draft whose prefix disagrees with the option's `correct` flag is rejected and retried (JavaScript 1, React 11);
- the options of a multiple-choice question make different claims, and its question has several independent true statements (React 2); the retry after a `correct-count` rejection says not to add a rewording of a correct option;
- the question states only facts that are true of the code and never assumes an outcome that the answer contradicts (React 11);
- a revisit changes what it asks and does not reuse the scenario of the earlier question (React 7).

The React topic runs again after these changes.

The second React run generated all 30 questions: 4 after the automatic retry, and one position (session C, question 9) that failed twice as `near-duplicate` and was generated on the visitor's Retry, as M2 accepts. The median generation time was 10.5 s. The rationale verdict check rejected no draft: every rationale had the prefix of its flag. Every multiple-choice question asked for true statements, no question assumed an outcome its answer denies, and every revisit changed its angle.

Decision (project owner, 2026-12-01): M1 passes. JavaScript passed the first run with 1 defective question, React the second run with none. The measured cost, $0.011 to $0.015 per session, confirms the estimate of about $0.02 (plan §8.1), so generation stays on Claude Haiku 5.5. The JavaScript sample predates the tuning; the tuning only adds rules and a check, and applies to both topics.

## M2 — Latency on the deployed demo

Covers NFR-1, as amended on 2026-11-27: a loading indicator within 200 ms of any action that waits for the AI, and the next question generated while the visitor reads the feedback, so it is usually ready when they move on. Content quality takes priority over speed.

### How to run

1. Run `node scripts/m2-latency.ts --topic javascript` from `apps/quiz`, then the same with `--topic react`. Each run plays 3 sessions on the production demo (`--url` to change it) in headless Chromium, keyboard only, and answers from the question in the response: correctly, except positions 3 and 8.
2. The API allows 5 sessions per hour from one IP (plan §11.1), so the sixth session waits an hour.
3. For each question the script records:
   - **without prefetch**: from the key press on Submit (or on the topic, for question 1) to the end of the `next-question` response;
   - **with prefetch**: from the key press on "Next question", after a reading pause on the feedback (10 s by default, `--pause` in milliseconds), to the next question's heading taking focus;
   - for question 1, the time to the loading status.
4. It writes the results to `apps/quiz/test-results/m2-<topic>-<time>.json`, which git ignores. The API's runtime logs give each request's duration, attempts, rejections and output tokens.

### Pass condition

As amended on 2026-11-27 and 2026-12-01 (plan §16.3): every session completes, the visitor pressing Retry (AC-8.1) at most once for a question that fails; the loading indicator appears within 200 ms; the first question is ready in a median under 8 s; with prefetch and a 10 s reading pause, the median wait after "Next question" is under 3 s (under 1 s until the second run, amended after it). The time without prefetch is recorded, with no target.

The first run below used the original condition: a median under 5 s without prefetch, near-instant with prefetch.

### Results

| Date | Run by | Deployment | Topic | Sessions | Questions | Median without prefetch | Median with prefetch (3 s pause) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-27 | Claude Code | API production `dpl_FAtkcjbaDNKAQLLFCyKaEni5gjLM` (commit 12a42f3) | JavaScript | 3 completed | 30 | 9.7 s | 6.4 s (2 sessions; the first run did not measure it) | Failed |
| 2026-11-27 | Claude Code | Same | React | 2 stopped at question 8 | 14 | 10.8 s | 8.1 s | Failed |

Over the 44 questions: median 10.2 s without prefetch, from 3.7 s to 31.2 s, and 3 questions under 5 s. By kind: single choice 8.9 s (23), multiple choice 11.1 s (13), code exercise 13.2 s (8). With the 3 s reading pause, no question showed in under 0.5 s; the median wait after "Next question" was 7.5 s. The loading status appeared 3 to 5 ms after Start, within the 200 ms of NFR-1.

Findings:

- **The model's output drives the latency.** The API's logs show 500 to 8,200 output tokens per request, adaptive thinking included, at about 200 tokens per second: a single-choice question with 1,700 output tokens takes about 9 s on the server. The first question of a session, at level 3 with a short output, is the only one usually under 5 s. The parameters are those of plan §8.2: Claude Haiku 5.5, adaptive thinking, effort `medium`.
- **A rejected draft doubles the wait.** 8 of the 44 requests needed a second attempt (`near-duplicate` 4 times, `field-too-long` 3 times, `correct-count` once) and took 21 to 31 s.
- **React code exercises often fail.** 3 of the 4 React code exercises were rejected as `field-too-long`, and 2 of them failed both attempts: the API returned `generation_failed` and both React sessions stopped at question 8 on the error screen. The log line names the rule but not the field, so the field that is too long is not known yet.
- The third React session was not run: it would hit the same failure.

Local diagnosis of the React failure (2026-11-27, local API with the workspace's local key, commits after 12a42f3):

| Change | React sessions | Code exercises rejected as too long | Sessions stopped by it | Result |
| --- | --- | --- | --- | --- |
| None (rejection details added to the log) | 1 | 1 of 1 at question 8: statement too long, both attempts | 1 | The statement (prompt) of the exercise is over its 600-character limit |
| Retry message gives the length and the excess; about 80 words asked | 3 | 2 of 6, both at question 8: 645 then 626 characters (failed), 756 then accepted | 1 (a third session stopped once on an Upstash timeout, `ai_unavailable`, as designed) | Closer, not fixed |
| Statement limit of code exercises raised to 900 characters (plan §8.4 amended), about 120 words asked | 1 | 0 of 2 | 0 | Fixed on this run; confirmed by the next M2 run |

One code review failed once as `invalid_output`; the feedback screen then offers Retry and the session goes on (plan §10).

Decision (project owner, 2026-11-27): content quality comes first, so the model call parameters of plan §8.2 stay as they are, effort `medium` included. NFR-1 and the pass condition of M2 are amended instead: the prefetch hides the generation time while the visitor reads the feedback. The React failure must still be fixed, since every session must complete: see the local diagnosis above. M2 runs again on production once these changes are deployed.

#### Second run, after the amendments

| Date | Run by | Deployment | Topic | Sessions | Questions | Median without prefetch | First question (median) | Median wait after "Next question" (10 s pause) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-27 | Claude Code | API production `dpl_DthtEusSmd7pMTjFXuDcp7wrMLLf` (commit 4d91b87) | JavaScript | 2 completed, 1 stopped at question 2 | 21 | 9.6 s | 4.2 s | 0.10 s | Failed: a session stopped |
| 2026-11-27 | Claude Code | Same | React | 1 completed, 1 stopped at question 8 | 17 | 11.8 s | 5.9 s | 1.82 s | Failed: a session stopped |

Over the 38 questions: median 11.1 s without prefetch; first question 4.9 s; median wait after "Next question" 1.27 s, 14 of 33 waits under 1 s, the longest 16.3 s. The loading status appeared 3 to 6 ms after Start.

Findings:

- **The 1 s wait was too tight.** The wait is about the generation time minus the reading time, and half the questions take more than 10 s to generate. The project owner amended the target to 3 s (plan §16.3, 2026-11-27); against it, this run's 1.27 s passes. The sessions that stopped still fail the run.
- **A statement went over the new limit.** Asked for about 120 words, a React statement ran to 942 characters (limit 900), and the retry then wrote an explanation of 801 characters (limit 800): `generation_failed` at question 8. The retry message had asked to cut "at least 1 character". Asked for about 80 words, statements had stayed under 760 characters.
- **A response did not reach the browser.** In the first JavaScript session the API logged a 200 for question 2 after 4 s, but the page received no response within 90 s. It happened once, between the quiz's `/api` rewrite and the page; the cause is not known. The M2 script now records failed requests and a screenshot when a session stops, so a repeat can be diagnosed.

Changes after the second run, checked locally (2026-11-27, local API):

| Change | React sessions | Rejections | Sessions stopped | Result |
| --- | --- | --- | --- | --- |
| About 80 words asked for a statement (limit 900); a retried draft is asked to stay under 80 % of the limit | 3 | No statement over its limit in 20 questions; an option of 223 characters and an explanation of 807 characters, both accepted on retry | 1, at its first question: Upstash did not answer within 2 s (`ai_unavailable`, fail closed as designed) | No generation failure; confirmed by the next M2 run |

The Upstash timeout happened twice in local runs, both times on the first request of a session, and never on production. It is noted here, not investigated further in this task.

#### Third run, with the length fixes

The project owner decided to run 5 sessions (3 JavaScript, 2 React) instead of 6, so the run does not wait an extra hour for the per-IP session limit.

| Date | Run by | Deployment | Topic | Sessions | Questions | Median without prefetch | First question (median) | Median wait after "Next question" (10 s pause) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-27 | Claude Code | API production `dpl_GwTRkRLXJ8oJq2cHUQLGFBEjFbX3` (commit 6c3222d) | JavaScript | 2 completed, 1 stopped at question 10 | 29 | 10.7 s | 6.1 s | 0.84 s | Failed: a session stopped |
| 2026-11-27 | Claude Code | Same | React | 2 completed | 20 | 12.3 s | 4.3 s | 3.70 s | Passed |

Over the 49 questions: median 11.0 s without prefetch; first question 4.5 s; median wait after "Next question" 1.35 s, under the 3 s target, 26 of 44 waits under 3 s, the longest 16.9 s. The loading status appeared 4 to 6 ms after Start.

Findings:

- **The length fixes hold.** No statement went over its limit in 10 code exercises; an explanation of 826 characters was accepted on retry. Both React sessions completed for the first time.
- **Two near-duplicates in a row stopped a session.** At question 10 of the third JavaScript session, both drafts were rejected as too similar to question 1 (`near-duplicate:1` twice): `generation_failed`. The page showed the error screen with Retry (AC-8.1), and the progress was kept, but the script stopped there instead of pressing Retry.

Decision (project owner, 2026-12-01): a session that the visitor finishes by pressing Retry once on a failed question counts as completed (plan §16.3 amended). The near-duplicate check (AC-5.3) and the single retry per generation (NFR-3) stay as they are. The M2 script now presses Retry once, as a visitor would, and a fourth run checks the condition.

#### Fourth run, a visitor pressing Retry

Same deployment as the third run. 5 sessions, as decided by the project owner.

| Date | Run by | Deployment | Topic | Sessions | Questions | Median without prefetch | First question (median) | Median wait after "Next question" (10 s pause) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-01 | Claude Code | API production `dpl_GwTRkRLXJ8oJq2cHUQLGFBEjFbX3` (commit 6c3222d) | JavaScript | 3 completed, 2 of them with one Retry at question 10 | 30 | 9.6 s | 6.3 s | 0.13 s | Passed |
| 2026-12-01 | Claude Code | Same | React | 2 completed, no Retry | 20 | 10.1 s | 5.1 s | 0.49 s | Passed |

Over the 50 questions: median 9.9 s without prefetch; first question 5.4 s; median wait after "Next question" 0.13 s, 30 of 43 waits under 3 s, the longest 22.0 s. The loading status appeared within 4 ms of Start. No axe violation, horizontal overflow or focus trap at 1024 px or 1440 px.

Findings:

- **Every session completed.** The two Retry were both at question 10 of a JavaScript session, after two rejected drafts: `near-duplicate:5` then `field-too-long:option:236`, and `near-duplicate:5` twice. Each Retry generated the question on the first attempt.
- **Question 10 is prone to near-duplicates.** Late in a session the avoid list is longest: 3 of the 6 JavaScript sessions of the last two runs failed there once. Making the near-duplicate retry more effective is a possible improvement, outside this task.
- One code review failed as `invalid_output`; the feedback screen showed the review as unavailable with Retry, and the session went on (plan §10).

Decision: M2 passes (plan §16.3 as amended on 2026-11-27 and 2026-12-01).


## M3 — Visitor IP reaches the API through the rewrite

Covers the per-IP limits of plan §11.1 behind the cross-project rewrite of plan §14 (ADR 0003). The limiter keys are the SHA-256 of the first `x-forwarded-for` value, so each network has its own counters only if the API sees the visitor's IP, not an address of Vercel's.

### How to run

1. Send requests to the production quiz domain, so they go through the rewrite to the API, from two networks with different public IPs. An invalid body (`POST /api/quiz/next-question` with `{}`) is enough: the API hashes the IP before it validates the request, and it calls no model.
2. Read the API's runtime logs (`vercel logs --project ai-in-learning-api --environment production --json`, or the project's Logs tab). Each request logs one JSON line with its `ipHash` (plan §11.4). The Hobby plan keeps runtime logs for less than an hour, so read them right after the requests.
3. On the machine that sent the first requests, compute the SHA-256 of its public IP and compare it with the logged hash. Record only whether the hashes match, never their values: an unsalted hash of an IPv4 address can be reversed.

### Pass condition

The hash logged for a request through the rewrite is the hash of the sender's own public IP, and the two networks get different, non-null hashes, so separate rate-limit counters.

### Results

| Date | Run by | Deployment | Network | Through the rewrite | Logged hash | Result |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-11-20 | Claude Code | API production `dpl_EYW96fZtErvt5z3iSqJdxArx4Qe1` (commit 70ef904) | Home fibre, IPv4 | Yes, and directly for comparison | The hash of this network's public IP, the same directly and through the rewrite | The visitor IP reaches the API |
| 2026-11-26 | Project owner | Same | Phone on the same Wi-Fi | Yes, one question generated | The same as the home network | Not conclusive: same public IP |
| 2026-11-26 | Project owner | Same | Phone on 4G, Wi-Fi off | Yes, two questions generated | Not null, different from the home network | Passed |

Decision: per-IP limits work through the rewrite. The fallback of plan §14 (serving the API from the quiz project's domain, with a new ADR) is not needed.

## M4 — Spend-limit behaviour on a test workspace

Covers AC-8.3 and the spend-limit row of the error mapping ([plan §11.3](plan.md#113-error-mapping-ac-81-to-ac-84)): when the workspace's monthly spend limit is reached, the API returns `budget_exhausted` and the front-end shows the budget message.

### How to run

1. 👤 In the Claude Console, create a test workspace with the smallest monthly spend limit the Console accepts (a whole number of dollars, so $1), and an API key in that workspace. Check on the API keys page that the key's scope is the test workspace.
2. Put that key in `apps/api/.env` as `ANTHROPIC_API_KEY`. Never put it on Vercel: production keeps its own key.
3. Use up the limit with direct Messages API calls outside the quiz, so the API's own rate limits are not consumed. Long answers from a larger model do it in a few calls (about $0.08 per call of 8,000 output tokens on Claude Sonnet 5.5).
4. The limit is not enforced in real time: keep a hard cap on the number of calls, wait a few minutes, then send one tiny call to see whether the workspace is blocked.
5. Run the API and the quiz locally (`pnpm --filter @ai-in-learning/api dev` and `pnpm --filter @ai-in-learning/quiz dev`), start a session, and check the screen and the API's log line.

### Pass condition

The front-end shows the budget message, and the API logs `budget_exhausted` for the upstream error.

### Results

| Date | Run by | Workspace limit | Spent before the block | Upstream error | API outcome | Front-end | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-26 | Claude Code and project owner | $1 per month | About $1.60 (20 calls, estimated from usage at plan §8.1 prices) | 400 `invalid_request_error`, message "You have reached your specified workspace API usage limits. You will regain access on 2026-12-01 at 00:00 UTC." | 503 `budget_exhausted`, `upstreamStatus` 400 | "Demo temporarily unavailable": the monthly AI budget message | Passed |

Findings:

- The error is the one `mapModelError()` already expects: a 400 with no `error_code`, recognised by its message prefix. No code change is needed.
- Enforcement lags. All 20 calls succeeded, although the estimated spend passed $1 after the 13th; the block applied a few minutes later. The real overrun on the production workspace is bounded by the per-IP and global limits of plan §11.1, not by the spend limit alone.

## M5 — Screen reader and keyboard pass

Covers NFR-2 (WCAG 2.2 AA, keyboard only, focus can always leave the code editor) and NFR-7 (desktop layouts at 1024 px and 1440 px).

### How to run

**Keyboard and layout.** The M2 script plays every session with the keyboard only: it reaches every control with Tab (at most 60 presses, otherwise it reports a focus trap), checks options with Space and the arrow keys, leaves the code editor with Escape then Tab, and presses buttons with Enter. On every screen it runs an axe scan with all rules and checks that the page has no horizontal overflow. Sessions alternate between 1024 × 768 and 1440 × 900.

**Screen reader.** 👤 With VoiceOver (Cmd+F5) and Safari on the production demo, complete a session of each topic at 1440 px, with a code exercise answered and its review read, and check that:

1. every new screen announces its heading (focus moves to the `h1`, plan §13.3);
2. the loading state is announced as a status;
3. the prompt, the snippet and each option are read, and the option group says whether one or several answers are expected;
4. the code editor is announced as "Your solution", its hint about Escape then Tab is read, and the test results are announced after "Run tests";
5. the verdict, the explanation and the AI review are read on the feedback screen;
6. the summary reads the score, the final level, the level chart's text alternative and the concepts to review;
7. at no point does focus get stuck or land on an element that is not announced.

### Pass condition

As amended on 2026-11-27 (plan §16.3): a full session can be completed with the keyboard only, with no focus trap. The screen reader pass is not blocking: it is recorded with the points it checked, and completed when the project owner runs it. Automated checks (axe, keyboard) cover labels, roles and focus; only a screen reader confirms what is announced, such as the loading status, the test results and the review.

### Results

| Date | Run by | Deployment | Pass | Viewports | Scope | Result |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-11-27 | Claude Code | API production `dpl_FAtkcjbaDNKAQLLFCyKaEni5gjLM`, quiz at commit 12a42f3 | Keyboard (M2 script, Chromium) | 1024 × 768 (3 sessions), 1440 × 900 (2 sessions) | 3 complete JavaScript sessions, home to summary; 2 React sessions to question 8; 44 questions of all kinds, 8 code exercises | Passed: no focus trap, no axe violation, no horizontal overflow |
| 2026-11-27 | Project owner | Quiz production | Screen reader (VoiceOver, Safari) | Not recorded | Checklist points 1 and 3 | Partial: the content of the screens is read, and the option groups say what to select. Points 2 and 4 to 7 not checked. VoiceOver used a French voice: a setting of VoiceOver, since the page declares `lang="en"` |

Decision (project owner, 2026-11-27): the screen reader pass is set aside and does not block the release. The keyboard and layout pass is done, so M5 passes. Points 2 and 4 to 7 of the checklist remain to check: the loading status, the code editor and its test results, the feedback and the review, the summary, and a full session without a focus trap.
