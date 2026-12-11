import { cloneElement, type ReactElement, useId } from "react";
import { FloatingSurface } from "./primitive/floating-surface.js";
import {
	chainHandlers,
	FloatingTrigger,
	type FloatingTriggerHandlers,
} from "./primitive/floating-trigger.js";

/**
 * The props that Tooltip sets on its anchor, or adds its own handlers to. The
 * anchor has to pass them on to the DOM element that it draws.
 */
export interface TooltipChildProps extends Partial<FloatingTriggerHandlers> {
	tabIndex?: number;
	"aria-describedby"?: string;
}

export interface TooltipProps {
	/**
	 * What the tooltip says, as one statement.
	 */
	text: string;

	/**
	 * The anchor, which is the element that the tooltip explains.
	 */
	children: ReactElement<TooltipChildProps>;
}

/**
 * Tooltip explains an element with a short statement, which appears next to the
 * element. That element is called the anchor.
 *
 * ```tsx
 * <Tooltip text="Some words about the element.">
 *   <span>Element</span>
 * </Tooltip>
 * ```
 *
 * The tooltip opens and closes as the content of a `FloatingTrigger` does.
 *
 * Tooltip sets `tabIndex={0}` on the anchor, so that pressing the **Tab** key
 * can move the keyboard's focus to it. The anchor can override this by setting
 * an explicit `tabIndex`.
 *
 * While the tooltip is open, its ID is added to the anchor's `aria-describedby`,
 * so that a screen reader reads the statement as the anchor's description.
 */
export function Tooltip({ text, children }: TooltipProps) {
	const id = useId();
	const own = children.props;

	return (
		<FloatingTrigger
			content={
				<FloatingSurface
					id={id}
					role="tooltip"
					className="max-w-xs px-3 py-2 text-sm wrap-anywhere"
				>
					{text}
				</FloatingSurface>
			}
		>
			{({ open, props }) =>
				cloneElement(children, {
					...chainHandlers(own, props),
					tabIndex: own.tabIndex ?? 0,
					// While the tooltip is open, its ID comes after any that the anchor
					// sets itself.
					"aria-describedby": open
						? [own["aria-describedby"], id].filter(Boolean).join(" ")
						: own["aria-describedby"],
				})
			}
		</FloatingTrigger>
	);
}
