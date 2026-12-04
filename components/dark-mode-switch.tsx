import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
	type Appearance,
	choiceToFlip,
	currentAppearance,
	keepChoice,
	systemAppearance,
} from "../theme/appearance.js";

export interface DarkModeSwitchProps {
	/**
	 * Classes to add to the button, for how it fits into the page.
	 */
	className?: string;
}

// The switch redraws when the page's colors change: when the browser's
// preference changes, or when anything sets `data-theme`, such as the switch.
function subscribe(listener: () => void): () => void {
	const query = window.matchMedia("(prefers-color-scheme: dark)");
	query.addEventListener("change", listener);

	const observer = new MutationObserver(listener);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});

	return () => {
		query.removeEventListener("change", listener);
		observer.disconnect();
	};
}

function flip() {
	keepChoice(choiceToFlip(currentAppearance(), systemAppearance()));
}

/**
 * DarkModeSwitch is a switch that chooses between dark and light colors for the
 * page. The page is drawn in dark colors when the switch is on, and in light
 * colors when it is off. Its thumb shows a moon when the switch is on, and a sun
 * when it is off.
 *
 * ```tsx
 * <DarkModeSwitch />
 * ```
 *
 * A page follows the browser's preference until the viewer clicks the switch. A
 * click changes the page to the other colors, and the switch stores them in this
 * browser's storage.
 *
 * The page keeps those colors even if the browser's preference changes. For
 * example, say the browser prefers light and the viewer switches the page to
 * dark. The page stays dark when the browser starts to prefer dark, and when it
 * goes back to light.
 *
 * To go back to following the browser, the viewer switches the page to the
 * colors that the browser prefers. The switch then forgets the stored colors,
 * and the page changes colors with the browser again. The switch doesn't show
 * whether the page follows the browser or keeps its own colors.
 *
 * The switch stores the colors but doesn't read them back, so an app that uses
 * it has to apply them when the page opens, before the page is drawn. Without
 * that, the page forgets the viewer's choice every time it opens. There are two
 * ways to do it:
 *
 * - In a Vite app, add the `dogmatiqTheme` plugin, from
 *   `@dogmatiq/design-system/vite`.
 * - In any other app, put `themeInitScript`, from
 *   `@dogmatiq/design-system/theme-init`, in a `<script>` element at the start
 *   of the `<head>`.
 *
 * A DarkModeSwitch takes only `className`.
 */
export function DarkModeSwitch({ className }: DarkModeSwitchProps) {
	const appearance = useSyncExternalStore(
		subscribe,
		currentAppearance,
		(): Appearance => "light",
	);

	const dark = appearance === "dark";
	const Icon = dark ? Moon : Sun;

	return (
		<button
			type="button"
			role="switch"
			aria-checked={dark}
			aria-label="Dark mode"
			onClick={flip}
			className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors motion-reduce:transition-none ${dark ? "border-accent bg-accent" : "border-line-subtle bg-surface-inset hover:border-line"} ${className ?? ""}`}
		>
			<span
				aria-hidden="true"
				className={`absolute top-0.5 left-0.5 flex size-[18px] items-center justify-center rounded-full bg-surface-raised shadow-sm transition-transform motion-reduce:transition-none ${dark ? "translate-x-5 text-accent" : "text-foreground-subtle"}`}
			>
				<Icon className="size-3" />
			</span>
		</button>
	);
}
