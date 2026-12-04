/**
 * Checks which colors to store when the viewer flips the page's colors.
 */

import { describe, expect, it } from "vitest";
import { choiceToFlip } from "./appearance.js";

describe("choiceToFlip", () => {
	it("stores the other colors if they aren't the browser's", () => {
		expect(choiceToFlip("dark", "dark")).toBe("light");
		expect(choiceToFlip("light", "light")).toBe("dark");
	});

	it("returns nothing to store if the other colors are the browser's", () => {
		expect(choiceToFlip("light", "dark")).toBeUndefined();
		expect(choiceToFlip("dark", "light")).toBeUndefined();
	});
});
