/**
 * Checks that a theme toggle is a switch for dark mode, that it is off while
 * the page is drawn in light colors, and that it adds the classes that it is
 * given.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "./theme-toggle.js";

describe("ThemeToggle", () => {
	it("is a switch for dark mode, which is off in light colors", () => {
		const html = renderToStaticMarkup(<ThemeToggle />);

		expect(html).toContain('role="switch"');
		expect(html).toContain('aria-label="Dark mode"');
		expect(html).toContain('aria-checked="false"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(<ThemeToggle className="ml-auto" />);

		expect(html).toContain("ml-auto");
	});
});
