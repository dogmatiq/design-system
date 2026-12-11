import {
	type FocusEvent,
	type MouseEvent,
	type PointerEvent,
	type ReactElement,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { FloatingLayer } from "./floating-layer.js";

/** How long, in milliseconds, the mouse pointer stays over the anchor before the content opens. */
const openDelay = 300;

/**
 * How long, in milliseconds, content stays after the mouse leaves, so that the
 * mouse can cross from the anchor to the content.
 */
const closeDelay = 200;

/**
 * How long, in milliseconds, after content closes that other content still
 * opens without waiting.
 */
const followDelay = 500;

/** Closes the content that is open. It's undefined while none is open. */
let closeOpen: (() => void) | undefined;

/** When content last closed, in milliseconds since the epoch. */
let closedAt = Number.NEGATIVE_INFINITY;

/**
 * The event handlers that FloatingTrigger gives to its anchor. The anchor has to
 * pass them on to the DOM element that it draws.
 */
export interface FloatingTriggerHandlers {
	onPointerEnter: (event: PointerEvent<HTMLElement>) => void;
	onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
	onPointerDown: (event: PointerEvent<HTMLElement>) => void;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onFocus: (event: FocusEvent<HTMLElement>) => void;
}

export interface FloatingTriggerProps {
	/**
	 * What floats beside the anchor while it's open.
	 */
	content: ReactNode;

	/**
	 * Returns the anchor, which is the element that the content appears beside.
	 * It receives `open`, which is true while the content is open, and `props`,
	 * which are the handlers to put on the anchor.
	 */
	children: (state: {
		open: boolean;
		props: FloatingTriggerHandlers;
	}) => ReactElement;
}

/**
 * Returns handlers that each call the anchor's own handler, if it has one, and
 * then FloatingTrigger's. Use it when the anchor sets handlers of its own, so
 * that FloatingTrigger's handlers don't replace them.
 */
export function chainHandlers(
	own: Partial<FloatingTriggerHandlers>,
	ours: FloatingTriggerHandlers,
): FloatingTriggerHandlers {
	return {
		onPointerEnter: (event) => {
			own.onPointerEnter?.(event);
			ours.onPointerEnter(event);
		},
		onPointerLeave: (event) => {
			own.onPointerLeave?.(event);
			ours.onPointerLeave(event);
		},
		onPointerDown: (event) => {
			own.onPointerDown?.(event);
			ours.onPointerDown(event);
		},
		onClick: (event) => {
			own.onClick?.(event);
			ours.onClick(event);
		},
		onFocus: (event) => {
			own.onFocus?.(event);
			ours.onFocus(event);
		},
	};
}

/**
 * FloatingTrigger floats content next to an element. That element is called the
 * anchor. The lists below say when the content opens and closes.
 *
 * ```tsx
 * <FloatingTrigger content={<FloatingSurface>Content</FloatingSurface>}>
 *   {({ props }) => <span {...props}>Element</span>}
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
 * - something outside them is focused, unless it's an element that the content
 *   is inside, such as a dialog, or
 * - **Escape** is pressed.
 *
 * When content opens, it closes any other content that a FloatingTrigger has
 * open.
 */
export function FloatingTrigger({ content, children }: FloatingTriggerProps) {
	// The anchor, while the content is open. It's undefined while the content is
	// closed.
	const [anchor, setAnchor] = useState<HTMLElement>();

	// The timer of the open or close that is waiting to happen.
	const timer = useRef<number>(undefined);

	// The element that holds the content, once it's open.
	const floating = useRef<HTMLDivElement>(null);

	// How the latest press on the anchor was made, which is "mouse", "pen" or
	// "touch". The click that follows a press doesn't say.
	const pressedWith = useRef<string>(undefined);

	/**
	 * Opens the content beside an anchor, or closes it if given none, after
	 * waiting for the given number of milliseconds.
	 */
	function show(element: HTMLElement | undefined, wait = 0) {
		window.clearTimeout(timer.current);

		// Opening doesn't wait if other content is open, or closed a moment ago.
		const soon = closeOpen !== undefined || Date.now() - closedAt < followDelay;

		timer.current = window.setTimeout(
			() => setAnchor(element),
			element && soon ? 0 : wait,
		);
	}

	// Cancels a waiting open or close when FloatingTrigger is removed.
	useEffect(() => () => window.clearTimeout(timer.current), []);

	// Only one piece of content is open at a time. When this content opens, it
	// closes the content that is open, and takes its place as the one that is
	// open. When this content closes, it records the time, so that other content
	// can open without waiting.
	useEffect(() => {
		if (!anchor) {
			return;
		}
		closeOpen?.();
		const close = () => setAnchor(undefined);
		closeOpen = close;
		return () => {
			if (closeOpen === close) {
				closeOpen = undefined;
			}
			closedAt = Date.now();
		};
	}, [anchor]);

	// While the content is open, listen to the whole page for the events that
	// close it.
	useEffect(() => {
		if (!anchor) {
			return;
		}

		// "keydown" is sent when a key is pressed. Pressing Escape closes the
		// content.
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				// A modal dialog closes when Escape is pressed, unless the press is
				// prevented. Preventing it means that the press closes only the
				// content, and not the dialog that the content might be in.
				event.preventDefault();
				setAnchor(undefined);
			}
		};

		// Closes the content, unless the target is the anchor, the content, or
		// something inside either of them.
		const closeIfOutside = (target: Node) => {
			if (!anchor.contains(target) && !floating.current?.contains(target)) {
				setAnchor(undefined);
			}
		};

		// "pointerdown" is sent when a mouse button, finger or pen goes down, so
		// this closes the content when something else is pressed.
		//
		// The "focusin" listener below can't do this alone, because pressing text
		// that can't be focused doesn't move the focus to the text.
		const onPointerDown = (event: globalThis.PointerEvent) => {
			closeIfOutside(event.target as Node);
		};

		// "focusin" is sent when an element gets the focus, which means that key
		// presses now go to it. This closes the content when the focus moves
		// somewhere else, such as when the Tab key is pressed. That isn't a
		// "pointerdown", so the listener above doesn't see it.
		//
		// Unlike the "focus" event, "focusin" is passed up to the element's
		// parents, so a listener on the document receives it.
		//
		// The content isn't closed when the anchor loses the focus, because in
		// Safari that happens when a button in the content is pressed. Safari
		// doesn't focus a button when it's pressed, so the focus goes to no
		// element at all, and the content would close before the button's click.
		const onFocusIn = (event: globalThis.FocusEvent) => {
			const target = event.target as Node;

			// Pressing text that can't be focused focuses the nearest element
			// around it that can be. For text in the content, that can be an
			// element that the content is inside, such as a dialog. The press was
			// in the content, so the content stays open.
			if (target.contains(floating.current)) {
				return;
			}

			closeIfOutside(target);
		};

		document.addEventListener("keydown", onKeyDown);
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("focusin", onFocusIn);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("focusin", onFocusIn);
		};
	}, [anchor]);

	// These handlers go on the anchor. They open the content, and they close it
	// when the mouse leaves or presses the anchor, or the anchor is tapped again.
	// Everything else that closes the content is handled by the listeners above.
	const trigger: FloatingTriggerHandlers = {
		// A finger can't hover. A pen can hover on some devices and not on
		// others, so a pen isn't treated like a mouse either. Both are left to
		// the click that a tap makes.
		onPointerEnter: (event: PointerEvent<HTMLElement>) => {
			if (event.pointerType === "mouse") {
				show(event.currentTarget, openDelay);
			}
		},
		onPointerLeave: (event: PointerEvent<HTMLElement>) => {
			if (event.pointerType === "mouse") {
				show(undefined, closeDelay);
			}
		},
		onPointerDown: (event: PointerEvent<HTMLElement>) => {
			pressedWith.current = event.pointerType;
			// A press with the mouse closes the content. A press with a finger or
			// pen might be the start of a scroll, so nothing happens until the
			// click that a tap makes.
			if (event.pointerType === "mouse") {
				show(undefined);
			}
		},
		onFocus: (event: FocusEvent<HTMLElement>) => {
			// Pressing the anchor focuses it too, and that press closes the
			// content, so only focus that comes from the keyboard opens it.
			if (isFocusedByKeyboard(event.currentTarget)) {
				show(event.currentTarget);
			}
		},
		onClick: (event: MouseEvent<HTMLElement>) => {
			// A tap opens it, and a second tap closes it.
			if (pressedWith.current !== "mouse") {
				show(anchor ? undefined : event.currentTarget);
			}
		},
	};

	return (
		<>
			{children({ open: anchor !== undefined, props: trigger })}
			{anchor && (
				<FloatingLayer anchor={anchor}>
					<div
						ref={floating}
						// When the mouse moves from the anchor onto the content, the
						// content doesn't close after all.
						onPointerEnter={() => window.clearTimeout(timer.current)}
						onPointerLeave={(event) => {
							if (event.pointerType === "mouse") {
								show(undefined, closeDelay);
							}
						}}
					>
						{content}
					</div>
				</FloatingLayer>
			)}
		</>
	);
}

/**
 * Returns whether an element got the focus from the keyboard, and not from a
 * click or tap.
 *
 * The browser has already worked this out, because it draws a focus ring around
 * an element only when the keyboard gave it the focus. This asks whether the
 * browser would draw a ring, using the `:focus-visible` selector.
 *
 * Each browser has its own rules for this. In general, it draws a ring after
 * the user presses a key. It also draws one around a text field however the
 * field got the focus, and doesn't draw one after a click or tap on anything
 * else.
 */
function isFocusedByKeyboard(element: Element): boolean {
	try {
		return element.matches(":focus-visible");
	} catch {
		// An old browser doesn't know the selector, and `matches` throws an error.
		// Assume the focus came from the keyboard, so that the content still opens
		// when the focus moves to the anchor.
		return true;
	}
}
