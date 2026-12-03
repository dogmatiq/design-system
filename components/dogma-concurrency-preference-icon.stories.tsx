import {
	Canvas,
	Controls,
	Description,
	Primary,
	Subheading,
	Title,
} from "@storybook/addon-docs/blocks";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	concurrencyPreferences,
	DogmaConcurrencyPreferenceIcon,
} from "./dogma-concurrency-preference-icon.js";

const meta = {
	title: "Icons/Dogma concepts/DogmaConcurrencyPreferenceIcon",
	component: DogmaConcurrencyPreferenceIcon,
	args: { preference: "maximize", className: "size-8" },

	// The docs would show the type of `preference` as "union", so it is written out
	// from the preferences.
	argTypes: {
		preference: {
			table: {
				type: {
					summary: concurrencyPreferences
						.map((preference) => `"${preference}"`)
						.join(" | "),
				},
			},
		},
	},

	parameters: {
		docs: {
			// The docs page shows one preference, with the controls that choose it, so
			// that "Copy code" gives the code for it. Below that are all the preferences.
			page: () => (
				<>
					<Title />
					<Description />
					<Primary />
					<Controls />
					<Subheading>All preferences</Subheading>
					<Canvas of={AllPreferences} />
				</>
			),
		},
	},
} satisfies Meta<typeof DogmaConcurrencyPreferenceIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** One preference, chosen with the controls. */
export const OnePreference: Story = {
	argTypes: {
		preference: { control: "radio", options: concurrencyPreferences },
	},
};

/** Every preference, side by side. */
export const AllPreferences: Story = {
	// This story has no preference to choose.
	argTypes: { preference: { control: false } },
	render: ({ className }) => (
		<div className="flex gap-6">
			{concurrencyPreferences.map((preference) => (
				<DogmaConcurrencyPreferenceIcon
					key={preference}
					preference={preference}
					className={className}
				/>
			))}
		</div>
	),
};
