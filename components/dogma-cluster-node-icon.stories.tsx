import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaClusterNodeIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaClusterNodeIcon",
	component: DogmaClusterNodeIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaClusterNodeIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
