import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaHandlerKindIcon, handlerKinds } from "./dogma-kind-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaHandlerKindIcon",
	component: DogmaHandlerKindIcon,
	args: { kind: "aggregate", className: "size-8" },

	// The one story shows every kind, so there is no kind to choose. The docs
	// would show the type as "union", so it is written out from the kinds.
	argTypes: {
		kind: {
			control: false,
			table: {
				type: { summary: handlerKinds.map((kind) => `"${kind}"`).join(" | ") },
			},
		},
	},
} satisfies Meta<typeof DogmaHandlerKindIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllKinds: Story = {
	render: ({ className }) => (
		<div className="flex gap-6">
			{handlerKinds.map((kind) => (
				<DogmaHandlerKindIcon key={kind} kind={kind} className={className} />
			))}
		</div>
	),
};
