import type { Meta, StoryObj } from "@storybook/react-vite";
import { Example } from "./floating-layer.example.js";
import exampleSource from "./floating-layer.example.tsx?raw";
import { FloatingLayer } from "./floating-layer.js";

const meta = {
	title: "Primitive/FloatingLayer",
	component: FloatingLayer,
	// The story draws its own anchor.
	args: { anchor: document.body },
} satisfies Meta<typeof FloatingLayer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	// The content floats above its anchor, so the anchor is given room.
	decorators: [
		(Story) => (
			<div className="mt-16">
				<Story />
			</div>
		),
	],
	// The code block on the documentation page shows the text of the file that
	// defines Example. Storybook would otherwise build it from the elements that
	// Example renders, which leaves out the call to useState.
	parameters: { docs: { source: { code: exampleSource } } },
	render: () => <Example />,
};
