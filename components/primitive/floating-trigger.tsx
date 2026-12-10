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

/** How long, in milliseconds, a mouse rests on an element before its content opens. */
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
 * The event handlers that FloatingTrigger gives to its child, which the child
 * has to pass on to the DOM element that it draws.
 */
export interface FloatingTriggerHandlers {
	onPointerEnter: (event: PointerEvent<HTMLElement>) => void;
	onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
	onPointerDown: (event: PointerEvent<HTMLElement>) => void;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onFocus: (event: FocusEvent<HTMLElement>) => void;
	onBlur: (event: FocusEvent<HTMLElement>) => void;
}

export interface FloatingTriggerProps {
	/**
	 * What floats beside the child while it's open.
	 */
	content: ReactNode;

	/**
	 * Returns the one element that the content is beside, which is the child. It's
	 * given whether the content is open, and the handlers to put on the child.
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
		onBlur: (event) => {
			own.onBlur?.(event);
			ours.onBlur(event);
		},
	};
}

/**
 * FloatingTrigger floats content next to an element, while the element is
 * pointed at, focused or tapped. The element is the trigger's child.
 *
 * ```tsx
 * <FloatingTrigger content={<FloatingSurface>Content</FloatingSurface>}>
 *   {({ props }) => <span {...props}>Element</span>}
 * </FloatingTrigger>
 * ```
 *
 * The content opens when:
 *
 * - a mouse rests on the child,
 * - the keyboard focuses the child, or
 * - the child is tapped.
 *
 * It closes when:
 *
 * - the mouse is no longer within the child or the content,
 * - the focus leaves both the child and the content,
 * - something else is pressed, or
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

	/**
	 * Closes the content when the focus moves out of an element, unless it moves
	 * to somewhere in the child or the content, such as to a button in the
	 * content.
	 */
	function onFocusMove(next: EventTarget | null, child: Element) {
		const node = next as Node | null;

		if (!child.contains(node) && !floating.current?.contains(node)) {
			show(undefined);
		}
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

	// Escape, and a press anywhere else, close it.
	useEffect(() => {
		if (!anchor) {
			return;
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				// So that the same press doesn't also close a modal dialog.
				event.preventDefault();
				setAnchor(undefined);
			}
		};
		const onPointerDown = (event: globalThis.PointerEvent) => {
			const target = event.target as Node;
			if (!anchor.contains(target) && !floating.current?.contains(target)) {
				setAnchor(undefined);
			}
		};
		document.addEventListener("keydown", onKeyDown);
		document.addEventListener("pointerdown", onPointerDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("pointerdown", onPointerDown);
		};
	}, [anchor]);

	const trigger: FloatingTriggerHandlers = {
		// A finger can't point, and a pen leaves as it lifts, so both are left
		// to the click that a tap makes.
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
			if (hasFocusRing(event.currentTarget)) {
				show(event.currentTarget);
			}
		},
		onBlur: (event: FocusEvent<HTMLElement>) => {
			onFocusMove(event.relatedTarget, event.currentTarget);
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
					{/* biome-ignore lint/a11y/noStaticElementInteractions: the handlers only follow the pointer and the focus, and there's nothing here to operate */}
					<div
						ref={floating}
						// Safari doesn't focus a button that is pressed, and focuses
						// this element around it instead. Without a tabIndex here, the
						// focus would leave the content, and the content would close.
						// The Tab key skips this element.
						tabIndex={-1}
						// It isn't something to operate, so it has no focus ring.
						className="outline-none"
						onBlur={(event) => {
							// The focus goes nowhere when the button that has it is
							// disabled or hidden, such as while it does its work. That
							// doesn't close the content.
							if (event.relatedTarget) {
								onFocusMove(event.relatedTarget, anchor);
							}
						}}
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
 * Returns whether an element has the focus in the way that shows a ring around
 * it, which is by the keyboard, and not by a click.
 */
function hasFocusRing(element: Element): boolean {
	try {
		return element.matches(":focus-visible");
	} catch {
		return true;
	}
}
