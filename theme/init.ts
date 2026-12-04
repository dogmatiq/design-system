/**
 * The key under which a viewer's choice of light or dark colors is kept in the
 * browser's storage. A viewer who hasn't chosen has nothing stored under it,
 * and the page follows the browser's preference.
 */
export const themeStorageKey = "dogmatiq-theme";

/**
 * JavaScript that applies the viewer's stored choice of light or dark colors to
 * the page. It sets `data-theme` on the root element, which the tokens read.
 *
 * `DarkModeSwitch` stores the viewer's choice, but doesn't read it back. An app
 * that uses it has to run this script, or the page forgets the choice every time
 * it opens.
 *
 * Run it in the `<head>`, before the page is drawn. If it runs later, the page
 * is drawn in the browser's colors first, and then changes. There are two ways
 * to add it:
 *
 * - In a Vite app, use the `dogmatiqTheme` plugin, from
 *   `@dogmatiq/design-system/vite`.
 * - In any other app, put it in a `<script>` element at the start of the
 *   `<head>`.
 */
export const themeInitScript = `try {
  var theme = localStorage.getItem("${themeStorageKey}");
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  }
} catch (e) {}`;
