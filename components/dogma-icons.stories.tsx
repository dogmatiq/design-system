import { Story, Title } from "@storybook/addon-docs/blocks";
import type { Meta } from "@storybook/react-vite";
import { Fragment } from "react";
import { toId } from "storybook/internal/csf";
import {
	DogmaApplicationIcon,
	DogmaClusterIcon,
	DogmaClusterNodeIcon,
	DogmaEngineIcon,
	DogmaEventStreamIcon,
	DogmaMessageEnvelopeIcon,
	DogmaMessageIcon,
	DogmaQueueIcon,
	DogmaSiteIcon,
	DogmaWorkloadIcon,
} from "./dogma-concept-icons.js";
import {
	concurrencyPreferences,
	DogmaConcurrencyPreferenceIcon,
} from "./dogma-concurrency-preference-icon.js";
import {
	DogmaHandlerKindIcon,
	DogmaMessageKindIcon,
	handlerKinds,
	messageKinds,
} from "./dogma-kind-icons.js";

// The title of this page, which is also the section that holds the stories of
// each icon. A title has to be a literal for Storybook to read it, so the
// title below repeats this.
const section = "Icons/Dogma concepts";

const meta = {
	title: "Icons/Dogma concepts",

	// The docs page of this title is the entry that Storybook shows first in its
	// section. The story that the page draws is hidden from the sidebar.
	tags: ["!dev"],
	parameters: {
		docs: {
			page: () => (
				<>
					<Title />
					<Story />
				</>
			),
		},
	},
} satisfies Meta;

export default meta;

interface Card {
	/** The name of the component that draws the icon. */
	component: string;

	/** The props that choose the icon from the component's, if it has several. */
	props?: string;

	icon: React.ReactNode;
}

const concepts: Card[] = [
	{ component: "DogmaApplicationIcon", icon: <DogmaApplicationIcon /> },
	{ component: "DogmaClusterIcon", icon: <DogmaClusterIcon /> },
	{ component: "DogmaClusterNodeIcon", icon: <DogmaClusterNodeIcon /> },
	{ component: "DogmaEngineIcon", icon: <DogmaEngineIcon /> },
	{ component: "DogmaEventStreamIcon", icon: <DogmaEventStreamIcon /> },
	{
		component: "DogmaMessageEnvelopeIcon",
		icon: <DogmaMessageEnvelopeIcon />,
	},
	{ component: "DogmaMessageIcon", icon: <DogmaMessageIcon /> },
	{ component: "DogmaQueueIcon", icon: <DogmaQueueIcon /> },
	{ component: "DogmaSiteIcon", icon: <DogmaSiteIcon /> },
	{ component: "DogmaWorkloadIcon", icon: <DogmaWorkloadIcon /> },
];

const handlerKindCards: Card[] = handlerKinds.map((kind) => ({
	component: "DogmaHandlerKindIcon",
	props: `kind="${kind}"`,
	icon: <DogmaHandlerKindIcon kind={kind} />,
}));

const messageKindCards: Card[] = messageKinds.map((kind) => ({
	component: "DogmaMessageKindIcon",
	props: `kind="${kind}"`,
	icon: <DogmaMessageKindIcon kind={kind} />,
}));

const concurrencyPreferenceCards: Card[] = concurrencyPreferences.map(
	(preference) => ({
		component: "DogmaConcurrencyPreferenceIcon",
		props: `preference="${preference}"`,
		icon: <DogmaConcurrencyPreferenceIcon preference={preference} />,
	}),
);

/**
 * The name of a component, which may break into lines before any of its words,
 * such as before "Preference" in "DogmaConcurrencyPreferenceIcon", so that a
 * long name stays inside its card.
 */
function ComponentName({ name }: { name: string }) {
	return name.split(/(?=[A-Z])/).map((word, i) => (
		// The words of a name are in a fixed order, so the index is a stable key.
		// biome-ignore lint/suspicious/noArrayIndexKey: see above.
		<Fragment key={i}>
			{i > 0 && <wbr />}
			{word}
		</Fragment>
	));
}

/** A grid of cards, each linking to the docs of the component that draws its icon. */
function Cards({ cards }: { cards: Card[] }) {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,14rem)] gap-4">
			{cards.map(({ component, props, icon }) => (
				<a
					key={`${component} ${props}`}
					// The story is drawn in a frame, so the link has to leave it.
					target="_top"
					href={`./?path=/docs/${toId(`${section}/${component}`, "docs")}`}
					className="flex flex-col items-center gap-2 rounded-lg border border-line px-2 py-4 hover:bg-surface-inset"
				>
					<span className="*:size-8">{icon}</span>
					<code className="text-center text-sm underline">
						<ComponentName name={component} />
					</code>
					<code className="h-4 text-xs text-foreground-subtlest">{props}</code>
				</a>
			))}
		</div>
	);
}

/** A titled part of the page, with a sentence that describes its contents. */
function Section({
	title,
	children,
	cards,
}: {
	title: string;
	children: React.ReactNode;
	cards: Card[];
}) {
	return (
		<section className="flex flex-col gap-4">
			<div className="flex max-w-prose flex-col gap-1">
				<h2 className="text-lg font-semibold">{title}</h2>
				<p>{children}</p>
			</div>
			<Cards cards={cards} />
		</section>
	);
}

export const Overview = {
	name: "Overview",
	render: () => (
		<div className="flex flex-col gap-10">
			<section className="flex flex-col gap-4">
				<p className="max-w-prose">
					A concept icon stands for one of the concepts of a Dogma system, such
					as an engine or a queue. A concept always has the same icon, so that
					someone who learns it in one interface knows it in the next. Use these
					components, and not a different icon, wherever an interface shows the
					concept. Each icon is drawn in the text color.
				</p>
				<Cards cards={concepts} />
			</section>

			<Section title="Handler kinds" cards={handlerKindCards}>
				A handler is the part of an application that handles messages. Each kind
				of handler has its own icon, which <code>DogmaHandlerKindIcon</code>{" "}
				chooses by its <code>kind</code> prop.
			</Section>

			<Section title="Message kinds" cards={messageKindCards}>
				A message is a command, an event or a deadline. Each kind has its own
				icon, which <code>DogmaMessageKindIcon</code> chooses by its{" "}
				<code>kind</code> prop. <code>DogmaMessageIcon</code>, above, stands for
				a message of any kind.
			</Section>

			<Section
				title="Concurrency preferences"
				cards={concurrencyPreferenceCards}
			>
				An integration or a projection can tell its engine whether to handle
				several messages at once. Each preference has its own icon, which{" "}
				<code>DogmaConcurrencyPreferenceIcon</code> chooses by its{" "}
				<code>preference</code> prop.
			</Section>
		</div>
	),
};
