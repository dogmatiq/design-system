import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./card.js";

const meta: Meta<typeof Card> = {
	title: "Card",
	component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
	argTypes: {
		className: { control: false },
		// The control lists "none" as well as the tones.
		tone: {
			control: "radio",
			options: ["none", "accent", "warning", "critical"],
			mapping: { none: undefined },
		},
	},
	render: (args) => (
		<Card {...args} className="w-56">
			<p className="px-4 py-3 text-sm">Some words on a card.</p>
		</Card>
	),
};

/** The three tones beside a card that has none. */
export const Tones: Story = {
	render: () => (
		<div className="flex flex-wrap gap-4">
			<Card className="w-44">
				<p className="px-4 py-3 text-sm">No tone</p>
			</Card>
			<Card tone="accent" className="w-44">
				<p className="px-4 py-3 text-sm">accent</p>
			</Card>
			<Card tone="warning" className="w-44">
				<p className="px-4 py-3 text-sm">warning</p>
			</Card>
			<Card tone="critical" className="w-44">
				<p className="px-4 py-3 text-sm">critical</p>
			</Card>
		</div>
	),
};

/** A card clips its content to its corners, and positions content within it. */
export const ContentAtTheEdge: Story = {
	render: () => (
		<Card className="h-32 w-56">
			<p className="px-4 py-3 text-sm">Some words on a card.</p>
			<div className="absolute -top-8 -right-8 size-24 rounded-full bg-accent-tint" />
		</Card>
	),
};
