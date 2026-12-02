import { type ReactNode, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

export interface FloatingLayerProps {
	/**
	 * The element that the content floats above or below, which is called the
	 * anchor.
	 */
	anchor: HTMLElement;

	children?: ReactNode;
}

/**
 * FloatingLayer floats content above the rest of the page, next to an element
 * that is called the anchor, such as a tooltip next to the element that it
 * describes.
 *
 * Pass the anchor element in `anchor`:
 *
 * ```tsx
 * {shown && (
 *   <FloatingLayer anchor={element}>
 *     <FloatingSurface className="px-3 py-2 text-sm">{content}</FloatingSurface>
 *   </FloatingLayer>
 * )}
 * ```
 *
 * The content is centered above the anchor, or below it if there's no room
 * above, with a gap between them, and stays inside the left and right edges of
 * the window. Once the anchor has scrolled out of view, the content is hidden,
 * and can't be focused or pressed, though it's still rendered.
 *
 * When the Tab key is pressed, the focus moves from the anchor to the first
 * focusable element in the content, and from the last one on to whatever comes
 * after the anchor.
 *
 * The component that uses FloatingLayer decides when the content appears and
 * closes, and how wide it is.
 */
export function FloatingLayer({ anchor, children }: FloatingLayerProps) {
	return (
		// Everything outside an open modal dialog can't be pointed at or pressed,
		// so content for an element in one has to be drawn inside it.
		<Portal into={anchor.closest("dialog") ?? document.body}>
			<Popover anchor={anchor}>{children}</Popover>
		</Portal>
	);
}

/**
 * Draws its children inside another element. It's a component, not a call to
 * createPortal in FloatingLayer, because the tool that builds the Storybook
 * docs recognizes a component only if it returns JSX.
 */
function Portal({ into, children }: { into: Element; children: ReactNode }) {
	return createPortal(children, into);
}

/**
 * The classes of the element that FloatingLayer draws: those of a browser
 * popover with the browser's own look taken away, and those that place it.
 *
 * A popover is drawn in the top layer, above everything else on the page, so no
 * ancestor of the anchor clips it. The placing is CSS anchor positioning, which
 * is done by the browser, so the content follows the anchor with no script. By
 * published compatibility data, moving the focus with the Tab key from the
 * anchor needs Chrome 137, Firefox 144 or Safari 26, the placing needs Firefox
 * 147, and the hiding needs Safari 26.2.
 */
const popoverClasses = [
	// The browser draws a popover in the middle of the page, with a border and
	// padding, and clips what's in it. Where there are no popovers, "fixed z-50"
	// draws it over most of the page, which other things can still cover.
	"fixed z-50 inset-auto m-2 overflow-visible border-0 bg-transparent p-0",
	// With the element named as its source, the browser places the popover above
	// it, or below it if there's no room above, and hides it once the element is
	// out of view.
	"[position-area:top] [position-try-fallbacks:flip-block] [position-visibility:anchors-visible]",
	"transition-opacity duration-150 starting:opacity-0 motion-reduce:transition-none",
].join(" ");

function Popover({ anchor, children }: FloatingLayerProps) {
	const ref = useRef<HTMLDivElement>(null);

	// Naming the anchor as the popover's source has the browser place it beside
	// the anchor, and put it after the anchor in the order that the Tab key moves
	// the focus.
	useLayoutEffect(() => {
		const element = ref.current;
		// A browser without popovers draws the content as it is.
		element?.showPopover?.({ source: anchor });
		return () => element?.hidePopover?.();
	}, [anchor]);

	// The browser hides the popover while its anchor is scrolled out of view, but
	// the popover can still be focused and pressed. Making it inert while the
	// anchor is out of view prevents that. The observer reports whether any part
	// of the anchor is in view, taking account of the scrolling boxes around it.
	useLayoutEffect(() => {
		const element = ref.current;
		if (!element) return;
		const observer = new IntersectionObserver(([entry]) => {
			element.inert = !entry?.isIntersecting;
		});
		observer.observe(anchor);
		return () => observer.disconnect();
	}, [anchor]);

	return (
		<div ref={ref} popover="manual" className={popoverClasses}>
			{children}
		</div>
	);
}
