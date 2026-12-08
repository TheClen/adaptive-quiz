# CodeSnippet

Read-only code with syntax highlighting (AC-2.5), on `code-bg` in `mono` 15/24.

**Consumer provides:** `code` (string), optional `label` (shows an uppercase bar above, e.g. the question), `language`.

- In the app the highlighting comes from Lezer's `classHighlighter`; the `tok-*` classes map to the `code-*` tokens. The preview's tokenizer only approximates it.
- Highlighting only helps reading: never give it meaning.
- Scrolls horizontally; never wrap code lines.
