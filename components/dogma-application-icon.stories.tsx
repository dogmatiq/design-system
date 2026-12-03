import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaApplicationIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaApplicationIcon",
	component: DogmaApplicationIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaApplicationIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
