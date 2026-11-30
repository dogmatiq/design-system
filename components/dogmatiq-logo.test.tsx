/**
 * Checks the wordmark and the lockup: that the Tailwind theme generates every
 * class that they use, and that the lockup's measurements agree with the
 * wordmark's geometry and with the brand guide.
 */

import { compile } from "@tailwindcss/node";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { wordmark } from "../logos/wordmark.js";
import { DogmatiqLockup } from "./dogmatiq-lockup.js";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

/** Returns every class in some HTML, once each. */
function classesOf(html: string): string[] {
	const lists = Array.from(html.matchAll(/class="([^"]*)"/g), ([, list]) =>
		list.split(/\s+/),
	);
	return [...new Set(lists.flat())];
}

const lockup = renderToStaticMarkup(<DogmatiqLockup name="example" />);
const [lockupClasses, wordmarkClasses, ruleClasses, nameClasses] = Array.from(
	lockup.matchAll(/class="([^"]*)"/g),
	([, list]) => list,
);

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
		const unknown = classesOf(
			lockup + renderToStaticMarkup(<DogmatiqWordmark />),
		).filter((name) => {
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
		const html = renderToStaticMarkup(<DogmatiqWordmark />);

		expect(html).toContain('role="img"');
		expect(html).toContain('aria-label="Dogmatiq"');
		expect(html).toContain('fill="currentColor"');
	});

	it("is 20 pixels tall unless a class says otherwise", () => {
		const html = renderToStaticMarkup(<DogmatiqWordmark />);

		// An attribute, not a class, so that a height class overrides it.
		expect(html).toContain('height="20"');
		expect(html).toContain("w-auto");
	});

	it("is never shorter than the brand guide's minimum", () => {
		const html = renderToStaticMarkup(<DogmatiqWordmark className="h-2" />);

		// The guide's minimum is 64 pixels wide, which is 15.6 pixels tall.
		expect((64 * wordmark.viewBox[3]) / wordmark.viewBox[2]).toBeLessThan(16);
		expect(html).toContain("min-h-4");
	});

	it("takes a different accessible name", () => {
		const html = renderToStaticMarkup(
			<DogmatiqWordmark aria-label="Dogmatiq home" />,
		);

		expect(html).toContain('aria-label="Dogmatiq home"');
	});
});

describe("DogmatiqLockup", () => {
	// The lockup's font size is one x-height, so its classes measure in em.
	const [, y, w, h] = wordmark.viewBox;
	const { xHeight, ascender, descender } = wordmark;

	it("sets its font size to one x-height of the wordmark", () => {
		expect(lockupClasses).toContain(
			`text-[length:calc(var(--dq-wordmark-width)*${xHeight}/${w})]`,
		);
	});

	it("puts the wordmark's baseline on the name's", () => {
		expect(wordmarkClasses).toContain(`h-[calc(${h}em/${xHeight})]`);
		expect(wordmarkClasses).toContain(`align-[calc(-${h + y}em/${xHeight})]`);
	});

	it("runs the rule from the top of the d to the bottom of the q", () => {
		expect(ruleClasses).toContain(
			`h-[calc(${ascender + descender}em/${xHeight})]`,
		);
		expect(ruleClasses).toContain(`align-[calc(-${descender}em/${xHeight})]`);
	});

	it("follows the brand guide's other measurements", () => {
		// The rule is 2.07 x-heights tall.
		expect((ascender + descender) / xHeight).toBeCloseTo(2.07, 2);

		expect(ruleClasses).toContain("mx-[0.5em]");
		expect(ruleClasses).toContain("w-[max(1px,0.04em)]");
		expect(nameClasses).toContain("text-[1.43em]");
		expect(nameClasses).toContain("font-light");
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
