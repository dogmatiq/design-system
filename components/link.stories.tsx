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
	args: { variant: "primary", href: "#checkout", children: "Go to checkout" },
};

/**
 * A boxed link looks like a button, which can hide that it goes to another
 * page. An arrow at the end of its text shows it. The arrow is a child of the
 * link, and `Link` doesn't draw one.
 */
export const PrimaryWithArrow: Story = {
	render: () => (
		<Link variant="primary" href="#checkout">
			Go to checkout
			<ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
		</Link>
	),
};

export const Secondary: Story = {
	args: { variant: "secondary", href: "#back", children: "Back" },
};

export const Tertiary: Story = {
	args: { variant: "tertiary", href: "#shop", children: "Continue shopping" },
};

/** The kinds of link beside the plain link that has no `variant`. */
export const AllVariants: Story = {
	render: () => (
		<div className="flex items-center gap-3 text-sm">
			<Link variant="primary" href="#checkout">
				Go to checkout
			</Link>
			<Link variant="secondary" href="#back">
				Back
			</Link>
			<Link variant="tertiary" href="#shop">
				Continue shopping
			</Link>
			<Link href="#docs">Documentation</Link>
		</div>
	),
};

/**
 * A link and a button of the same kind are the same size and look alike, so
 * that they sit in one row. "Back to the cart" goes to another page, and
 * "Place order" and "Add a gift note" act on this one.
 */
export const BesideButtons: Story = {
	render: () => (
		<div className="flex items-center gap-3">
			<Button variant="primary">Place order</Button>
			<Link variant="secondary" href="#cart">
				Back to the cart
			</Link>
			<Button variant="tertiary">Add a gift note</Button>
		</div>
	),
};
