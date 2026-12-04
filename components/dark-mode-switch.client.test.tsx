// @vitest-environment happy-dom

/**
 * Checks what a dark mode switch does in a browser: it shows the page's theme,
 * follows the theme as it changes, and changes the page's theme when clicked.
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { themeStorageKey } from "../theme/init.js";
import { DarkModeSwitch } from "./dark-mode-switch.js";

// React only runs updates inside `act` when it is told that it is in a test.
(
	globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * A fake of the browser's `prefers-color-scheme` setting, which a test can
 * change.
 */
class FakeBrowserTheme {
	dark = false;
	listeners = new Set<() => void>();

	set(dark: boolean) {
		this.dark = dark;
		for (const listener of this.listeners) {
			listener();
		}
	}

	matchMedia = () => ({
		matches: this.dark,
		addEventListener: (_: string, listener: () => void) => {
			this.listeners.add(listener);
		},
		removeEventListener: (_: string, listener: () => void) => {
			this.listeners.delete(listener);
		},
	});
}

let browser: FakeBrowserTheme;
let container: HTMLElement;
let root: Root;

beforeEach(() => {
	browser = new FakeBrowserTheme();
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

	it("stops listening to the browser when it is removed", () => {
		render();
		expect(browser.listeners.size).toBe(1);

		act(() => root.unmount());

		expect(browser.listeners.size).toBe(0);
	});
});
