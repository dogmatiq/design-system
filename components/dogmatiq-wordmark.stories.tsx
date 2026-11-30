import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmatiqWordmark } from "./dogmatiq-wordmark.js";

const meta = {
	title: "Brand/DogmatiqWordmark",
	component: DogmatiqWordmark,
} satisfies Meta<typeof DogmatiqWordmark>;

export default meta;

type Story = StoryObj<typeof meta>;

/** At the font size around it. */
export const Default: Story = {};

/** Sized with a font size class. */
export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			<DogmatiqWordmark className="text-xs" />
			<DogmatiqWordmark className="text-sm" />
			<DogmatiqWordmark className="text-base" />
			<DogmatiqWordmark className="text-2xl" />
			<DogmatiqWordmark className="text-5xl" />
		</div>
	),
};

/** On the baseline of the text around it. */
export const InText: Story = {
	render: () => (
		<p className="text-base">
			Built with <DogmatiqWordmark /> and its tools.
		</p>
	),
};
