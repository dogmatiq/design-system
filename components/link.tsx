import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { type ButtonVariant, buttonClasses } from "./button.js";

/**
 * The kinds of link that are drawn as a Button of the same name.
 *
 * - `primary` is for the main thing to do on a page, when that is going to
 *   another page, such as "Explore". It ends in an arrow. A page has at most
 *   one.
 * - `secondary` is for the other places to go from the same page, when the link
 *   sits among other controls, such as "Cancel" beside "Save".
 * - `tertiary` is for the least important places to go from the same page. It
 *   has no border until the pointer is over it.
 */
export type LinkVariant = Exclude<ButtonVariant, "danger">;

export interface LinkProps extends ComponentProps<"a"> {
	/**
	 * Which kind of link this is. Without one, the link is plain text.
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
 * With a `variant`, a Link is drawn as a Button of the same kind, in the same
 * size, for a link that sits among other controls.
 *
 * ```tsx
 * <Link variant="primary" href="/clusters">
 *   Explore
 * </Link>
 * ```
 *
 * The `primary` kind ends in an arrow, which shows that the control goes to
 * another page. A page has at most one `primary` look, counting the `primary`
 * kind of Button, because it marks the main thing to do on the page.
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
			{variant === "primary" && (
				<ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
			)}
		</a>
	);
}
