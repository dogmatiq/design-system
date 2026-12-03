import type { Meta, StoryObj } from "@storybook/react-vite";
import { InlineLink } from "./inline-link.js";

const meta: Meta<typeof InlineLink> = {
	title: "InlineLink",
	component: InlineLink,
};

export default meta;

type Story = StoryObj<typeof InlineLink>;

export const InASentence: Story = {
	render: () => (
		<p className="max-w-md text-sm">
			A link within a sentence is always underlined. Read the{" "}
			<InlineLink href="#documentation">documentation</InlineLink> for the rest.
		</p>
	),
};
