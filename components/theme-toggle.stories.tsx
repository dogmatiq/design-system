import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeToggle } from "./theme-toggle.js";

const meta: Meta<typeof ThemeToggle> = {
	title: "ThemeToggle",
	component: ThemeToggle,
};

export default meta;

type Story = StoryObj<typeof ThemeToggle>;

export const Default: Story = {
	argTypes: { className: { control: false } },
};
