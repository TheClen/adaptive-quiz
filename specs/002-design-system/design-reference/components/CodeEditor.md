# CodeEditor

The frame of the in-browser code editor (US-3): label, line-number gutter, code area on `code-bg`, and a hint below.

**Consumer provides:** `label`, optional `hint`, `defaultValue`. In the app the editing surface is CodeMirror; style `.cm-editor` with these same rules.

- The focus ring wraps the whole editor (`:focus-within`), and focus must always be able to leave it (NFR-2): say how in the hint.
- The caret is `accent`.
