import type { Meta, StoryObj } from "@storybook/react-vite";
import { FloatingSurface } from "./floating-surface.js";
import { FloatingTrigger } from "./floating-trigger.js";

const meta = {
	title: "Primitive/FloatingTrigger",
	component: FloatingTrigger,
	args: { content: null, children: ({ props }) => <span {...props} /> },
} satisfies Meta<typeof FloatingTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<div className="pt-16">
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
		</div>
	),
};
