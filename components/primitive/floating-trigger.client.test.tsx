// @vitest-environment happy-dom

/**
 * Checks that the content of a floating trigger stays open while the focus is in
 * its child or in the content, and closes when something else is focused.
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FloatingTrigger } from "./floating-trigger.js";

// React only runs updates inside `act` when it is told that it is in a test.
(
	globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;

/** Returns the element on the page that has some text. */
function element(text: string): HTMLElement {
	const found = [...document.querySelectorAll<HTMLElement>("a, button")].find(
		(e) => e.textContent === text,
	);
	if (!found) {
		throw new Error(`nothing says "${text}"`);
	}
	return found;
}

/** Moves the focus, and lets long enough pass for the content to close. */
function focus(text: string) {
	act(() => {
		element(text).focus();
		vi.advanceTimersByTime(1000);
	});
}

/** Returns whether the content is open. */
function isOpen(): boolean {
	return document.body.textContent?.includes("In the content") ?? false;
}

beforeEach(() => {
	vi.useFakeTimers();

	const container = document.createElement("div");
	document.body.append(container);
	root = createRoot(container);

	act(() => {
		// The trigger is in a dialog, so its content is drawn inside the dialog
		// too.
		root.render(
			<dialog open>
				<FloatingTrigger
					content={<button type="button">In the content</button>}
				>
					{({ props }) => (
						<span {...props}>
							<a href="/one">First in the child</a>
							<a href="/two">Second in the child</a>
						</span>
					)}
				</FloatingTrigger>
				<button type="button">Elsewhere</button>
			</dialog>,
		);
	});

	// A click that no mouse made is a tap, which opens the content.
	focus("First in the child");
	act(() => {
		element("First in the child").click();
		vi.advanceTimersByTime(1000);
	});
});

afterEach(() => {
	act(() => root.unmount());
	document.body.replaceChildren();
	vi.useRealTimers();
});

describe("FloatingTrigger's content", () => {
	it("stays open when the focus moves into it", () => {
		focus("In the content");

		expect(isOpen()).toBe(true);
	});

	// A press in the content can focus the dialog that the content is in.
	it("stays open when the focus moves to a dialog that it is in", () => {
		const dialog = document.querySelector("dialog") as HTMLDialogElement;

		act(() => {
			dialog.focus();
			vi.advanceTimersByTime(1000);
		});

		expect(document.activeElement).toBe(dialog);
		expect(isOpen()).toBe(true);
	});

	// Safari doesn't focus a button that is pressed, so the child can lose the
	// focus to nothing just before the button is clicked.
	it("stays open when the child loses the focus to nothing", () => {
		act(() => {
			element("First in the child").blur();
			vi.advanceTimersByTime(1000);
		});

		expect(isOpen()).toBe(true);
	});

	// A button that is disabled while it does its work loses the focus.
	it("stays open when a button in it loses the focus to nothing", () => {
		focus("In the content");
		act(() => {
			element("In the content").blur();
			vi.advanceTimersByTime(1000);
		});

		expect(isOpen()).toBe(true);
	});

	it("stays open when the focus moves within the child", () => {
		focus("Second in the child");

		expect(isOpen()).toBe(true);
	});

	it("stays open when the focus moves from it back to the child", () => {
		focus("In the content");
		focus("First in the child");

		expect(isOpen()).toBe(true);
	});

	it("closes when the focus leaves the child for somewhere else", () => {
		focus("Elsewhere");

		expect(isOpen()).toBe(false);
	});

	it("closes when the focus leaves the content for somewhere else", () => {
		focus("In the content");
		focus("Elsewhere");

		expect(isOpen()).toBe(false);
	});
});
