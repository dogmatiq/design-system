import type { Meta, StoryObj } from "@storybook/react-vite";
import { Example } from "./floating-trigger.example.js";
import exampleSource from "./floating-trigger.example.tsx?raw";
import { FloatingTrigger } from "./floating-trigger.js";

const meta = {
	title: "Primitive/FloatingTrigger",
	component: FloatingTrigger,
	args: { content: null, children: ({ props }) => <span {...props} /> },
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
	// The page shows the example's own file, which is what the story renders.
	parameters: { docs: { source: { code: exampleSource } } },
	render: () => <Example />,
};
