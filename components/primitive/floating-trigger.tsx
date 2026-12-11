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

/** How long, in milliseconds, the mouse pointer stays over an element before its content opens. */
const openDelay = 300;

/**
 * How long, in milliseconds, content stays after the mouse leaves, so that the
 * mouse can cross from the element to the content.
 */
const closeDelay = 200;

/**
 * How soon, in milliseconds, after content closes that the next opens without
 * waiting.
 */
const followDelay = 500;

/** Closes the content that is open, if some is. */
let closeOpen: (() => void) | undefined;

/** When content last closed, in milliseconds since the epoch. */
let closedAt = Number.NEGATIVE_INFINITY;

/**
 * The event handlers that FloatingTrigger gives to its anchor, which the anchor
 * has to pass on to the DOM element that it draws.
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
 * Returns handlers that call an element's own and then FloatingTrigger's, for an
 * element that sets handlers of its own.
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
 * FloatingTrigger floats content next to an element, while the element is
 * pointed at, focused or tapped. That element is called the anchor.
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
 * - the anchor is tapped.
 *
 * It closes when:
 *
 * - the mouse pointer leaves the anchor and the content,
 * - something else is pressed,
 * - something else is focused, unless it's an element that the content is
 *   inside, such as a dialog, or
 * - **Escape** is pressed.
 *
 * When content opens, it closes any other content that a FloatingTrigger has
 * open.
 */
export function FloatingTrigger({ content, children }: FloatingTriggerProps) {
	// The element that the content is beside, while it's open.
	const [anchor, setAnchor] = useState<HTMLElement>();

	const timer = useRef<number>(undefined);
	const floating = useRef<HTMLDivElement>(null);
	const pressedWith = useRef<string>(undefined);

	/** Opens the content beside an element, or closes it if given none. */
	function show(element: HTMLElement | undefined, wait = 0) {
		window.clearTimeout(timer.current);

		// Other content that is open, or has just closed, spares the wait.
		const soon = closeOpen !== undefined || Date.now() - closedAt < followDelay;

		timer.current = window.setTimeout(
			() => setAnchor(element),
			element && soon ? 0 : wait,
		);
	}

	useEffect(() => () => window.clearTimeout(timer.current), []);

	// Only one piece of content is open at a time.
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

		// "keydown" is sent when a key is pressed.
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				// So that the same press doesn't also close a modal dialog.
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
			// A mouse press closes it. A finger or a pen may be starting a
			// scroll, so what it does waits for the click that a tap makes.
			if (event.pointerType === "mouse") {
				show(undefined);
			}
		},
		onFocus: (event: FocusEvent<HTMLElement>) => {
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
 * Returns whether the browser treats an element's focus as coming from the
 * keyboard, and not from a click.
 *
 * The browser decides this with the `:focus-visible` selector. It also matches
 * a text field however the field got the focus.
 */
function isFocusedByKeyboard(element: Element): boolean {
	try {
		return element.matches(":focus-visible");
	} catch {
		// The browser doesn't know the selector, so assume the keyboard. That way
		// the content still opens when the focus moves to the anchor.
		return true;
	}
}
