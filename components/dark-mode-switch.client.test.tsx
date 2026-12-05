// @vitest-environment happy-dom

/**
 * Checks what a dark mode switch does in a browser: it shows the page's theme,
 * follows the theme as it changes, slides its thumb when the theme changes, and
 * changes the page's theme when clicked.
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeStorageKey } from "../theme/init.js";
import { DarkModeSwitch } from "./dark-mode-switch.js";

// React only runs updates inside `act` when it is told that it is in a test.
(
	globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * A fake of the browser's `prefers-color-scheme` and `prefers-reduced-motion`
 * settings, which a test can change.
 */
class FakeBrowserTheme {
	dark = false;
	reducedMotion = false;
	listeners = new Set<() => void>();

	set(dark: boolean) {
		this.dark = dark;
		for (const listener of this.listeners) {
			listener();
		}
	}

	matchMedia = (query: string) => ({
		matches: query.includes("reduced-motion") ? this.reducedMotion : this.dark,
		addEventListener: (_: string, listener: () => void) => {
			this.listeners.add(listener);
		},
		removeEventListener: (_: string, listener: () => void) => {
			this.listeners.delete(listener);
		},
	});
}

let browser: FakeBrowserTheme;
let animate: ReturnType<typeof vi.fn>;
let container: HTMLElement;
let root: Root;

beforeEach(() => {
	browser = new FakeBrowserTheme();
	animate = vi.fn();
	HTMLElement.prototype.animate =
		animate as unknown as typeof HTMLElement.prototype.animate;
	window.matchMedia = browser.matchMedia as unknown as typeof window.matchMedia;
	document.documentElement.removeAttribute("data-theme");
	window.localStorage.clear();

	container = document.createElement("div");
	document.body.append(container);
	root = createRoot(container);
});

afterEach(() => {
	act(() => root.unmount());
	container.remove();
});

function render() {
	act(() => root.render(<DarkModeSwitch />));
	return container.querySelector("button") as HTMLButtonElement;
}

function on(button: HTMLButtonElement) {
	return button.getAttribute("aria-checked") === "true";
}

describe("DarkModeSwitch", () => {
	it("is off while the page uses the light theme", () => {
		expect(on(render())).toBe(false);
	});

	it("is on while the browser prefers the dark theme", () => {
		browser.dark = true;

		expect(on(render())).toBe(true);
	});

	it("is on while the page's theme is dark, whatever the browser prefers", () => {
		document.documentElement.setAttribute("data-theme", "dark");

		expect(on(render())).toBe(true);
	});

	it("follows the browser's theme as it changes", () => {
		const button = render();

		act(() => browser.set(true));
		expect(on(button)).toBe(true);

		act(() => browser.set(false));
		expect(on(button)).toBe(false);
	});

	it("follows a theme that something else sets on the page", async () => {
		const button = render();

		await act(async () => {
			document.documentElement.setAttribute("data-theme", "dark");
		});

		expect(on(button)).toBe(true);
	});

	it("changes the page to the other theme, and stores it, when clicked", async () => {
		const button = render();

		await act(async () => button.click());

		expect(on(button)).toBe(true);
		expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
		expect(window.localStorage.getItem(themeStorageKey)).toBe("dark");
	});

	it("follows the browser again when clicked into the browser's theme", async () => {
		const button = render();
		await act(async () => button.click());

		await act(async () => button.click());

		expect(on(button)).toBe(false);
		expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
		expect(window.localStorage.getItem(themeStorageKey)).toBeNull();
	});

	it("doesn't slide the thumb when it is first drawn", () => {
		browser.dark = true;
		render();

		expect(animate).not.toHaveBeenCalled();
	});

	it("slides the thumb from where it was to where it is when the theme changes", () => {
		const button = render();
		const thumb = button.querySelector("span") as HTMLElement;
		const off = thumb.style.translate;

		act(() => browser.set(true));
		const on = thumb.style.translate;
		expect(on).not.toBe(off);
		expect(animate).toHaveBeenCalledTimes(1);
		expect(animate).toHaveBeenLastCalledWith(
			{ translate: [off, on] },
			expect.anything(),
		);

		act(() => browser.set(false));
		expect(thumb.style.translate).toBe(off);
		expect(animate).toHaveBeenCalledTimes(2);
		expect(animate).toHaveBeenLastCalledWith(
			{ translate: [on, off] },
			expect.anything(),
		);
	});

	it("doesn't slide the thumb when the viewer prefers reduced motion", () => {
		const button = render();
		browser.reducedMotion = true;

		act(() => browser.set(true));

		expect(on(button)).toBe(true);
		expect(animate).not.toHaveBeenCalled();
	});

	it("stops listening to the browser when it is removed", () => {
		render();
		expect(browser.listeners.size).toBe(1);

		act(() => root.unmount());

		expect(browser.listeners.size).toBe(0);
	});
});
