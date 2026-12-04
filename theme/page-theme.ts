import { themeStorageKey } from "./init.js";

/** The themes that a page can be drawn in. */
export type Theme = "light" | "dark";

/**
 * browserTheme returns the theme that the browser prefers.
 */
export function browserTheme(): Theme {
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

/**
 * currentTheme returns the theme that the page is drawn in now. It is the theme
 * that the root element's `data-theme` attribute names, or the browser's theme
 * if the attribute is absent.
 */
export function currentTheme(): Theme {
	const theme = document.documentElement.getAttribute("data-theme");
	return theme === "light" || theme === "dark" ? theme : browserTheme();
}

/**
 * storeTheme makes the page use the given theme, and stores the theme in the
 * browser's storage, so that the page uses it the next time it opens.
 */
export function storeTheme(theme: Theme): void {
	document.documentElement.setAttribute("data-theme", theme);

	try {
		window.localStorage.setItem(themeStorageKey, theme);
	} catch {
		// Storage is unavailable, so the theme lasts only until the page closes.
	}
}

/**
 * followBrowserTheme makes the page use the browser's theme, and removes the
 * stored theme. The page then changes theme when the browser's theme changes.
 */
export function followBrowserTheme(): void {
	document.documentElement.removeAttribute("data-theme");

	try {
		window.localStorage.removeItem(themeStorageKey);
	} catch {
		// Storage is unavailable, so there is nothing to remove.
	}
}

/**
 * flipTheme changes the page to the other theme. If the other theme is the
 * browser's own, the page follows the browser's theme again, and otherwise the
 * other theme is stored.
 */
export function flipTheme(): void {
	const other = currentTheme() === "dark" ? "light" : "dark";

	if (other === browserTheme()) {
		followBrowserTheme();
	} else {
		storeTheme(other);
	}
}
