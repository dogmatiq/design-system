import { useState } from "react";
import { FloatingLayer } from "./floating-layer.js";
import { FloatingSurface } from "./floating-surface.js";

export function Example() {
	// The anchor is a DOM element, which doesn't exist until the page has
	// rendered. Keeping it in state renders the page again once it exists,
	// and FloatingLayer is rendered then.
	const [anchor, setAnchor] = useState<HTMLElement | null>(null);

	return (
		<>
			<div
				ref={setAnchor}
				className="w-fit rounded-lg border border-line px-3 py-2 text-sm"
			>
				Anchor
			</div>
			{anchor && (
				<FloatingLayer anchor={anchor}>
					<FloatingSurface className="px-3 py-2 text-sm">
						Some floating content.
					</FloatingSurface>
				</FloatingLayer>
			)}
		</>
	);
}
