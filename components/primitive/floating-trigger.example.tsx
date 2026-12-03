import { FloatingSurface } from "./floating-surface.js";
import { FloatingTrigger } from "./floating-trigger.js";

export function Example() {
	return (
		<FloatingTrigger
			content={
				<FloatingSurface className="px-3 py-2 text-sm">
					Some content.
				</FloatingSurface>
			}
		>
			{({ props }) => (
				<button
					type="button"
					{...props}
					className="rounded-lg border border-line px-3 py-2 text-sm"
				>
					Element
				</button>
			)}
		</FloatingTrigger>
	);
}
