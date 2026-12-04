/**
 * Checks that the Vite plugin puts the script that applies the viewer's stored
 * theme at the start of the head.
 */

import { describe, expect, it } from "vitest";
import { themeInitScript } from "./init.js";
import { dogmatiqTheme } from "./vite.js";

describe("dogmatiqTheme", () => {
	it("puts the script at the start of the head", () => {
		expect(dogmatiqTheme().transformIndexHtml()).toEqual([
			{ tag: "script", children: themeInitScript, injectTo: "head-prepend" },
		]);
	});
});
