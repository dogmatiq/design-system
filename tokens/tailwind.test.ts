/**
 * Checks that the Tailwind theme agrees with the tokens.
 *
 * Nothing else reports these two mistakes, so without this test they could go
 * unnoticed until a page looked wrong:
 *
 * - The theme leaves out a token, so Tailwind has no class for it.
 * - The theme uses a token that doesn't exist, so the browser ignores the style
 *   that uses it.
 */

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Returns the CSS of a file in this directory, without its comments. */
function css(file: string): string {
	const url = new URL(file, import.meta.url);
	return readFileSync(url, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Returns the first group of each match of `pattern` in `text`. */
function matches(text: string, pattern: RegExp): string[] {
	return Array.from(text.matchAll(pattern), ([, group]) => group);
}

const theme = css("tailwind.css");

// The name of every token, such as "--dq-color-accent". Each is declared at the
// start of a line.
const tokens = matches(css("tokens.css"), /^\s*(--dq-[\w-]+):/gm);

describe("the Tailwind theme", () => {
	it("maps every color, font and shadow token", () => {
		const missing = tokens
			.filter((name) => /^--dq-(color|font|shadow)-/.test(name))
			.map((name) => `${name.replace("dq-", "")}: var(${name});`)
			.filter((mapping) => !theme.includes(mapping));

		expect(missing).toEqual([]);
	});

	it("uses only tokens that exist", () => {
		const unknown = matches(theme, /var\((--dq-[\w-]+)/g).filter(
			(name) => !tokens.includes(name),
		);

		expect(unknown).toEqual([]);
	});
});
