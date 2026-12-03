import type { ComponentProps } from "react";

/**
 * The kinds of attention that a card can ask for.
 *
 * - `accent` marks the card out, without saying that anything is wrong.
 * - `warning` is for something that may resolve on its own, such as messages
 *   that are failing to deliver.
 * - `critical` is the most serious, such as a failed check.
 */
export type CardTone = "accent" | "warning" | "critical";

export interface CardProps extends ComponentProps<"article"> {
	/**
	 * The kind of attention that the card asks for.
	 */
	tone?: CardTone;

	/**
	 * Classes to add to the card, for how it fits into the page, such as its
	 * width.
	 */
	className?: string;
}

// Each tone's full class names are written out, so that Tailwind finds them. A
// tone is an inset shadow, so that it adds to the card's shadow and to its
// outline as the target of a link, and doesn't replace them.
const tones: Record<CardTone, string> = {
	accent: "inset-shadow-[0_3px_0_var(--dq-color-accent)]",
	warning: "inset-shadow-[0_3px_0_var(--dq-color-warning)]",
	critical: "inset-shadow-[0_3px_0_var(--dq-color-critical)]",
};

/**
 * Card holds one group of related content and sets it apart from the rest of
 * the page. It is an `article` element.
 *
 * ```tsx
 * <Card>
 *   <p className="px-4 py-3">Some words on a card.</p>
 * </Card>
 * ```
 *
 * A card is raised off the page by a shadow. It has no padding, so its content
 * decides its own room and can run to the card's edge. Pad the content, as the
 * example does. Don't pad the card.
 *
 * A card clips its content to its rounded corners. Content inside it can be
 * positioned relative to it with `absolute`.
 *
 * A card with a `tone` asks for attention. It shows this as a line of that
 * color along its top edge.
 *
 * A card is outlined when its `id` is the URL's fragment. For example, the card
 * with `id="section"` is outlined at `#section`.
 *
 * A card is for content that makes sense on its own. Give it a name with
 * `aria-label`, or with `aria-labelledby` when a heading inside it names it.
 *
 * Besides `tone` and `className`, a Card takes the props of an `article`
 * element, such as `id`.
 */
export function Card({ tone, className, children, ...rest }: CardProps) {
	return (
		<article
			{...rest}
			className={`relative overflow-hidden rounded-xl bg-surface-raised shadow-raised target:ring-1 target:ring-line ${tone ? tones[tone] : ""} ${className ?? ""}`}
		>
			{children}
		</article>
	);
}
