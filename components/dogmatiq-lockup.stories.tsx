import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmatiqLockup } from "./dogmatiq-lockup.js";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

const meta = {
	title: "Brand/DogmatiqLockup",
	component: DogmatiqLockup,
	args: { name: "example" },
} satisfies Meta<typeof DogmatiqLockup>;

export default meta;

type Story = StoryObj<typeof meta>;

/** At the font size around it. */
export const Default: Story = {};

/** Sized with a font size class. The name is at the font size. */
export const Sizes: Story = {
	render: (args) => (
		<div className="flex flex-col items-start gap-4">
			<DogmatiqLockup {...args} className="text-xs" />
			<DogmatiqLockup {...args} className="text-sm" />
			<DogmatiqLockup {...args} className="text-base" />
			<DogmatiqLockup {...args} className="text-2xl" />
			<DogmatiqLockup {...args} className="text-5xl" />
		</div>
	),
};

/** The wordmark is the same size alone as in a lockup at the same font size. */
export const BesideTheWordmark: Story = {
	render: (args) => (
		<div className="flex flex-col items-start gap-4 text-2xl">
			<DogmatiqWordmark />
			<DogmatiqLockup {...args} />
		</div>
	),
};

/** In a title bar, beside other text at the same font size. */
export const InATitleBar: Story = {
	render: (args) => (
		<header className="flex items-center gap-6 bg-surface-raised px-6 py-4 text-sm shadow-raised">
			<DogmatiqLockup {...args} />
			<nav className="flex gap-4 text-foreground-subtle">
				<span>Overview</span>
				<span>Settings</span>
			</nav>
		</header>
	),
};
