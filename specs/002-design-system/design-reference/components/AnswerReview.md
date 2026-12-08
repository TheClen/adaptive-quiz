# AnswerReview

The options again on the feedback screen, with "Correct answer" and "Your answer" tags.

**Consumer provides:** `options`: `[{ label, correct?, chosen? }]`.

- The correct option gets `success-soft` and a 2px `success` edge; a wrong chosen option is only tagged, in `danger`.
- Tags always carry their words; an option both correct and chosen shows both tags.
