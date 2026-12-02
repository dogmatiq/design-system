import {
	cloneElement,
	type FocusEvent,
	type MouseEvent,
	type PointerEvent,
	type ReactElement,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { FloatingLayer, FloatingSurface } from "./primitive/index.js";

/** How long, in milliseconds, a mouse rests on an element before its tooltip opens. */
const openDelay = 300;

/**
 * How long, in milliseconds, a tooltip stays after the mouse leaves, so that
 * the mouse can cross from the element to the tooltip.
 */
const closeDelay = 200;

/**
 * How soon, in milliseconds, after a tooltip closes that the next one opens
 * without waiting.
 */
const followDelay = 500;

/** Closes the tooltip that is open, if one is. */
let closeOpenTooltip: (() => void) | undefined;

/** When a tooltip last closed, in milliseconds since the epoch. */
let closedAt = Number.NEGATIVE_INFINITY;

/**
 * The props that Tooltip sets on its child, or adds its own handlers to. The
 * child has to pass them on to the DOM element that it draws.
 */
export interface TooltipChildProps {
	tabIndex?: number;
	"aria-describedby"?: string;
	onPointerEnter?: (event: PointerEvent<HTMLElement>) => void;
	onPointerLeave?: (event: PointerEvent<HTMLElement>) => void;
	onPointerDown?: (event: PointerEvent<HTMLElement>) => void;
	onClick?: (event: MouseEvent<HTMLElement>) => void;
	onFocus?: (event: FocusEvent<HTMLElement>) => void;
	onBlur?: (event: FocusEvent<HTMLElement>) => void;
}

export interface TooltipProps {
	/**
	 * What the tooltip says, as one statement.
	 */
	text: string;

	/**
	 * The one element that the tooltip explains.
	 */
	children: ReactElement<TooltipChildProps>;
}

/**
 * Tooltip explains an element with a short statement, which appears next to the
 * element. The element is the tooltip's child.
 *
 * ```tsx
 * <Tooltip text="Some words about the element.">
 *   <span>Element</span>
 * </Tooltip>
 * ```
 *
 * The tooltip opens when:
 *
 * - a mouse rests on the child,
 * - the keyboard focuses the child, or
 * - the child is tapped.
 *
 * It closes when:
 *
 * - the mouse is no longer within the child or its tooltip,
 * - the child loses the focus,
 * - something else is pressed, or
 * - **Escape** is pressed.
 *
 * When a tooltip opens, it closes any other tooltip that is open.
 *
 * Tooltip sets `tabIndex={0}` on the child, so that pressing the **Tab** key can
 * move the keyboard's focus to it. The child can override this by setting an
 * explicit `tabIndex`.
 *
 * While the tooltip is open, its ID is added to the child's `aria-describedby`,
 * so that a screen reader reads the statement as the child's description.
 */
export function Tooltip({ text, children }: TooltipProps) {
	const id = useId();

	// The element that the tooltip is open beside, while it's open.
	const [anchor, setAnchor] = useState<HTMLElement>();

	const timer = useRef<number>(undefined);
	const pressedWith = useRef<string>(undefined);
	const props = children.props;

	/** Opens the tooltip beside an element, or closes it if given none. */
	function show(element: HTMLElement | undefined, wait = 0) {
		window.clearTimeout(timer.current);

		// Another tooltip that is open, or has just closed, spares the wait.
		const soon =
			closeOpenTooltip !== undefined || Date.now() - closedAt < followDelay;

		timer.current = window.setTimeout(
			() => setAnchor(element),
			element && soon ? 0 : wait,
		);
	}

	useEffect(() => () => window.clearTimeout(timer.current), []);

	// Only one tooltip is open at a time.
	useEffect(() => {
		if (!anchor) {
			return;
		}
		closeOpenTooltip?.();
		const close = () => setAnchor(undefined);
		closeOpenTooltip = close;
		return () => {
			if (closeOpenTooltip === close) {
				closeOpenTooltip = undefined;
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
			const tooltip = document.getElementById(id);
			if (!anchor.contains(target) && !tooltip?.contains(target)) {
				setAnchor(undefined);
			}
		};
		document.addEventListener("keydown", onKeyDown);
		document.addEventListener("pointerdown", onPointerDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("pointerdown", onPointerDown);
		};
	}, [anchor, id]);

	return (
		<>
			{cloneElement(children, {
				tabIndex: props.tabIndex ?? 0,
				// The tooltip's ID is added to any that the element names itself.
				"aria-describedby": anchor
					? [props["aria-describedby"], id].filter(Boolean).join(" ")
					: props["aria-describedby"],
				// A finger can't point, and a pen leaves as it lifts, so both are left
				// to the click that a tap makes.
				onPointerEnter: (event: PointerEvent<HTMLElement>) => {
					props.onPointerEnter?.(event);
					if (event.pointerType === "mouse") {
						show(event.currentTarget, openDelay);
					}
				},
				onPointerLeave: (event: PointerEvent<HTMLElement>) => {
					props.onPointerLeave?.(event);
					if (event.pointerType === "mouse") {
						show(undefined, closeDelay);
					}
				},
				onPointerDown: (event: PointerEvent<HTMLElement>) => {
					props.onPointerDown?.(event);
					pressedWith.current = event.pointerType;
					// A mouse press closes it. A finger or a pen may be starting a
					// scroll, so what it does waits for the click that a tap makes.
					if (event.pointerType === "mouse") {
						show(undefined);
					}
				},
				onFocus: (event: FocusEvent<HTMLElement>) => {
					props.onFocus?.(event);
					if (hasFocusRing(event.currentTarget)) {
						show(event.currentTarget);
					}
				},
				onBlur: (event: FocusEvent<HTMLElement>) => {
					props.onBlur?.(event);
					show(undefined);
				},
				onClick: (event: MouseEvent<HTMLElement>) => {
					props.onClick?.(event);
					// A tap opens it, and a second tap closes it.
					if (pressedWith.current !== "mouse") {
						show(anchor ? undefined : event.currentTarget);
					}
				},
			})}
			{anchor && (
				<FloatingLayer anchor={anchor}>
					<div
						id={id}
						role="tooltip"
						onPointerEnter={() => window.clearTimeout(timer.current)}
						onPointerLeave={(event) => {
							if (event.pointerType === "mouse") {
								show(undefined, closeDelay);
							}
						}}
					>
						<FloatingSurface className="max-w-xs px-3 py-2 text-sm wrap-anywhere">
							{text ?? anchor.textContent}
						</FloatingSurface>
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
