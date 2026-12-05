import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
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

// The dimensions of the switch. The thumb sits against one end of the track's
// inside, and its travel is the rest of the width of the track's inside.
const trackWidth = "2.75rem";
const trackBorder = "1px";
const thumbSize = "1.125rem";
const thumbInset = "0.125rem";
const thumbTravel = `calc(${trackWidth} - 2 * ${trackBorder} - ${thumbSize} - 2 * ${thumbInset})`;

// The thumb's position, as a value for the CSS `translate` property.
const thumbPosition = (dark: boolean) => (dark ? thumbTravel : "0px");

// Slides the thumb to its position for the given state.
function slideThumb(thumb: HTMLElement, dark: boolean) {
	if (
		typeof thumb.animate !== "function" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		return;
	}

	thumb.animate(
		{ translate: [thumbPosition(!dark), thumbPosition(dark)] },
		{ duration: 150, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
	);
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

	const thumb = useRef<HTMLSpanElement>(null);
	const wasDark = useRef(dark);
	useLayoutEffect(() => {
		if (wasDark.current !== dark && thumb.current) {
			slideThumb(thumb.current, dark);
		}
		wasDark.current = dark;
	}, [dark]);

	return (
		<button
			type="button"
			role="switch"
			aria-checked={dark}
			aria-label="Dark mode"
			onClick={flipTheme}
			style={{ width: trackWidth, borderWidth: trackBorder }}
			className={`relative inline-flex h-6 items-center rounded-full border transition-colors motion-reduce:transition-none border-line-subtle bg-surface-inset hover:border-line ${className ?? ""}`}
		>
			<span
				ref={thumb}
				aria-hidden="true"
				style={{
					width: thumbSize,
					height: thumbSize,
					left: thumbInset,
					translate: thumbPosition(dark),
				}}
				className={`absolute inset-y-0 my-auto flex items-center justify-center rounded-full bg-surface-raised shadow-sm ${dark ? "text-accent" : "text-foreground-subtle"}`}
			>
				<Icon className="size-3" />
			</span>
		</button>
	);
}
