import type { ComponentProps } from "react";

/**
 * The kinds of button.
 *
 * - `primary` is for the main thing to do on a page, such as "Sign in".
 * - `secondary` is for the other things to do on the same page.
 * - `tertiary` is for the least important things to do on the same page, such
 *   as "Reset filters". It has no border until the pointer is over it.
 * - `danger` is for something that can't be undone, such as a deletion.
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";

export interface ButtonProps extends ComponentProps<"button"> {
	/**
	 * Which kind of button this is.
	 */
	variant: ButtonVariant;

	/**
	 * Classes to add to the button, for how it fits into the page, such as its
	 * width.
	 */
	className?: string;
}

// Each kind's full class names are written out, so that Tailwind finds them.
const variants: Record<ButtonVariant, string> = {
	primary:
		"border-transparent bg-accent text-surface font-semibold enabled:hover:bg-[color-mix(in_srgb,var(--dq-color-accent)_85%,var(--dq-color-foreground))]",
	secondary:
		"border-line-subtle enabled:hover:border-line enabled:hover:bg-surface-raised",
	tertiary: "border-transparent enabled:hover:border-line",
	danger:
		"border-transparent bg-critical-tint text-critical font-semibold enabled:hover:border-critical",
};

/**
 * Button is a control that does something when it is pressed, such as sending
 * a form. It comes in four kinds, which `variant` chooses: `primary`,
 * `secondary`, `tertiary` and `danger`.
 *
 * ```tsx
 * <Button variant="primary">Sign in</Button>
 * ```
 *
 * All four kinds are the same size, so that they sit side by side without one
 * looking larger. A disabled button is paler, and doesn't change when the
 * pointer is over it.
 *
 * Besides `variant`, a Button takes the props of a `button` element, such as
 * `type`, `disabled` and `onClick`. Like a `button` element, it sends the form
 * that it is in, unless its `type` is `"button"`.
 *
 * Don't use a Button to go to another page. Use a link.
 */
export function Button({ variant, className, children, ...rest }: ButtonProps) {
	return (
		<button
			{...rest}
			className={`inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm disabled:opacity-50 ${variants[variant]} ${className ?? ""}`}
		>
			{children}
		</button>
	);
}
