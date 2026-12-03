import type { Meta, StoryObj } from "@storybook/react-vite";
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
