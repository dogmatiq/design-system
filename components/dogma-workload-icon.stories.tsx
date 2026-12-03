import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaWorkloadIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaWorkloadIcon",
	component: DogmaWorkloadIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaWorkloadIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
