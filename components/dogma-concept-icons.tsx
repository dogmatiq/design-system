import {
	Blocks,
	ClipboardList,
	Cpu,
	createLucideIcon,
	Inbox,
	type LucideProps,
	Mail,
	MapPin,
	Network,
	Waves,
} from "lucide-react";

/**
 * The icon of a node, which is the icon of a cluster with the box of one of its
 * members filled.
 */
const Node = createLucideIcon("node", [
	[
		"rect",
		{ x: "16", y: "16", width: "6", height: "6", rx: "1", key: "box-1" },
	],
	[
		"rect",
		{
			x: "2",
			y: "16",
			width: "6",
			height: "6",
			rx: "1",
			fill: "currentColor",
			key: "box-2",
		},
	],
	["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "box-3" }],
	["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "bar" }],
	["path", { d: "M12 12V8", key: "stem" }],
]);

/**
 * The icon of a message, which is an envelope tilted upward, with two lines
 * trailing behind it.
 *
 * The envelope is drawn smaller than Lucide's `Mail`, and is turned 12 degrees
 * about its center. The lines stay straight.
 */
const Message = createLucideIcon("message", [
	[
		"rect",
		{
			x: "7.5",
			y: "6",
			width: "14.5",
			height: "12",
			rx: "2",
			transform: "rotate(-12 14.75 12)",
			key: "envelope",
		},
	],
	[
		"path",
		{
			d: "m7.5 8.5 7 4.5 7.5-4.5",
			transform: "rotate(-12 14.75 12)",
			key: "flap",
		},
	],
	["path", { d: "M2 12.5h3", key: "trail-1" }],
	["path", { d: "M3 16h2.5", key: "trail-2" }],
]);

/**
 * DogmaSiteIcon draws the icon of a site, which is the place that an
 * application is installed within. The messages of an application carry the
 * site, so that messages from different installations of the same application
 * can be told apart.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is a map pin, which marks a place. A site is named
 * > vaguely on purpose. It might be a region, an environment or a street, so
 * > an icon of a building or of the globe would suit some sites and not
 * > others. A pin says only that this is a place.
 */
export function DogmaSiteIcon(props: LucideProps) {
	return <MapPin {...props} />;
}

/**
 * DogmaApplicationIcon draws the icon of an application, which is a
 * collection of related message handlers that together define the logic for
 * a specific business domain.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is a set of blocks fitted together, as the handlers
 * > of an application are parts that make up one whole.
 */
export function DogmaApplicationIcon(props: LucideProps) {
	return <Blocks {...props} />;
}

/**
 * DogmaEngineIcon draws the icon of an engine, which is the software that an
 * application runs on.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is a processor chip. The chip is the part of a
 * > computer that runs programs, as an engine runs an application.
 */
export function DogmaEngineIcon(props: LucideProps) {
	return <Cpu {...props} />;
}

/**
 * DogmaClusterIcon draws the icon of a cluster, which is a group of nodes that
 * share the work of one application. A node is one running process of an
 * engine.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is three boxes joined by lines. Each box stands for
 * > a node, and the lines join the nodes that work together as one cluster.
 */
export function DogmaClusterIcon(props: LucideProps) {
	return <Network {...props} />;
}

/**
 * DogmaClusterNodeIcon draws the icon of a node, which is one running process
 * of an engine, as a member of its cluster.
 *
 * It is drawn in Lucide's style, and is compatible with its icons: it takes
 * their props, `LucideProps`.
 *
 * > **Rationale:** The icon is the cluster icon with one of its boxes filled in.
 * > The filled box is this node, and the empty boxes are the other nodes of its
 * > cluster, so the icon shows one member standing out within the group.
 */
export function DogmaClusterNodeIcon(props: LucideProps) {
	return <Node {...props} />;
}

/**
 * DogmaWorkloadIcon draws the icon of a workload, which is a share of an
 * application's work that one node of a cluster owns. The nodes of a cluster
 * divide the work of their application between them as workloads.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is a clipboard with a list, which is how work is
 * > handed to someone to do. A workload is work that has been handed to one
 * > node.
 */
export function DogmaWorkloadIcon(props: LucideProps) {
	return <ClipboardList {...props} />;
}

/**
 * DogmaQueueIcon draws the icon of a queue, which holds the messages that
 * are waiting to be handled.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is an inbox tray. An inbox is where items wait until
 * > someone deals with them, as a queue holds messages until they are handled.
 */
export function DogmaQueueIcon(props: LucideProps) {
	return <Inbox {...props} />;
}

/**
 * DogmaEventStreamIcon draws the icon of an event stream, which is an
 * immutable, ordered sequence of events.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is lines of waves, which is how a stream of water
 * > is drawn. A stream of water moves in one direction, as the events of an
 * > event stream follow one another in a fixed order.
 */
export function DogmaEventStreamIcon(props: LucideProps) {
	return <Waves {...props} />;
}

/**
 * DogmaMessageIcon draws the icon of a message of any kind, which is a
 * request for an action within an application, or a record of one that has
 * taken place.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is an envelope tilted upward, with two lines
 * > trailing behind it, so that it looks as if it is moving. A message is sent
 * > from one place to another, so the icon shows a message on its way, drawn as
 * > an envelope. The icon stands for the message itself, of any kind. The
 * > envelope that holds a message has its own icon, an envelope that stays
 * > still, so the two icons differ by the motion.
 */
export function DogmaMessageIcon(props: LucideProps) {
	return <Message {...props} />;
}

/**
 * DogmaMessageEnvelopeIcon draws the icon of a message envelope, which is a
 * container for a Dogma message and its meta-data, such as where the message
 * came from.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`.
 *
 * > **Rationale:** The icon is an envelope, as the concept is: a cover that holds
 * > a message and carries its meta-data.
 */
export function DogmaMessageEnvelopeIcon(props: LucideProps) {
	return <Mail {...props} />;
}
