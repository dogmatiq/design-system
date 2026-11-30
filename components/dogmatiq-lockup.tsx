import type { ComponentProps, CSSProperties } from "react";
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

/*
 * The brand guide measures the lockup in x-heights of the wordmark. The
 * lockup's font size is one x-height, so 1em is one x-height in the classes
 * below. The wordmark's view box is 1036 units wide and its x-height is 120
 * units, so the x-height is 120/1036 of the wordmark's width.
 *
 * Each part is aligned to the baseline of the name with vertical-align, so
 * the baselines of the wordmark and the name are level whatever the font's
 * metrics.
 */
const classes = {
	lockup:
		"inline-block whitespace-nowrap leading-0 text-[length:calc(var(--dq-wordmark-width)*120/1036)]",

	// Tailwind makes every <svg> a block, so it's put back in line. Its view
	// box is 252 units tall, and its bottom is 66 units below the baseline.
	wordmark: "inline-block h-[calc(252em/120)] align-[calc(-66em/120)]",

	// From the top of the d to the bottom of the q, 2.07 x-heights tall, 0.04
	// thick but never thinner than a pixel, with 0.5 on each side. Its bottom
	// is level with the bottom of the q, 64 units below the baseline.
	rule: "inline-block mx-[0.5em] h-[calc(248em/120)] w-[max(1px,0.04em)] bg-line align-[calc(-64em/120)]",

	// So that capital letters would be one x-height tall.
	name: "font-sans text-[1.43em] leading-none font-light text-foreground-subtle",

	// A space, so that it reads as two words but isn't seen.
	space: "text-[length:0]",
};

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
	className,
	style,
	...props
}: DogmatiqLockupProps) {
	return (
		<span
			className={className ? `${classes.lockup} ${className}` : classes.lockup}
			style={{ "--dq-wordmark-width": `${width}px`, ...style } as CSSProperties}
			{...props}
		>
			<DogmatiqWordmark className={classes.wordmark} />
			<span aria-hidden="true" className={classes.rule} />
			<span className={classes.name}>
				<span className={classes.space}> </span>
				{name}
			</span>
		</span>
	);
}
