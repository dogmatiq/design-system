import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaSiteIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaSiteIcon",
	component: DogmaSiteIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaSiteIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
