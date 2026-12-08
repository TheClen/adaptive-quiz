# TestResults

The results of a code exercise's tests (AC-3.3): a summary line, then one row per test with "Passed" or "Failed" and the reason of a failure.

**Consumer provides:** `tests`: `[{ description, passed, reason? }]`, optional `running` (shows "Running tests…").

- The words carry the meaning; a failed row adds `danger-soft` and a `danger` edge.
- It is a live region: it exists, empty, before the first run.
