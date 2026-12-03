import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaQueueIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaQueueIcon",
	component: DogmaQueueIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaQueueIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
