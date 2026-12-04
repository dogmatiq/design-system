import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { currentTheme, flipTheme, type Theme } from "../theme/page-theme.js";

export interface DarkModeSwitchProps {
	/**
	 * Classes to add to the button, for how it fits into the page.
	 */
	className?: string;
}

// The switch redraws when the page's theme changes: when the browser's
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

/**
 * DarkModeSwitch is a switch that turns dark mode on or off for the page. Dark
 * mode draws the page in the dark theme, with a moon on the switch's thumb.
 * Without it, the page uses the light theme, with a sun on the thumb.
 *
 * ```tsx
 * <DarkModeSwitch />
 * ```
 *
 * A page follows the browser's theme until the viewer clicks the switch. A click
 * changes the page to the other theme, and the switch stores that theme in this
 * browser's storage.
 *
 * The page keeps the stored theme even if the browser's theme changes. For
 * example, say the browser prefers light and the viewer switches the page to
 * dark. The page stays dark when the browser starts to prefer dark, and when it
 * goes back to light.
 *
 * To go back to following the browser, the viewer switches the page to the
 * browser's theme. The switch then forgets the stored theme, and the page
 * changes theme with the browser again. The switch doesn't show whether the page
 * follows the browser or keeps its own theme.
 *
 * > **Setup is required.** The switch stores the theme in the browser's storage,
 * > but it doesn't apply the stored theme when a page opens. An app that uses
 * > the switch has to do that itself, before the page is drawn. Without it, the
 * > page forgets the stored theme every time it opens. This package provides a
 * > script and a Vite plugin for it, and the
 * > [Setup](?path=/docs/darkmodeswitch--setup) page shows how to use them.
 *
 * A DarkModeSwitch takes only `className`.
 */
export function DarkModeSwitch({ className }: DarkModeSwitchProps) {
	const theme = useSyncExternalStore(
		subscribe,
		currentTheme,
		(): Theme => "light",
	);

	const dark = theme === "dark";
	const Icon = dark ? Moon : Sun;

	return (
		<button
			type="button"
			role="switch"
			aria-checked={dark}
			aria-label="Dark mode"
			onClick={flipTheme}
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
