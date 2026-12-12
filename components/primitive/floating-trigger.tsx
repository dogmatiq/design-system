import {
	type ElementProps,
	useClick,
	useDismiss,
	useFloating,
	useFocus,
	useHover,
	useInteractions,
} from "@floating-ui/react";
import {
	type FocusEvent,
	type PointerEvent,
	type ReactElement,
	type ReactNode,
	type Ref,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { FloatingLayer } from "./floating-layer.js";

/** How long, in milliseconds, the mouse pointer stays over the anchor before the content opens. */
const openDelay = 700;

/**
 * How long, in milliseconds, content stays after the mouse leaves, so that the
 * mouse can cross from the anchor to the content.
 */
const closeDelay = 300;

/**
 * How long, in milliseconds, after content closes that other content still
 * opens without waiting.
 */
const followDelay = 300;

/** Closes the content that is open now. It's undefined while none is open. */
let closeCurrentContent: (() => void) | undefined;

/** When content last closed, in milliseconds since the epoch. */
let closedAt = Number.NEGATIVE_INFINITY;

/**
 * The props that FloatingTrigger gives to its anchor, which are event handlers
 * and a `ref`. The anchor has to pass them on to the DOM element that it draws.
 */
export type FloatingTriggerAnchorProps = Record<string, unknown>;

export interface FloatingTriggerProps {
	/**
	 * The content to float beside the anchor, from when it opens until it
	 * closes.
	 */
	content: ReactNode;

	/**
	 * Returns the anchor, which is the element that the content appears beside.
	 * It receives `open`, which is true while the content is open, and
	 * `getProps`, which returns the props to put on the DOM element that the
	 * anchor draws.
	 *
	 * If the anchor has props of its own, such as event handlers or a `ref`, pass
	 * them to `getProps`, which returns them together with the props that
	 * FloatingTrigger needs. When both have a handler for the same event, both
	 * handlers are called.
	 */
	children: (state: {
		open: boolean;
		getProps: (own?: FloatingTriggerAnchorProps) => FloatingTriggerAnchorProps;
	}) => ReactElement;
}

/**
 * FloatingTrigger floats content next to an element. That element is called the
 * anchor. The lists below say when the content opens and closes.
 *
 * ```tsx
 * <FloatingTrigger content={<FloatingSurface>Content</FloatingSurface>}>
 *   {({ getProps }) => <span {...getProps()}>Element</span>}
 * </FloatingTrigger>
 * ```
 *
 * The content opens when:
 *
 * - the mouse pointer stays over the anchor for a moment,
 * - the anchor is focused with the keyboard, or
 * - the anchor is tapped with a finger or pen.
 *
 * It closes when:
 *
 * - the mouse pointer leaves both the anchor and the content,
 * - the anchor is pressed with the mouse, or tapped again,
 * - something outside the anchor and the content is pressed,
 * - something outside them is focused, or
 * - **Escape** is pressed.
 *
 * Opening content closes the content of any other FloatingTrigger, so only one
 * is open at a time.
 */
export function FloatingTrigger({ content, children }: FloatingTriggerProps) {
	const [open, setOpen] = useState(false);

	// The rules for when the content opens and closes come from Floating UI's
	// hooks, which are used below. FloatingLayer places the content.
	// useFloating also works out where to put it, but that result isn't used.
	const { refs, context, elements } = useFloating({
		open,
		onOpenChange: setOpen,
	});

	// The anchor's own `ref`, which getProps is given with the anchor's own props.
	const ownRef = useRef<Ref<Element> | undefined>(undefined);

	// Tells useFloating which element the anchor draws, and passes the element
	// on to the anchor's own `ref`. This function has to stay the same between
	// renders. If it changed, React would call it with nothing and then with the
	// element on every render, and useFloating would update on each call.
	const setAnchor = useCallback(
		(element: Element | null) => {
			refs.setReference(element);
			const own = ownRef.current;
			if (typeof own === "function") {
				own(element);
			} else if (own) {
				own.current = element;
			}
		},
		[refs],
	);

	// Only one piece of content is open at a time. When this content opens, it
	// closes the current content, if there is any, and becomes the current
	// content. When this content closes, it records the time, so that content
	// that opens soon after doesn't have to wait.
	useEffect(() => {
		if (!open) {
			return;
		}
		closeCurrentContent?.();
		const close = () => setOpen(false);
		closeCurrentContent = close;
		return () => {
			if (closeCurrentContent === close) {
				closeCurrentContent = undefined;
			}
			closedAt = Date.now();
		};
	}, [open]);

	// A modal dialog closes when Escape is pressed, unless the press is
	// prevented. Preventing it means that the press closes only the content, and
	// not the dialog that the content might be in. useDismiss stops the press from
	// reaching listeners on the document, so this listens earlier, in the capture
	// phase.
	useEffect(() => {
		if (!open) {
			return;
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
			}
		};
		document.addEventListener("keydown", onKeyDown, true);
		return () => document.removeEventListener("keydown", onKeyDown, true);
	}, [open]);

	// Opens after the mouse stays over the anchor for a moment, and closes after
	// it leaves. A finger can't hover. A pen can hover on some devices and not on
	// others, so a pen isn't treated like a mouse either. Both are left to the tap
	// below.
	const hover = useHover(context, {
		mouseOnly: true,
		delay: () => ({
			// Opening doesn't wait if other content is open, or closed a moment ago.
			open:
				closeCurrentContent !== undefined || Date.now() - closedAt < followDelay
					? 0
					: openDelay,
			close: closeDelay,
		}),
	});

	// Opens when the anchor is focused with the keyboard, and not by a click,
	// because a press on the anchor closes the content. It closes when the focus
	// moves from the anchor to something that isn't in the content.
	const focus = useFocus(context);

	// A tap opens the content, and a second tap closes it. The mouse is left out,
	// because it opens the content by hovering.
	const tap = useClick(context, { ignoreMouse: true, keyboardHandlers: false });

	// Closes on Escape, and on a press outside the anchor and the content.
	const dismiss = useDismiss(context);

	// A press with the mouse closes the content. The reason that it passes tells
	// useFocus not to open the content again because the press focused the
	// anchor.
	const press: ElementProps = {
		reference: {
			onPointerDown: (event: PointerEvent) => {
				if (event.pointerType === "mouse") {
					context.onOpenChange(false, event.nativeEvent, "reference-press");
				}
			},
		},
	};

	// Closes the content when the focus moves from inside it to something that
	// is outside both it and the anchor, such as when the Tab key is pressed.
	// The focus can also move to nothing, which happens when something that
	// can't be focused is pressed. That press is a press outside, which
	// useDismiss handles, so it needs no handling here.
	const focusOut: ElementProps = {
		floating: {
			onBlur: (event: FocusEvent) => {
				const next = event.relatedTarget;
				if (
					next instanceof Node &&
					!event.currentTarget.contains(next) &&
					!elements.domReference?.contains(next)
				) {
					context.onOpenChange(false, event.nativeEvent, "focus-out");
				}
			},
		},
	};

	const { getReferenceProps, getFloatingProps } = useInteractions([
		hover,
		focus,
		tap,
		dismiss,
		press,
		focusOut,
	]);

	const anchor = elements.domReference as HTMLElement | null;

	return (
		<>
			{children({
				open,
				getProps: (own) => {
					ownRef.current = own?.ref as Ref<Element> | undefined;
					return getReferenceProps({ ...own, ref: setAnchor });
				},
			})}
			{open && anchor && (
				<FloatingLayer anchor={anchor}>
					{/*
					 * getFloatingProps makes this element focusable. Pressing text
					 * in the content, or a button in Safari, focuses the nearest
					 * element around it that can be focused, which is this one. So
					 * the focus stays inside the content, and the content stays
					 * open.
					 */}
					<div ref={refs.setFloating} {...getFloatingProps()}>
						{content}
					</div>
				</FloatingLayer>
			)}
		</>
	);
}
