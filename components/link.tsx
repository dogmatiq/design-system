import type { ComponentProps } from "react";

export interface LinkProps extends ComponentProps<"a"> {
	/**
	 * Classes to add to the link, for how it fits into the page.
	 */
	className?: string;
}

/**
 * Link takes the reader to another page, or to another place on the same page.
 * It is for a link that stands on its own, such as a list item or a heading. It
 * is an `a` element in the accent color, and it is underlined only while the
 * pointer is over it. To link from within a sentence, use InlineLink.
 *
 * ```tsx
 * <li>
 *   <Link href="/docs">Documentation</Link>
 * </li>
 * ```
 *
 * Besides `className`, a Link takes the props of an `a` element, such as
 * `href`.
 */
export function Link({ className, children, ...rest }: LinkProps) {
	return (
		<a
			{...rest}
			className={`text-accent underline-offset-[0.1em] hover:underline hover:decoration-2 ${className ?? ""}`}
		>
			{children}
		</a>
	);
}
