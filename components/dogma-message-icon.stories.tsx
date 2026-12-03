import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaMessageIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaMessageIcon",
	component: DogmaMessageIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaMessageIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
