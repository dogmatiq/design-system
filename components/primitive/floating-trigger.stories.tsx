import type { Meta, StoryObj } from "@storybook/react-vite";
import { Example } from "./floating-trigger.example.js";
import exampleSource from "./floating-trigger.example.tsx?raw";
import { FloatingTrigger } from "./floating-trigger.js";

const meta = {
	title: "Primitive/FloatingTrigger",
	component: FloatingTrigger,
	args: { content: null, children: ({ getProps }) => <span {...getProps()} /> },
} satisfies Meta<typeof FloatingTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	// The content floats above its element, so the element is given room.
	decorators: [
		(Story) => (
			<div className="pt-16">
				<Story />
			</div>
		),
	],
	// The code block on the documentation page shows the text of the file that
	// defines Example. Storybook would otherwise build it from the elements that
	// Example renders, which can't show the function that is FloatingTrigger's
	// child.
	parameters: { docs: { source: { code: exampleSource } } },
	render: () => <Example />,
};
