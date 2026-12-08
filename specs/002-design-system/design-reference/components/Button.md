# Button

A pill-shaped button: `primary` (filled `accent`) moves the quiz forward, `secondary` (outlined) is everything else.

**Consumer provides:** `children` (the label), `variant` (`"primary"` | `"secondary"`, default secondary), optional `kbd` (a key hint such as `"↵"`), optional `blocked` (sets `aria-disabled="true"`), and the usual button props (`onClick`, `type`).

- One primary per screen: Submit, Next question, See your results, the topic you start.
- Labels are verbs in sentence case, no full stop: "Next question", "Switch to React".
- A blocked button stays focusable and visible; put a `.aq-btn-hint` sentence beside it saying what is missing ("Select an answer to continue."). Never use the `disabled` attribute: it hides the button from keyboard users.
- Do not put `radius-md` on a button, and do not fill a button with a status colour.
