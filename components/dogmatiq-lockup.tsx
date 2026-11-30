import type { ComponentProps } from "react";
import { wordmark } from "../logos/wordmark.js";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

export interface DogmatiqLockupProps
	extends Omit<ComponentProps<"span">, "children"> {
	/**
	 * The name of the product or repository, written exactly as it is written
	 * elsewhere: lower case for a repository, and without "The".
	 */
	name: string;

	/**
	 * The width of the wordmark, in pixels, not of the whole lockup. It's 80
	 * unless you say otherwise, and it must be at least 64. Everything else is
	 * sized from it.
	 */
	width?: number;
}

/**
 * The Dogmatiq wordmark, a thin rule and the name of a product or repository,
 * drawn from the measurements in the brand guide.
 *
 * The wordmark is in the color of the text around it, the name is in
 * --dq-color-foreground-subtle and the rule is in --dq-color-line. Keep one
 * x-height clear around the whole lockup, which is 11.6% of the wordmark's
 * width.
 *
 * It reads as "Dogmatiq" followed by the name.
 */
export function DogmatiqLockup({
	name,
	width = 80,
	style,
	...props
}: DogmatiqLockupProps) {
	const [, y, w, h] = wordmark.viewBox;

	// The size of one view box unit, in pixels.
	const unit = width / w;

	// The brand guide's measurements are in x-heights.
	const x = wordmark.xHeight * unit;

	// How far below the baseline the bottom of the wordmark's SVG is. Its view
	// box goes a little below the bottom of the q.
	const svgDescent = (h + y) * unit;

	return (
		<span
			style={{
				display: "inline-block",
				whiteSpace: "nowrap",
				lineHeight: 0,
				...style,
			}}
			{...props}
		>
			{/*
			 * Each part is aligned to the baseline of the name, with
			 * vertical-align, so the baselines of the wordmark and the name are
			 * level whatever the font's metrics.
			 */}
			<DogmatiqWordmark width={width} style={{ verticalAlign: -svgDescent }} />
			<span
				aria-hidden="true"
				style={{
					display: "inline-block",
					// From the top of the d to the bottom of the q, 2.07 x-heights.
					height: (wordmark.ascender + wordmark.descender) * unit,
					width: Math.max(1, 0.04 * x),
					marginInline: 0.5 * x,
					verticalAlign: -wordmark.descender * unit,
					backgroundColor: "var(--dq-color-line)",
				}}
			/>
			<span
				style={{
					// So that capital letters would be one x-height tall.
					fontSize: 1.43 * x,
					lineHeight: 1,
					fontFamily: "var(--dq-font-sans)",
					fontWeight: 300,
					color: "var(--dq-color-foreground-subtle)",
				}}
			>
				{/* A space, so that it reads as two words but isn't seen. */}
				<span style={{ fontSize: 0 }}> </span>
				{name}
			</span>
		</span>
	);
}
