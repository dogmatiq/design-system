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
 * Run it in the `<head>`, before the page is drawn. If the choice is applied
 * later, such as when `ThemeToggle` first appears, the page is drawn in the
 * browser's colors first, and then changes. Add it to a Vite app's pages with
 * `dogmatiqTheme` from `@dogmatiq/design-system/vite`, or put it in a `<script>`
 * element at the start of the `<head>`.
 */
export const themeInitScript = `try {
  var theme = localStorage.getItem("${themeStorageKey}");
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  }
} catch (e) {}`;
