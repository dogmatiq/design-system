/**
 * Checks that a button passes the props of a `button` element on, and adds the
 * classes that it is given.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./button.js";

describe("Button", () => {
	it("passes the props of a button element on", () => {
		const html = renderToStaticMarkup(
			<Button variant="primary" type="submit" disabled aria-label="Send">
				Text
			</Button>,
		);

		expect(html).toContain('type="submit"');
		expect(html).toContain("disabled");
		expect(html).toContain('aria-label="Send"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(
			<Button variant="secondary" className="w-full">
				Text
			</Button>,
		);

		expect(html).toContain("w-full");
	});
});
