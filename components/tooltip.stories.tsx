import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tooltip } from "./tooltip.js";

const meta: Meta<typeof Tooltip> = {
	title: "Tooltip",
	component: Tooltip,
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
	// The tooltip opens above its element, so the element is given room.
	decorators: [
		(Story) => (
			<div className="pt-16">
				<Story />
			</div>
		),
	],
	render: () => (
		<Tooltip text="Some words about the element.">
			<span className="rounded-lg border border-line px-3 py-2 text-sm">
				Element
			</span>
		</Tooltip>
	),
};
