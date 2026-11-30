/**
 * Checks the wordmark and the lockup: that the Tailwind theme generates every
 * class that they use, and that their measurements agree with the wordmark's
 * geometry and with the brand guide.
 */

import { compile } from "@tailwindcss/node";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { wordmark } from "../logos/wordmark.js";
import { DogmatiqLockup } from "./dogmatiq-lockup.js";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

/** Returns the class attribute of each element in some HTML, in order. */
function classLists(html: string): string[] {
	return Array.from(html.matchAll(/class="([^"]*)"/g), ([, list]) => list);
}

const standalone = renderToStaticMarkup(<DogmatiqWordmark />);
const lockup = renderToStaticMarkup(<DogmatiqLockup name="example" />);
const [wordmarkClasses] = classLists(standalone);
const [, lockupWordmarkClasses, ruleClasses, nameClasses] = classLists(lockup);

// 1em is the name's font size, which is 1.43 x-heights, in view box units.
const [, y, , h] = wordmark.viewBox;
const { xHeight, ascender, descender } = wordmark;
const em = 1.43 * xHeight;

describe("the components", () => {
	it("use only classes that the Tailwind theme generates", async () => {
		const base = new URL("../tokens/", import.meta.url).pathname;
		const tailwind = await compile(
			'@import "tailwindcss";\n@import "./tailwind.css";',
			{ base, onDependency: () => {} },
		);

		// build() adds to what it built before, so a class that Tailwind
		// recognizes changes its output.
		let css = tailwind.build([]);
		const names = new Set(
			classLists(standalone + lockup)
				.flatMap((list) => list.split(/\s+/))
				.filter(Boolean),
		);
		const unknown = [...names].filter((name) => {
			const next = tailwind.build([name]);
			const same = next === css;
			css = next;
			return same;
		});

		expect(unknown).toEqual([]);
	});
});

describe("DogmatiqWordmark", () => {
	it("is an image named Dogmatiq, in the color of the text around it", () => {
		expect(standalone).toContain('role="img"');
		expect(standalone).toContain('aria-label="Dogmatiq"');
		expect(standalone).toContain('fill="currentColor"');
	});

	it("is sized from the font size, on the baseline", () => {
		expect(em).toBeCloseTo(171.6);
		expect(wordmarkClasses).toContain(`h-[calc(${h}em/${em})]`);
		expect(wordmarkClasses).toContain("w-auto");
		expect(wordmarkClasses).toContain(`align-[calc(-${h + y}em/${em})]`);
	});

	it("is never shorter than the brand guide's minimum", () => {
		// The guide's minimum is 64 pixels wide, which is 15.6 pixels tall.
		expect((64 * h) / wordmark.viewBox[2]).toBeLessThan(16);
		expect(wordmarkClasses).toContain("min-h-4");
	});

	it("takes a different accessible name", () => {
		const html = renderToStaticMarkup(
			<DogmatiqWordmark aria-label="Dogmatiq home" />,
		);

		expect(html).toContain('aria-label="Dogmatiq home"');
	});
});

describe("DogmatiqLockup", () => {
	it("has the same wordmark as DogmatiqWordmark", () => {
		expect(lockupWordmarkClasses).toBe(wordmarkClasses);
	});

	it("runs the rule from the top of the d to the bottom of the q", () => {
		// The guide gives it as 2.07 x-heights.
		expect((ascender + descender) / xHeight).toBeCloseTo(2.07, 2);

		expect(ruleClasses).toContain(`h-[calc(${ascender + descender}em/${em})]`);
		expect(ruleClasses).toContain(`align-[calc(-${descender}em/${em})]`);
	});

	it("follows the brand guide's other measurements", () => {
		expect(ruleClasses).toContain("mx-[calc(0.5em/1.43)]");
		expect(ruleClasses).toContain("w-[max(1px,calc(0.04em/1.43))]");
		expect(nameClasses).toContain("font-light");
		expect(nameClasses).not.toMatch(/\btext-(xs|sm|base|lg|\[)/);
	});

	it("uses the colors of the tokens", () => {
		expect(ruleClasses).toContain("bg-line");
		expect(nameClasses).toContain("text-foreground-subtle");
	});

	it("reads as Dogmatiq followed by the name, without the rule", () => {
		expect(lockup).toContain('aria-label="Dogmatiq"');
		expect(lockup).toContain('aria-hidden="true"');
		expect(lockup).toMatch(/> <\/span>example<\/span>/);
	});
});
