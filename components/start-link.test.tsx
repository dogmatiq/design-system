/**
 * Checks that a start link passes the props of an `a` element on, and ends in
 * an arrow that screen readers skip.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { StartLink } from "./start-link.js";

describe("StartLink", () => {
	it("passes the props of an a element on", () => {
		const html = renderToStaticMarkup(
			<StartLink href="/docs" target="_blank">
				Text
			</StartLink>,
		);

		expect(html).toContain("<a ");
		expect(html).toContain('href="/docs"');
		expect(html).toContain('target="_blank"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(
			<StartLink href="/docs" className="mt-4">
				Text
			</StartLink>,
		);

		expect(html).toContain("mt-4");
	});

	it("draws an arrow after its text that screen readers skip", () => {
		const html = renderToStaticMarkup(<StartLink href="/docs">Text</StartLink>);

		expect(html).toMatch(/>Text<svg [^>]*aria-hidden="true"/);
	});
});
