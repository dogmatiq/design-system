/**
 * Checks that a dark mode switch is a switch for dark mode, that it is off while
 * the page is drawn in light colors, and that it adds the classes that it is
 * given.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DarkModeSwitch } from "./dark-mode-switch.js";

describe("DarkModeSwitch", () => {
	it("is a switch for dark mode, which is off in light colors", () => {
		const html = renderToStaticMarkup(<DarkModeSwitch />);

		expect(html).toContain('role="switch"');
		expect(html).toContain('aria-label="Dark mode"');
		expect(html).toContain('aria-checked="false"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(<DarkModeSwitch className="ml-auto" />);

		expect(html).toContain("ml-auto");
	});
});
