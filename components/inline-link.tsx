import type { ComponentProps } from "react";

export interface InlineLinkProps extends ComponentProps<"a"> {
	/**
	 * Classes to add to the link, for how it fits into the page.
	 */
	className?: string;
}

/**
 * InlineLink takes the reader to another page, or to another place on the same
 * page, from within a sentence. It is an `a` element in the accent color. Its
 * underline is always there, so that its color isn't the only thing that sets
 * it apart from the text around it. The underline is thin, and thicker while
 * the pointer is over the link.
 *
 * ```tsx
 * <p>
 *   Read the <InlineLink href="/docs">documentation</InlineLink>.
 * </p>
 * ```
 *
 * Besides `className`, an InlineLink takes the props of an `a` element, such as
 * `href`.
 */
export function InlineLink({ className, children, ...rest }: InlineLinkProps) {
	return (
		<a
			{...rest}
			className={`text-accent underline decoration-1 underline-offset-[0.1em] hover:decoration-2 ${className ?? ""}`}
		>
			{children}
		</a>
	);
}
