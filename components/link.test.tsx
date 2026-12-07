/**
 * Checks that a link passes the props of an `a` element on, and adds the
 * classes that it is given.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { InlineLink } from "./inline-link.js";
import { Link } from "./link.js";

describe.each([
	["Link", Link],
	["InlineLink", InlineLink],
])("%s", (_name, Component) => {
	it("passes the props of an a element on", () => {
		const html = renderToStaticMarkup(
			<Component href="/docs" target="_blank" aria-label="Docs">
				Text
			</Component>,
		);

		expect(html).toContain('href="/docs"');
		expect(html).toContain('target="_blank"');
		expect(html).toContain('aria-label="Docs"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(
			<Component href="/docs" className="font-semibold">
				Text
			</Component>,
		);

		expect(html).toContain("font-semibold");
	});
});

describe("Link with a variant", () => {
	it("passes the props of an a element on", () => {
		const html = renderToStaticMarkup(
			<Link variant="secondary" href="/docs" target="_blank">
				Text
			</Link>,
		);

		expect(html).toContain("<a ");
		expect(html).toContain('href="/docs"');
		expect(html).toContain('target="_blank"');
	});

	it("is announced as a link, not as a button", () => {
		const html = renderToStaticMarkup(
			<Link variant="primary" href="/docs">
				Text
			</Link>,
		);

		expect(html).not.toContain("role=");
	});

	it("draws only the children that it is given", () => {
		const html = renderToStaticMarkup(
			<Link variant="primary" href="/docs">
				Text
			</Link>,
		);

		expect(html).toContain(">Text</a>");
	});
});
