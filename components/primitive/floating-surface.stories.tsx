import type { Meta, StoryObj } from "@storybook/react-vite";
import { FloatingSurface } from "./floating-surface.js";

const meta = {
	title: "Primitive/FloatingSurface",
	component: FloatingSurface,
	args: { className: "w-fit px-3 py-2 text-sm" },
} satisfies Meta<typeof FloatingSurface>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Words, with the padding and the text size that suit a tooltip. */
export const Words: Story = {
	args: { children: "Some words." },
};

/** Rows separated by lines reach the edge, so each row has its own padding. */
export const WithDividingLines: Story = {
	args: { className: "w-64 text-sm" },
	render: (args) => (
		<FloatingSurface {...args}>
			<div className="px-3 py-2 font-semibold">A heading</div>
			<div className="border-t border-line-subtlest px-3 py-2">
				The first row
			</div>
			<div className="border-t border-line-subtlest px-3 py-2">
				The second row
			</div>
		</FloatingSurface>
	),
};

/** Over text, where the shadow sets the surface off from the text beneath it. */
export const OverText: Story = {
	args: { children: "Over the text" },
	render: (args) => (
		<div className="relative w-72 text-sm">
			<p>
				Some text that continues for long enough to run beneath the surface,
				across a few lines.
			</p>
			<FloatingSurface
				{...args}
				className="absolute top-3 left-24 w-fit px-3 py-2 text-sm"
			/>
		</div>
	),
};
