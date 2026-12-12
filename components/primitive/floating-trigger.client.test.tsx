// @vitest-environment happy-dom

/**
 * Checks when the content of a floating trigger opens and closes, for the cases
 * that matter to the people who use it: how the focus moves in and out of the
 * content, a mouse press on the anchor, and Escape.
 *
 * The events are made by hand, so each test says which real event it stands for.
 */

import { act, createRef } from "react";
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

/** Runs something, and lets long enough pass for any timers to finish. */
function run(action: () => void) {
	act(() => {
		action();
		vi.advanceTimersByTime(1000);
	});
}

/** Moves the focus to the element that has some text. */
function focus(text: string) {
	run(() => element(text).focus());
}

/** Sends a pointer event, as a mouse or a finger sends it. */
function pointer(
	text: string,
	type: "pointerdown" | "pointerover",
	pointerType: "mouse" | "touch",
) {
	run(() => {
		element(text).dispatchEvent(
			new PointerEvent(type, { bubbles: true, pointerType, button: 0 }),
		);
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
		// The triggers are in a dialog, so their content is drawn inside the
		// dialog too.
		root.render(
			<dialog open>
				<FloatingTrigger
					content={<button type="button">In the content</button>}
				>
					{({ getProps }) => (
						<span {...getProps()}>
							<a href="/one">First in the anchor</a>
							<a href="/two">Second in the anchor</a>
						</span>
					)}
				</FloatingTrigger>
				<FloatingTrigger
					content={<button type="button">In the other content</button>}
				>
					{({ getProps }) => (
						<button type="button" {...getProps()}>
							Other anchor
						</button>
					)}
				</FloatingTrigger>
				<button type="button">Elsewhere</button>
			</dialog>,
		);
	});
});

afterEach(() => {
	act(() => root.unmount());
	document.body.replaceChildren();
	vi.useRealTimers();
});

describe("FloatingTrigger's content", () => {
	it("opens when the anchor is focused with the keyboard", () => {
		focus("First in the anchor");

		expect(isOpen()).toBe(true);
	});

	// A mouse press on the anchor focuses it too. The press closes the content,
	// and that focus must not open it again.
	it("stays closed when the anchor is focused by a mouse press", () => {
		pointer("First in the anchor", "pointerdown", "mouse");
		focus("First in the anchor");

		expect(isOpen()).toBe(false);
	});

	// A tap is a press by a finger, followed by a click.
	it("opens when the anchor is tapped, and closes when it's tapped again", () => {
		pointer("First in the anchor", "pointerdown", "touch");
		run(() => element("First in the anchor").click());
		expect(isOpen()).toBe(true);

		pointer("First in the anchor", "pointerdown", "touch");
		run(() => element("First in the anchor").click());
		expect(isOpen()).toBe(false);
	});

	// A browser sends "pointerover" and then "mouseenter" when a pointer reaches an
	// element. The second one goes to the anchor itself, which is the parent of
	// the link that this test points at.
	it("opens when the mouse pointer stays over the anchor, and not for a finger", () => {
		const anchor = element("First in the anchor").parentElement as HTMLElement;
		for (const pointerType of ["touch", "mouse"] as const) {
			pointer("First in the anchor", "pointerover", pointerType);
			run(() => anchor.dispatchEvent(new MouseEvent("mouseenter")));
			expect(isOpen()).toBe(pointerType === "mouse");
		}
	});

	it("closes when the mouse presses the anchor", () => {
		focus("First in the anchor");
		pointer("First in the anchor", "pointerdown", "mouse");

		expect(isOpen()).toBe(false);
	});

	it("closes when something else is pressed", () => {
		focus("First in the anchor");
		pointer("Elsewhere", "pointerdown", "mouse");

		expect(isOpen()).toBe(false);
	});

	// The same Escape press closes a modal dialog, unless it's prevented.
	it("closes when Escape is pressed, without the press closing a dialog", () => {
		focus("First in the anchor");
		const press = new KeyboardEvent("keydown", {
			key: "Escape",
			bubbles: true,
			cancelable: true,
		});
		run(() => document.dispatchEvent(press));

		expect(isOpen()).toBe(false);
		expect(press.defaultPrevented).toBe(true);
	});

	it("closes when other content opens", () => {
		focus("First in the anchor");
		focus("Other anchor");

		expect(isOpen()).toBe(false);
	});
});

describe("FloatingTrigger's content, as the focus moves", () => {
	it("stays open when the focus moves into it", () => {
		focus("First in the anchor");
		focus("In the content");

		expect(isOpen()).toBe(true);
	});

	it("stays open when the focus moves within the anchor", () => {
		focus("First in the anchor");
		focus("Second in the anchor");

		expect(isOpen()).toBe(true);
	});

	it("stays open when the focus moves from it back to the anchor", () => {
		focus("First in the anchor");
		focus("In the content");
		focus("First in the anchor");

		expect(isOpen()).toBe(true);
	});

	// Pressing text in the content, or a button in Safari, focuses the nearest
	// element around it that can be focused. That is the element that holds the
	// content.
	it("stays open when the element that holds it is focused", () => {
		focus("First in the anchor");
		const holder = element("In the content").parentElement as HTMLElement;
		run(() => holder.focus());

		expect(document.activeElement).toBe(holder);
		expect(isOpen()).toBe(true);
	});

	it("closes when the focus leaves the anchor for somewhere else", () => {
		focus("First in the anchor");
		focus("Elsewhere");

		expect(isOpen()).toBe(false);
	});

	it("closes when the focus leaves the content for somewhere else", () => {
		focus("First in the anchor");
		focus("In the content");
		focus("Elsewhere");

		expect(isOpen()).toBe(false);
	});
});

describe("FloatingTrigger's anchor", () => {
	// An anchor can have a `ref` of its own, as a `Tooltip`'s child can.
	it("passes the element that it draws to its own ref, once", () => {
		const object = createRef<HTMLElement>();
		const callback = vi.fn();
		const tree = (
			<>
				<FloatingTrigger content="One">
					{({ getProps }) => (
						<span id="with-object" {...getProps({ ref: object })}>
							A
						</span>
					)}
				</FloatingTrigger>
				<FloatingTrigger content="Two">
					{({ getProps }) => (
						<span id="with-callback" {...getProps({ ref: callback })}>
							B
						</span>
					)}
				</FloatingTrigger>
			</>
		);

		act(() => root.render(tree));
		act(() => root.render(tree));

		expect(object.current?.id).toBe("with-object");
		expect(callback).toHaveBeenCalledTimes(1);
		expect(callback).toHaveBeenCalledWith(
			document.getElementById("with-callback"),
		);
	});
});
