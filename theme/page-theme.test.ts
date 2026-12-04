/**
 * Checks which theme a page is drawn in and which theme is stored after the
 * viewer flips the page's theme, in a browser that prefers either theme and
 * after the browser's preference changes.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { themeStorageKey } from "./init.js";
import { currentTheme, flipTheme, type Theme } from "./page-theme.js";

/**
 * A fake browser, which a test sets up with `stubBrowser` and changes as the
 * test goes on.
 */
interface Browser {
	/** The theme that the browser prefers. */
	prefers: Theme;

	/** The `data-theme` attribute of the root element. */
	attribute: string | undefined;

	/** The theme stored in the browser's storage. */
	stored: string | undefined;

	/** Whether the browser's storage throws when it is used. */
	storageThrows: boolean;
}

function stubBrowser(initial: Partial<Browser> = {}): Browser {
	const browser: Browser = {
		prefers: "light",
		attribute: undefined,
		stored: undefined,
		storageThrows: false,
		...initial,
	};

	vi.stubGlobal("window", {
		matchMedia: () => ({ matches: browser.prefers === "dark" }),
		localStorage: {
			setItem(key: string, value: string) {
				if (browser.storageThrows) {
					throw new Error("Storage is unavailable.");
				}
				if (key === themeStorageKey) {
					browser.stored = value;
				}
			},
			removeItem(key: string) {
				if (browser.storageThrows) {
					throw new Error("Storage is unavailable.");
				}
				if (key === themeStorageKey) {
					browser.stored = undefined;
				}
			},
		},
	});

	vi.stubGlobal("document", {
		documentElement: {
			getAttribute: (name: string) =>
				name === "data-theme" ? (browser.attribute ?? null) : null,
			setAttribute(name: string, value: string) {
				if (name === "data-theme") {
					browser.attribute = value;
				}
			},
			removeAttribute(name: string) {
				if (name === "data-theme") {
					browser.attribute = undefined;
				}
			},
		},
	});

	return browser;
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("flipTheme", () => {
	it("stores the other theme if it isn't the browser's", () => {
		const browser = stubBrowser({ prefers: "light" });

		flipTheme();

		expect(browser.attribute).toBe("dark");
		expect(browser.stored).toBe("dark");
	});

	it("removes the stored theme if the other theme is the browser's", () => {
		const browser = stubBrowser({
			prefers: "light",
			attribute: "dark",
			stored: "dark",
		});

		flipTheme();

		expect(browser.attribute).toBeUndefined();
		expect(browser.stored).toBeUndefined();
	});

	it("keeps a stored theme when the browser's preference changes to the same theme, and back", () => {
		const browser = stubBrowser({ prefers: "light" });
		flipTheme();

		browser.prefers = "dark";
		expect(currentTheme()).toBe("dark");
		expect(browser.stored).toBe("dark");

		browser.prefers = "light";
		expect(currentTheme()).toBe("dark");
		expect(browser.stored).toBe("dark");
	});

	it("stores the other theme if the browser has come to prefer the stored one", () => {
		const browser = stubBrowser({
			prefers: "dark",
			attribute: "dark",
			stored: "dark",
		});

		flipTheme();

		expect(browser.attribute).toBe("light");
		expect(browser.stored).toBe("light");
	});

	it("changes the page's theme if storage is unavailable", () => {
		const browser = stubBrowser({ prefers: "light", storageThrows: true });

		flipTheme();

		expect(browser.attribute).toBe("dark");
	});
});
