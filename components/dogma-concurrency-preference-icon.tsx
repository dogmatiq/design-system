import { createLucideIcon, type LucideProps } from "lucide-react";

/** The icon of a preference for minimizing concurrency. */
const Minimize = createLucideIcon("minimize-concurrency", [
	["path", { d: "m8 6 4-4 4 4", transform: "rotate(90 12 12)", key: "head" }],
	[
		"path",
		{
			d: "M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22",
			transform: "rotate(90 12 12)",
			key: "stem",
		},
	],
	["path", { d: "m20 22-5-5", transform: "rotate(90 12 12)", key: "branch" }],
]);

/** The icon of a preference for maximizing concurrency. */
const Maximize = createLucideIcon("maximize-concurrency", [
	["path", { d: "M16 3h5v5", transform: "rotate(90 12 12)", key: "head-1" }],
	["path", { d: "M8 3H3v5", transform: "rotate(90 12 12)", key: "head-2" }],
	[
		"path",
		{
			d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3",
			transform: "rotate(90 12 12)",
			key: "stem",
		},
	],
	["path", { d: "m15 9 6-6", transform: "rotate(90 12 12)", key: "branch" }],
]);

/** The concurrency preferences that a handler can have. */
export type ConcurrencyPreference = "maximize" | "minimize";

const concurrencyPreferenceIcons = {
	maximize: Maximize,
	minimize: Minimize,
} satisfies Record<ConcurrencyPreference, unknown>;

/** The concurrency preferences that a handler can have. */
export const concurrencyPreferences = Object.keys(
	concurrencyPreferenceIcons,
) as ConcurrencyPreference[];

export interface DogmaConcurrencyPreferenceIconProps extends LucideProps {
	/**
	 * The concurrency preference that the icon is for.
	 */
	preference: ConcurrencyPreference;
}

/**
 * DogmaConcurrencyPreferenceIcon draws the icon of a concurrency preference,
 * which is a hint that a handler gives to its engine about how to handle
 * several messages at the same time.
 *
 * It is drawn in Lucide's style, and is compatible with its icons: it takes
 * their props, `LucideProps`, as well as `preference`, which is one of the
 * preferences below.
 *
 * ### `maximize`
 *
 * The handler asks the engine to handle as many messages at once as it can, to
 * get the most throughput.
 *
 * > **Rationale:** The icon is one line that splits into several. A single flow
 * > of messages is spread over several lines, which are handled at the same
 * > time.
 *
 * ### `minimize`
 *
 * The handler asks the engine to try to handle messages one at a time, to
 * reduce conflicts and contention.
 *
 * > **Rationale:** The icon is several lines that join into one. Messages that
 * > could be handled at the same time are brought into a single line, and
 * > handled one after another.
 */
export function DogmaConcurrencyPreferenceIcon({
	preference,
	...props
}: DogmaConcurrencyPreferenceIconProps) {
	const Icon = concurrencyPreferenceIcons[preference];
	return <Icon {...props} />;
}
