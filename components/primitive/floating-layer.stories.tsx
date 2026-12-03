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
	// The page shows the example's own file, which is what the story renders.
	parameters: { docs: { source: { code: exampleSource } } },
	render: () => <Example />,
};
