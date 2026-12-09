import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button.js";

const meta: Meta<typeof Button> = {
	title: "Button",
	component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
	args: { variant: "primary", children: "Sign in" },
};

export const Secondary: Story = {
	args: { variant: "secondary", children: "Cancel" },
};

export const Tertiary: Story = {
	args: { variant: "tertiary", children: "Add a gift note" },
};

export const Danger: Story = {
	args: { variant: "danger", children: "Delete project" },
};

/** The four variants side by side, each at rest and disabled. */
export const AllKinds: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			<div className="flex items-center gap-3">
				<Button variant="primary">Sign in</Button>
				<Button variant="secondary">Cancel</Button>
				<Button variant="tertiary">Add a gift note</Button>
				<Button variant="danger">Delete project</Button>
			</div>
			<div className="flex items-center gap-3">
				<Button variant="primary" disabled>
					Sign in
				</Button>
				<Button variant="secondary" disabled>
					Cancel
				</Button>
				<Button variant="tertiary" disabled>
					Add a gift note
				</Button>
				<Button variant="danger" disabled>
					Delete project
				</Button>
			</div>
		</div>
	),
};
