import type { ComponentProps } from "react";

/**
 * The variants of Button.
 *
 * - `primary` is the action, such as "Place order", that the reader came to the
 *   page or modal dialog to take. A page or a modal dialog has at most one.
 * - `secondary` is an action, such as "Save for later", that the reader may
 *   take instead of the primary one.
 * - `tertiary` is an action, such as "Add a gift note", that the reader can
 *   ignore without losing anything. It has no border until the pointer is over
 *   it.
 * - `danger` is for something that can't be undone, such as a deletion.
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";

export interface ButtonProps extends ComponentProps<"button"> {
	/**
	 * Which variant of button this is.
	 */
	variant: ButtonVariant;

	/**
	 * Classes to add to the button, for how it fits into the page, such as its
	 * width.
	 */
	className?: string;
}

// Each variant's full class names are written out, so that Tailwind finds them.
// The hover classes are for any control that isn't disabled, and not only for
// a `button`, because Link draws the same variants.
const variants: Record<ButtonVariant, string> = {
	primary:
		"border-transparent bg-accent text-surface font-semibold not-disabled:hover:bg-[color-mix(in_srgb,var(--dq-color-accent)_85%,var(--dq-color-foreground))]",
	secondary:
		"border-line-subtle not-disabled:hover:border-line not-disabled:hover:bg-surface-raised",
	tertiary: "border-transparent not-disabled:hover:border-line",
	danger:
		"border-transparent bg-critical-tint text-critical font-semibold not-disabled:hover:border-critical",
};

/**
 * buttonClasses returns the classes that draw a control as a Button of the
 * given variant. Button and Link both use them, so that a Link of a variant
 * looks the same as a Button of that variant.
 */
export function buttonClasses(variant: ButtonVariant): string {
	return `inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm disabled:opacity-50 ${variants[variant]}`;
}

/**
 * Button is a control that does something on the page when it is pressed, such
 * as sending a form. A control that goes to another page is a Link instead.
 * Choose between them by what the control does, and choose its look last, with
 * `variant`. A Link can take the looks of a Button.
 *
 * ```tsx
 * <Button variant="primary">Place order</Button>
 * ```
 *
 * A Button has four variants, which `variant` chooses: `primary`,
 * `secondary`, `tertiary` and `danger`. All four are the same size, so that
 * they sit side by side without one looking larger.
 *
 * A page has at most one `primary` look, counting StartLink and the `primary`
 * variant of Link, because it marks the main thing to do on the page. A modal
 * dialog counts on its own, because the reader can't act on the page behind it
 * while it is open.
 *
 * A disabled button is paler, and doesn't change when the pointer is over it.
 *
 * Besides `variant`, a Button takes the props of a `button` element, such as
 * `type`, `disabled` and `onClick`. Like a `button` element, it sends the form
 * that it is in, unless its `type` is `"button"`.
 */
export function Button({ variant, className, children, ...rest }: ButtonProps) {
	return (
		<button
			{...rest}
			className={`${buttonClasses(variant)} ${className ?? ""}`}
		>
			{children}
		</button>
	);
}
