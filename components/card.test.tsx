/**
 * Checks that a card passes the props of an `article` element on, adds the
 * classes that it is given, and looks different for each tone.
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Card, type CardTone } from "./card.js";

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

	it("looks different for each tone", () => {
		const tones: (CardTone | undefined)[] = [
			undefined,
			"accent",
			"warning",
			"critical",
		];

		const classes = tones.map((tone) =>
			renderToStaticMarkup(<Card tone={tone}>Text</Card>),
		);

		expect(new Set(classes).size).toBe(tones.length);
	});
});
