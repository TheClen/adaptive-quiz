/* global document, localStorage */
/*
 * Applies the stored theme before the first paint (plan 002 §6.3, AC-2.5).
 * index.html loads this classic script at the top of <head>, so it blocks
 * rendering until the theme is set. It is served from the quiz's own origin, which
 * the CSP's `script-src 'self'` allows. The key and values must match
 * src/app/theme.ts; theme.test.ts runs this file to check it.
 */
try {
  if (localStorage.getItem("adaptive-quiz-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {
  // Storage is unavailable: the page stays in the default dark theme.
}
