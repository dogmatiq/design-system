import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
	type Appearance,
	choiceToFlip,
	currentAppearance,
	keepChoice,
	systemAppearance,
} from "../theme/appearance.js";

export interface ThemeToggleProps {
	/**
	 * Classes to add to the button, for how it fits into the page.
	 */
	className?: string;
}

// The toggle redraws when the page's colors change: when the browser's
// preference changes, or when anything sets `data-theme`, such as the toggle.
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
 * ThemeToggle is a switch that flips the page between light and dark colors. It
 * is on while the page is drawn in dark colors. Its thumb carries a sun or a
 * moon, for the colors that the page is drawn in now, and a click moves the
 * thumb and changes the colors to match.
 *
 * ```tsx
 * <ThemeToggle />
 * ```
 *
 * A page follows the browser's preference until the viewer clicks the toggle.
 * The click stores the colors that it changes the page to, in this browser's
 * storage, and the page uses them the next time it opens. The exception is a
 * click that changes the page to the colors that the browser prefers. That
 * click removes the stored colors instead, so that the page follows the
 * browser's preference again, including when it changes.
 *
 * To avoid a flash of the wrong colors as the page opens, apply the stored
 * choice before the page is drawn. In a Vite app, add `dogmatiqTheme` from
 * `@dogmatiq/design-system/vite` to the plugins. Otherwise, put
 * `themeInitScript` from `@dogmatiq/design-system/theme-init` in a `<script>`
 * element at the start of the `<head>`.
 *
 * A ThemeToggle takes only `className`.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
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
