import {
	AlarmClock,
	Box,
	Database,
	type LucideProps,
	Plug,
	Send,
	Waypoints,
	Zap,
} from "lucide-react";

/** The kinds of handler in a Dogma application. */
export type HandlerKind =
	| "aggregate"
	| "process"
	| "integration"
	| "projection";

const handlerIcons = {
	aggregate: Box,
	process: Waypoints,
	integration: Plug,
	projection: Database,
} satisfies Record<HandlerKind, unknown>;

/** The kinds of handler in a Dogma application. */
export const handlerKinds = Object.keys(handlerIcons) as HandlerKind[];

export interface DogmaHandlerKindIconProps extends LucideProps {
	/**
	 * The kind of handler that the icon is for.
	 */
	kind: HandlerKind;
}

/**
 * DogmaHandlerKindIcon draws the icon of a kind of handler, which is a part of
 * a Dogma application that handles its messages.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`,
 * as well as `kind`, which is one of the kinds below.
 *
 * ### `aggregate`
 *
 * An aggregate enforces the application's business rules for each of its
 * instances.
 *
 * > **Rationale:** The icon is a closed box. An aggregate encloses the state of
 * > each of its instances, and lets that state change only by its rules.
 *
 * ### `process`
 *
 * A process coordinates a workflow that takes place over time.
 *
 * > **Rationale:** The icon is points joined by a path. A process moves from
 * > step to step over time, as a path passes through several stops.
 *
 * ### `integration`
 *
 * An integration interacts with external systems on the application's behalf.
 *
 * > **Rationale:** The icon is a plug. A plug connects a device to something
 * > outside it, as an integration connects the application to external systems.
 *
 * ### `projection`
 *
 * A projection builds a view of the application's state in an external system.
 *
 * > **Rationale:** The icon is a database. A database is the usual place to
 * > keep a view of the application's state, and a projection builds such a view
 * > in an external system.
 */
export function DogmaHandlerKindIcon({
	kind,
	...props
}: DogmaHandlerKindIconProps) {
	const Icon = handlerIcons[kind];
	return <Icon {...props} />;
}

/** The kinds of message in a Dogma application. */
export type MessageKind = "command" | "event" | "deadline";

const messageIcons = {
	command: Send,
	event: Zap,
	deadline: AlarmClock,
} satisfies Record<MessageKind, unknown>;

/** The kinds of message in a Dogma application. */
export const messageKinds = Object.keys(messageIcons) as MessageKind[];

export interface DogmaMessageKindIconProps extends LucideProps {
	/**
	 * The kind of message that the icon is for.
	 */
	kind: MessageKind;
}

/**
 * DogmaMessageKindIcon draws the icon of a kind of message.
 *
 * It is compatible with Lucide's icons, and takes their props, `LucideProps`,
 * as well as `kind`, which is one of the kinds below.
 *
 * ### `command`
 *
 * A command asks the application to do something.
 *
 * > **Rationale:** The icon is a paper plane, which is sent from one place to
 * > another. A command is sent to an application to tell it to act.
 *
 * ### `event`
 *
 * An event records that something has happened in the application.
 *
 * > **Rationale:** The icon is a lightning bolt, which strikes at one moment
 * > and is over. An event records something that has already happened.
 *
 * ### `deadline`
 *
 * A deadline is a message that a process schedules for itself, to be delivered
 * at a later time.
 *
 * > **Rationale:** The icon is an alarm clock, which rings at a time that was
 * > set beforehand. A deadline is delivered at a time that its process chose.
 */
export function DogmaMessageKindIcon({
	kind,
	...props
}: DogmaMessageKindIconProps) {
	const Icon = messageIcons[kind];
	return <Icon {...props} />;
}
