import {
	Canvas,
	Controls,
	Description,
	Primary,
	Subheading,
	Title,
} from "@storybook/addon-docs/blocks";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DogmaHandlerKindIcon, handlerKinds } from "./dogma-kind-icons.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaHandlerKindIcon",
	component: DogmaHandlerKindIcon,
	args: { kind: "aggregate", className: "size-8" },

	// The docs would show the type of `kind` as "union", so it is written out
	// from the kinds.
	argTypes: {
		kind: {
			table: {
				type: { summary: handlerKinds.map((kind) => `"${kind}"`).join(" | ") },
			},
		},
	},

	parameters: {
		docs: {
			// The docs page shows one kind, with the controls that choose it, so
			// that "Copy code" gives the code for it. Below that are all the kinds.
			page: () => (
				<>
					<Title />
					<Description />
					<Primary />
					<Controls />
					<Subheading>All kinds</Subheading>
					<Canvas of={AllKinds} />
				</>
			),
		},
	},
} satisfies Meta<typeof DogmaHandlerKindIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** One kind, chosen with the controls. */
export const OneKind: Story = {
	argTypes: { kind: { control: "radio", options: handlerKinds } },
};

/** Every kind, side by side. */
export const AllKinds: Story = {
	// This story has no kind to choose.
	argTypes: { kind: { control: false } },
	render: ({ className }) => (
		<div className="flex gap-6">
			{handlerKinds.map((kind) => (
				<DogmaHandlerKindIcon key={kind} kind={kind} className={className} />
			))}
		</div>
	),
};
