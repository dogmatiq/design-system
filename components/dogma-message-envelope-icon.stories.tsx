import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaMessageEnvelopeIcon } from "./dogma-concept-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaMessageEnvelopeIcon",
	component: DogmaMessageEnvelopeIcon,
	args: { className: "size-8" },
} satisfies Meta<typeof DogmaMessageEnvelopeIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
