import type { ComponentProps } from "react";

export interface FloatingSurfaceProps extends ComponentProps<"div"> {
	/**
	 * Classes to add to the surface, such as its padding and text size.
	 */
	className?: string;
}

/**
 * FloatingSurface is the surface of content that floats above a page, such as a
 * tooltip. It separates that content from the page beneath it.
 *
 * It doesn't make content float. Put it around content that you place above
 * the page yourself, such as the content of a popover.
 *
 * FloatingSurface doesn't set any padding or a text size. Pass them in
 * `className`:
 *
 * ```tsx
 * <FloatingSurface className="px-3 py-2 text-sm">{content}</FloatingSurface>
 * ```
 *
 * Any other props are passed to the `div` that draws the surface, such as `id`
 * and `role`.
 *
 * Don't use it for a modal dialog, which blocks the rest of the page while it's
 * open, or for a card that is part of the page's content and doesn't float
 * above it.
 */
export function FloatingSurface({
	className,
	children,
	...rest
}: FloatingSurfaceProps) {
	return (
		<div
			{...rest}
			// The border marks the edge of the surface where it floats over a card of
			// the same color. The shadow separates it from text beneath it, in dark
			// mode as well as light.
			className={`bg-surface-raised text-foreground border border-line-subtle rounded-lg shadow-raised ${className ?? ""}`}
		>
			{children}
		</div>
	);
}
