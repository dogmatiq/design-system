import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaEngineIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaEngineIcon",
	component: DogmaEngineIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaEngineIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
