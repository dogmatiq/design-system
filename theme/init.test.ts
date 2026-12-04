/**
 * Checks that applying the viewer's stored theme sets `data-theme` only for the
 * theme light or dark, and never throws.
 *
 * Each check runs twice: against the function that applies the theme, and
 * against `themeInitScript`, the text of that function with the storage key. The
 * second run proves that the text works on its own in a page, where nothing
 * from this package is in scope.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { applyStoredTheme } from "./apply-stored-theme.js";
import { themeInitScript, themeStorageKey } from "./init.js";

afterEach(() => {
	vi.unstubAllGlobals();
});

/** Runs the code against a stored value, and returns the `data-theme` it set. */
function run(
	how: (localStorage: object, document: object) => void,
	stored: string | null | "throws",
): string | undefined {
	let set: string | undefined;
	const localStorage = {
		getItem(key: string) {
			if (stored === "throws") {
				throw new Error("Storage is unavailable.");
			}
			return key === themeStorageKey ? stored : null;
		},
	};
	const document = {
		documentElement: {
			setAttribute(name: string, value: string) {
				if (name === "data-theme") {
					set = value;
				}
			},
		},
	};

	how(localStorage, document);

	return set;
}

const ways = {
	applyStoredTheme: (localStorage: object, document: object) => {
		vi.stubGlobal("localStorage", localStorage);
		vi.stubGlobal("document", document);
		applyStoredTheme(themeStorageKey);
	},
	themeInitScript: (localStorage: object, document: object) => {
		new Function("localStorage", "document", themeInitScript)(
			localStorage,
			document,
		);
	},
};

describe.each(Object.entries(ways))("%s", (_, how) => {
	it("applies a stored theme of light or dark", () => {
		expect(run(how, "light")).toBe("light");
		expect(run(how, "dark")).toBe("dark");
	});

	it("applies nothing if there is no stored theme, or it isn't light or dark", () => {
		expect(run(how, null)).toBeUndefined();
		expect(run(how, "auto")).toBeUndefined();
	});

	it("applies nothing if storage is unavailable", () => {
		expect(run(how, "throws")).toBeUndefined();
	});
});
