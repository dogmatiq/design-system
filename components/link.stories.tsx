import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight } from "lucide-react";
import { Button } from "./button.js";
import { Link } from "./link.js";

const meta: Meta<typeof Link> = {
	title: "Link",
	component: Link,
};

export default meta;

type Story = StoryObj<typeof Link>;

export const AsHeading: Story = {
	render: () => (
		<h3 className="text-sm font-semibold">
			<Link href="#heading">A link that is a heading</Link>
		</h3>
	),
};

export const InList: Story = {
	render: () => (
		<ul className="flex flex-col gap-1 text-sm">
			<li>
				<Link href="#first">A link that is a list item</Link>
			</li>
			<li>
				<Link href="#second">Another link that is a list item</Link>
			</li>
		</ul>
	),
};

export const Primary: Story = {
	args: { variant: "primary", href: "#explore", children: "Explore" },
};

/**
 * A boxed link looks like a button, which can hide that it goes to another
 * page. An arrow at the end of its text shows it. The arrow is a child of the
 * link, and `Link` doesn't draw one.
 */
export const PrimaryWithArrow: Story = {
	render: () => (
		<Link variant="primary" href="#explore">
			Explore
			<ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
		</Link>
	),
};

export const Secondary: Story = {
	args: { variant: "secondary", href: "#back", children: "Back" },
};

export const Tertiary: Story = {
	args: { variant: "tertiary", href: "#skip", children: "Skip this step" },
};

/** The kinds of link beside the plain link that has no `variant`. */
export const AllVariants: Story = {
	render: () => (
		<div className="flex items-center gap-3 text-sm">
			<Link variant="primary" href="#explore">
				Explore
			</Link>
			<Link variant="secondary" href="#back">
				Back
			</Link>
			<Link variant="tertiary" href="#skip">
				Skip this step
			</Link>
			<Link href="#docs">Documentation</Link>
		</div>
	),
};

/**
 * A link and a button of the same kind are the same size and look alike, so
 * that they sit in one row. "Cancel" goes back to another page, and "Save"
 * acts on this one.
 */
export const BesideButtons: Story = {
	render: () => (
		<div className="flex items-center gap-3">
			<Button variant="primary">Save</Button>
			<Link variant="secondary" href="#back">
				Cancel
			</Link>
			<Button variant="tertiary">Reset filters</Button>
		</div>
	),
};
