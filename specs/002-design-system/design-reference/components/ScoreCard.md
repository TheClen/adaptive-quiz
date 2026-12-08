# ScoreCard

The top of the summary screen (AC-7.1): "JavaScript quiz complete", "7 out of 10 correct", the final level, and the score as a big `score` numeral, framed in `ink` with `shadow-pop`.

**Consumer provides:** `topic`, `score`, `finalLevel`; optional `total`, `maxLevel`.

- The sentence is the `h1` and gets focus; the big numeral repeats it and is `aria-hidden`.
- `shadow-pop` appears nowhere else, not even on the Verdict.
