/**
 * Checks that a card passes the props of an `article` element on, and adds the
 * classes that it is given.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Card } from "./card.js";

describe("Card", () => {
	it("passes the props of an article element on", () => {
		const html = renderToStaticMarkup(
			<Card id="section" aria-label="Section" data-testid="card">
				Text
			</Card>,
		);

		expect(html).toMatch(/^<article[^>]*>Text<\/article>$/);
		expect(html).toContain('id="section"');
		expect(html).toContain('aria-label="Section"');
		expect(html).toContain('data-testid="card"');
	});

	it("adds the classes that it is given", () => {
		const html = renderToStaticMarkup(<Card className="w-56">Text</Card>);

		expect(html).toContain("w-56");
	});
});
