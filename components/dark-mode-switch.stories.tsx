import type { Meta, StoryObj } from "@storybook/react-vite";
import { DarkModeSwitch } from "./dark-mode-switch.js";

const meta: Meta<typeof DarkModeSwitch> = {
	title: "DarkModeSwitch",
	component: DarkModeSwitch,
};

export default meta;

type Story = StoryObj<typeof DarkModeSwitch>;

export const Default: Story = {
	argTypes: { className: { control: false } },
};
