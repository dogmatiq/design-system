/**
 * Checks the wordmark and the lockup against the measurements in the brand
 * guide, for a wordmark 80 pixels wide, which the guide works through:
 *
 * > For a wordmark 80 pixels wide, the x-height is 9.27 pixels, so the gaps
 * > are 4.6 pixels, the rule is 1 pixel by 19 pixels, and the name is 13.3
 * > pixels.
 */

import type { CSSProperties, ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DogmatiqLockup } from "./dogmatiq-lockup.js";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

type Element = ReactElement<{ style: CSSProperties; children: unknown }>;

/** Returns the wordmark, the rule and the name of a lockup. */
function parts(lockup: ReactElement) {
	const root = (lockup.type as (props: unknown) => Element)(lockup.props);
	const [wordmark, rule, name] = (root.props.children as Element[]).filter(
		Boolean,
	);
	return { root, wordmark, rule, name };
}

describe("DogmatiqWordmark", () => {
	it("is an image named Dogmatiq, in the color of the text around it", () => {
		const html = renderToStaticMarkup(<DogmatiqWordmark />);

		expect(html).toContain('role="img"');
		expect(html).toContain('aria-label="Dogmatiq"');
		expect(html).toContain('fill="currentColor"');
	});

	it("keeps its proportions", () => {
		const html = renderToStaticMarkup(<DogmatiqWordmark width={1036} />);

		expect(html).toContain('width="1036"');
		expect(html).toContain('height="252"');
	});

	it("takes a different accessible name", () => {
		const html = renderToStaticMarkup(
			<DogmatiqWordmark aria-label="Dogmatiq home" />,
		);

		expect(html).toContain('aria-label="Dogmatiq home"');
	});
});

describe("DogmatiqLockup", () => {
	it("follows the brand guide's measurements", () => {
		const { rule, name } = parts(<DogmatiqLockup name="example" />);

		expect(rule.props.style.marginInline).toBeCloseTo(4.6, 1);
		expect(rule.props.style.width).toBe(1);
		expect(rule.props.style.height).toBeCloseTo(19.2, 1);
		expect(name.props.style.fontSize).toBeCloseTo(13.3, 1);
		expect(name.props.style.fontWeight).toBe(300);
	});

	it("never draws the rule thinner than one pixel", () => {
		const { rule } = parts(<DogmatiqLockup name="example" width={64} />);

		expect(rule.props.style.width).toBe(1);
	});

	it("thickens the rule with the wordmark", () => {
		const { rule } = parts(<DogmatiqLockup name="example" width={1036} />);

		// 0.04 x-heights, and the x-height is 120 pixels at this width.
		expect(rule.props.style.width).toBeCloseTo(4.8);
	});

	it("puts the bottom of the rule level with the bottom of the q", () => {
		const { wordmark, rule } = parts(
			<DogmatiqLockup name="example" width={1036} />,
		);

		// One pixel is one view box unit at this width. The q goes 64 units
		// below the baseline, and the view box 66.
		expect(rule.props.style.verticalAlign).toBe(-64);
		expect(wordmark.props.style.verticalAlign).toBe(-66);
	});

	it("uses the colors of the tokens", () => {
		const { rule, name } = parts(<DogmatiqLockup name="example" />);

		expect(rule.props.style.backgroundColor).toBe("var(--dq-color-line)");
		expect(name.props.style.color).toBe("var(--dq-color-foreground-subtle)");
	});

	it("reads as Dogmatiq followed by the name, without the rule", () => {
		const html = renderToStaticMarkup(<DogmatiqLockup name="example" />);

		expect(html).toContain('aria-label="Dogmatiq"');
		expect(html).toContain('aria-hidden="true"');
		expect(html).toMatch(/> <\/span>example<\/span>/);
	});
});
