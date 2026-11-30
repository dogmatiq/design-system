import type { ComponentProps } from "react";
import { wordmark } from "../logos/wordmark.js";

export type DogmatiqWordmarkProps = Omit<
	ComponentProps<"svg">,
	"width" | "height" | "viewBox"
>;

/**
 * The Dogmatiq wordmark, the word "dogmatiq", which is Dogmatiq's logo.
 *
 * Size it by its height, with a class such as "h-6" or "h-4 md:h-6", and its
 * width follows. It's 20 pixels tall unless a class says otherwise, which is
 * about 80 pixels wide. It's never less than 16 pixels tall, about 64 pixels
 * wide, which is the smallest that the brand guide allows.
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
	const classes = "w-auto min-h-4 shrink-0";

	return (
		<svg
			role="img"
			aria-label="Dogmatiq"
			viewBox={wordmark.viewBox.join(" ")}
			// An attribute rather than a class, so that any height class
			// overrides it.
			height={20}
			className={className ? `${classes} ${className}` : classes}
			{...props}
		>
			<path fill="currentColor" d={wordmark.path} />
		</svg>
	);
}
