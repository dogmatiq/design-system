/**
 * The key under which a viewer's theme, light or dark, is kept in the browser's
 * storage. A viewer who hasn't chosen a theme has nothing stored under it, and
 * the page follows the browser's theme.
 */
export const themeStorageKey = "dogmatiq-theme";

// The text of this function becomes `themeInitScript`, so it must use nothing
// from outside itself. A script in a page can't reach this module's variables.
function applyStoredTheme(key: string): void {
	try {
		const theme = localStorage.getItem(key);
		if (theme === "light" || theme === "dark") {
			document.documentElement.setAttribute("data-theme", theme);
		}
	} catch {
		// Storage can be unavailable. The page then follows the browser's theme.
	}
}

/**
 * JavaScript that applies the viewer's stored theme to the page. It sets
 * `data-theme` on the root element, which the tokens read.
 *
 * `DarkModeSwitch` stores the viewer's theme in the browser's storage, but it
 * doesn't apply the stored theme when a page opens. An app that uses it has to
 * run this script, or the page forgets the theme every time it opens.
 *
 * Run it in the `<head>`, before the page is drawn. If it runs later, the page
 * is drawn in the browser's theme first, and then changes. The "Setup" page of
 * the DarkModeSwitch in the Storybook shows how to add it to a Vite app, to an
 * app that renders its pages with React on the server, and to static HTML pages.
 */
export const themeInitScript = `(${applyStoredTheme})(${JSON.stringify(themeStorageKey)})`;
