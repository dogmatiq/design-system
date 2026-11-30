import type { ComponentProps } from "react";
import { wordmark } from "../logos/wordmark.js";

export type DogmatiqWordmarkProps = Omit<
	ComponentProps<"svg">,
	"width" | "height" | "viewBox"
>;

/*
 * The wordmark is sized from the font size, as the lockup is, so that the two
 * are the same size in the same place. 1em is the font size of the lockup's
 * name, which the brand guide sets at 1.43 x-heights. The x-height is 120 view
 * box units, so 1em is 171.6 units.
 *
 * Tailwind makes every <svg> a block, so it's put back in line, with its
 * baseline on the text's. The bottom of its view box is 66 units below its
 * baseline.
 */
const classes =
	"inline-block h-[calc(252em/171.6)] min-h-4 w-auto shrink-0 align-[calc(-66em/171.6)]";

/**
 * The Dogmatiq wordmark, the word "dogmatiq", which is Dogmatiq's logo.
 *
 * It's sized from the font size, like the text around it, so a class such as
 * "text-sm" or "text-sm md:text-base" sizes it. It sits on the baseline. At a
 * font size of 14 pixels it's about 21 pixels tall and 85 pixels wide. It's
 * never less than 16 pixels tall, about 64 pixels wide, which is the smallest
 * that the brand guide allows.
 *
 * It's drawn in the color of the text around it, so it follows the theme. Keep
 * one x-height clear on every side, which is about half its height.
 *
 * Its accessible name is "Dogmatiq". Pass `aria-label` to change it, such as
 * when it's the only content of a link to the home page.
 */
export function DogmatiqWordmark({
	className,
	...props
}: DogmatiqWordmarkProps) {
	return (
		<svg
			role="img"
			aria-label="Dogmatiq"
			viewBox={wordmark.viewBox.join(" ")}
			className={className ? `${classes} ${className}` : classes}
			{...props}
		>
			<path fill="currentColor" d={wordmark.path} />
		</svg>
	);
}
