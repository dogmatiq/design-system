/**
 * Sets `data-theme` on the root element to the theme that the viewer stored
 * under `key`, if it is light or dark.
 *
 * The text of this function becomes `themeInitScript`, so it must use nothing
 * from outside itself. A script in a page can't reach this module's variables.
 */
export function applyStoredTheme(key: string): void {
	try {
		const theme = localStorage.getItem(key);
		if (theme === "light" || theme === "dark") {
			document.documentElement.setAttribute("data-theme", theme);
		}
	} catch {
		// Storage can be unavailable. The page then follows the browser's theme.
	}
}
