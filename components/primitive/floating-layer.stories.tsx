import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FloatingLayer } from "./floating-layer.js";
import { FloatingSurface } from "./floating-surface.js";

const meta = {
	title: "Primitive/FloatingLayer",
	component: FloatingLayer,
	// The story draws its own anchor.
	args: { anchor: document.body },
} satisfies Meta<typeof FloatingLayer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => {
		// The anchor is a DOM element, which doesn't exist until the page has
		// rendered. Keeping it in state renders the page again once it exists,
		// and FloatingLayer is rendered then.
		const [anchor, setAnchor] = useState<HTMLElement | null>(null);

		return (
			<div className="mt-16">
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
			</div>
		);
	},
};
