import { themeStorageKey } from "./init.js";

/** The colors that a page is drawn in. */
export type Appearance = "light" | "dark";

/**
 * systemAppearance returns the colors that the browser prefers.
 */
export function systemAppearance(): Appearance {
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

/**
 * currentAppearance returns the colors that the page is drawn in now: the
 * viewer's choice if there is one, and otherwise the browser's preference.
 */
export function currentAppearance(): Appearance {
	const chosen = document.documentElement.getAttribute("data-theme");
	return chosen === "light" || chosen === "dark" ? chosen : systemAppearance();
}

/**
 * choiceToFlip returns the colors to store when the viewer flips the page from
 * the `current` colors to the other ones, given the colors that the browser
 * prefers. It returns `undefined` when the other colors are the ones that the
 * browser prefers. Then the stored colors are removed instead, and the page
 * follows the browser's preference again.
 */
export function choiceToFlip(
	current: Appearance,
	system: Appearance,
): Appearance | undefined {
	const next = current === "dark" ? "light" : "dark";
	return next === system ? undefined : next;
}

/**
 * keepChoice makes the page use the given `choice` of colors, and stores it in
 * the browser's storage. If `choice` is `undefined`, it removes the stored
 * colors instead, and the page follows the browser's preference.
 */
export function keepChoice(choice: Appearance | undefined): void {
	if (choice === undefined) {
		document.documentElement.removeAttribute("data-theme");
	} else {
		document.documentElement.setAttribute("data-theme", choice);
	}

	try {
		if (choice === undefined) {
			window.localStorage.removeItem(themeStorageKey);
		} else {
			window.localStorage.setItem(themeStorageKey, choice);
		}
	} catch {
		// Storage is unavailable, so the choice lasts only until the page closes.
	}
}
