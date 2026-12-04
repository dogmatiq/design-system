/**
 * Checks that the script that applies the viewer's stored theme sets
 * `data-theme` only for the theme light or dark, and never throws.
 */

import { describe, expect, it } from "vitest";
import { themeInitScript, themeStorageKey } from "./init.js";

/** Runs the script against a stored value, and returns the `data-theme` it set. */
function run(stored: string | null | "throws"): string | undefined {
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

	new Function("localStorage", "document", themeInitScript)(
		localStorage,
		document,
	);

	return set;
}

describe("themeInitScript", () => {
	it("applies a stored theme of light or dark", () => {
		expect(run("light")).toBe("light");
		expect(run("dark")).toBe("dark");
	});

	it("applies nothing if there is no stored theme, or it isn't light or dark", () => {
		expect(run(null)).toBeUndefined();
		expect(run("auto")).toBeUndefined();
	});

	it("applies nothing if storage is unavailable", () => {
		expect(run("throws")).toBeUndefined();
	});
});
