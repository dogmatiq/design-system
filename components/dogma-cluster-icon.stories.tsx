import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaClusterIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaClusterIcon",
	component: DogmaClusterIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaClusterIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
