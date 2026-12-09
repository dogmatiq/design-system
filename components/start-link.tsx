import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { Link } from "./link.js";

export interface StartLinkProps extends ComponentProps<"a"> {
	/**
	 * Classes to add to the link, for how it fits into the page.
	 */
	className?: string;
}

/**
 * StartLink is a link, such as "Explore" or "Start now", that takes the reader
 * from a page that introduces something into the thing itself.
 *
 * ```tsx
 * <StartLink href="/applications">Explore</StartLink>
 * ```
 *
 * It is drawn as the `primary` variant of Link, with an arrow after its text,
 * and it counts as the one `primary` look that a page has.
 *
 * A link such as "Go to checkout" is partway through something, so use Link
 * with `variant="primary"` for it.
 *
 * Besides `className`, a StartLink takes the props of an `a` element, such as
 * `href`.
 */
export function StartLink({ children, ...rest }: StartLinkProps) {
	return (
		<Link {...rest} variant="primary">
			{children}
			<ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
		</Link>
	);
}
