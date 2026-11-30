import type { ComponentProps } from "react";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

export interface DogmatiqLockupProps
	extends Omit<ComponentProps<"span">, "children"> {
	/**
	 * The name of the product or repository, written exactly as it is written
	 * elsewhere: lower case for a repository, and without "The".
	 */
	name: string;
}

/*
 * The brand guide measures the lockup in x-heights of the wordmark, and sets
 * the name at 1.43 x-heights. The name is at the font size, so 1em is 1.43
 * x-heights, and an x-height is 1em/1.43. The wordmark's x-height is 120 view
 * box units, so 1em is 171.6 units.
 *
 * Each part sits on the baseline of the name, so the baselines of the wordmark
 * and the name are level whatever the font's metrics.
 */
const classes = {
	lockup: "inline-block whitespace-nowrap leading-none",

	// From the top of the d to the bottom of the q, 248 units, which is 2.07
	// x-heights. It's 0.04 x-heights thick but never thinner than a pixel, with
	// 0.5 x-heights on each side. Its bottom is level with the bottom of the q,
	// 64 units below the baseline.
	rule: "inline-block mx-[calc(0.5em/1.43)] h-[calc(248em/171.6)] w-[max(1px,calc(0.04em/1.43))] bg-line align-[calc(-64em/171.6)]",

	name: "font-sans font-light text-foreground-subtle",

	// A space, so that it reads as two words but isn't seen.
	space: "text-[length:0]",
};

/**
 * The Dogmatiq wordmark, a thin rule and the name of a product or repository,
 * drawn from the measurements in the brand guide.
 *
 * It's sized from the font size, as the wordmark is, so a class such as
 * "text-sm" or "text-sm md:text-base" sizes it. The name is at the font size,
 * and the wordmark is the same size as a DogmatiqWordmark beside it.
 *
 * The wordmark is in the color of the text around it, the name is in
 * --dq-color-foreground-subtle and the rule is in --dq-color-line. Keep one
 * x-height clear around the whole lockup, which is about half its height.
 *
 * It reads as "Dogmatiq" followed by the name.
 */
export function DogmatiqLockup({
	name,
	className,
	...props
}: DogmatiqLockupProps) {
	return (
		<span
			className={className ? `${classes.lockup} ${className}` : classes.lockup}
			{...props}
		>
			<DogmatiqWordmark />
			<span aria-hidden="true" className={classes.rule} />
			<span className={classes.name}>
				<span className={classes.space}> </span>
				{name}
			</span>
		</span>
	);
}
