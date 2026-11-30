import type { ComponentProps, CSSProperties } from "react";
import { wordmark } from "../logos/wordmark.js";

/** The narrowest that the wordmark may be, in pixels. */
export const minimumWordmarkWidth = 64;

export interface DogmatiqWordmarkProps
	extends Omit<ComponentProps<"svg">, "width" | "height" | "viewBox"> {
	/**
	 * The width of the wordmark, in pixels. It's 80 unless you say otherwise,
	 * and it must be at least 64, or the strokes get too thin. Its height
	 * follows from its width.
	 */
	width?: number;
}

/**
 * The Dogmatiq wordmark, the word "dogmatiq", which is Dogmatiq's logo.
 *
 * It's drawn in the color of the text around it, so it follows the theme. Keep
 * one x-height clear on every side, which is 11.6% of its width.
 *
 * Its accessible name is "Dogmatiq". Pass `aria-label` to change it, such as
 * when it's the only content of a link to the home page.
 */
export function DogmatiqWordmark({
	width = 80,
	className,
	style,
	...props
}: DogmatiqWordmarkProps) {
	const [, , w, h] = wordmark.viewBox;
	const classes = "aspect-[1036/252] h-auto w-(--dq-wordmark-width) shrink-0";

	return (
		<svg
			role="img"
			aria-label="Dogmatiq"
			viewBox={wordmark.viewBox.join(" ")}
			width={width}
			height={(width * h) / w}
			className={className ? `${classes} ${className}` : classes}
			style={{ "--dq-wordmark-width": `${width}px`, ...style } as CSSProperties}
			{...props}
		>
			<path fill="currentColor" d={wordmark.path} />
		</svg>
	);
}
