import type { ComponentProps } from "react";
import { type ButtonVariant, buttonClasses } from "./button.js";

/**
 * The variants of Link, each drawn as the Button variant of the same name.
 *
 * - `primary` is a link, such as "Go to checkout", to the place that the reader
 *   came to the page or modal dialog to go to. A page or a modal dialog has at
 *   most one.
 * - `secondary` is a link, such as "Back to the cart", to a place that the
 *   reader may go to instead of the primary one.
 * - `tertiary` is a link, such as "Continue shopping", to a place that the
 *   reader can ignore without losing anything. It has no border until the
 *   pointer is over it.
 */
export type LinkVariant = Exclude<ButtonVariant, "danger">;

export interface LinkProps extends ComponentProps<"a"> {
	/**
	 * Which variant of link this is. Without one, the link is plain text.
	 */
	variant?: LinkVariant;

	/**
	 * Classes to add to the link, for how it fits into the page.
	 */
	className?: string;
}

/**
 * Link takes the reader to another page, or to another place on the same page.
 * A control that does something on the page instead is a Button. Choose between
 * them by what the control does, and choose its look last, with `variant`.
 *
 * Without a `variant`, a Link is an `a` element in the accent color, and it is
 * underlined only while the pointer is over it. It is for a link that stands on
 * its own, such as a list item or a heading. To link from within a sentence,
 * use InlineLink.
 *
 * ```tsx
 * <li>
 *   <Link href="/docs">Documentation</Link>
 * </li>
 * ```
 *
 * With a `variant`, a Link is drawn as a Button of the same variant, in the
 * same size, for a link that sits among other controls.
 *
 * ```tsx
 * <Link variant="primary" href="/checkout">
 *   Go to checkout
 * </Link>
 * ```
 *
 * For a link, such as "Explore", from a page that introduces something into the
 * thing itself, use StartLink.
 *
 * A page has at most one `primary` look, counting StartLink and the `primary`
 * variant of Button, because it marks the main thing to do on the page. A modal
 * dialog counts on its own, because the reader can't act on the page behind it
 * while it is open.
 *
 * Besides `variant` and `className`, a Link takes the props of an `a` element,
 * such as `href`.
 */
export function Link({ variant, className, children, ...rest }: LinkProps) {
	if (variant === undefined) {
		return (
			<a
				{...rest}
				className={`text-accent underline-offset-[0.1em] hover:underline hover:decoration-2 ${className ?? ""}`}
			>
				{children}
			</a>
		);
	}

	return (
		<a {...rest} className={`${buttonClasses(variant)} ${className ?? ""}`}>
			{children}
		</a>
	);
}
