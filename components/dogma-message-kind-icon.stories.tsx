import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaMessageKindIcon, messageKinds } from "./dogma-kind-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaMessageKindIcon",
	component: DogmaMessageKindIcon,
	args: { kind: "command", className: "size-8" },

	// The one story shows every kind, so there is no kind to choose. The docs
	// would show the type as "union", so it is written out from the kinds.
	argTypes: {
		kind: {
			control: false,
			table: {
				type: { summary: messageKinds.map((kind) => `"${kind}"`).join(" | ") },
			},
		},
	},
} satisfies Meta<typeof DogmaMessageKindIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllKinds: Story = {
	render: ({ className }) => (
		<div className="flex gap-6">
			{messageKinds.map((kind) => (
				<DogmaMessageKindIcon key={kind} kind={kind} className={className} />
			))}
		</div>
	),
};
