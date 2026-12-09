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
 * StartLink takes the reader from a page that introduces something into the
 * thing itself, such as "Explore" or "Start now".
 *
 * ```tsx
 * <StartLink href="/applications">Explore</StartLink>
 * ```
 *
 * It is drawn as the `primary` kind of Link, with an arrow after its text, and
 * it counts as the one `primary` look that a page has.
 *
 * For a link partway through something, such as "Go to checkout", use Link with
 * `variant="primary"`.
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
