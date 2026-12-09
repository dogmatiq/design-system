import type { Meta, StoryObj } from "@storybook/react-vite";
import { StartLink } from "./start-link.js";

const meta: Meta<typeof StartLink> = {
	title: "StartLink",
	component: StartLink,
};

export default meta;

type Story = StoryObj<typeof StartLink>;

export const Default: Story = {
	args: { href: "#explore", children: "Explore" },
};
