import {
	DocsContainer,
	type DocsContainerProps,
} from "@storybook/addon-docs/blocks";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import type { Preview } from "@storybook/react-vite";
import { type PropsWithChildren, useEffect, useState } from "react";
import { themes } from "storybook/theming";
import "./preview.css";

/** Returns the theme that the toolbar has chosen, which is on the root. */
function useChosenTheme(): "light" | "dark" {
	const root = document.documentElement;
	const read = () => (root.dataset.theme === "dark" ? "dark" : "light");
	const [theme, setTheme] = useState(read);

	useEffect(() => {
		const observer = new MutationObserver(() => setTheme(read()));
		observer.observe(root, {
			attributes: true,
			attributeFilter: ["data-theme"],
		});
		return () => observer.disconnect();
	});

	return theme;
}

/**
 * A documentation page that follows the toolbar's theme. Storybook draws a
 * page's text, code and tables in a theme of its own, which would otherwise
 * stay light while the components on the page are dark.
 */
function ThemedDocsContainer(props: PropsWithChildren<DocsContainerProps>) {
	const theme = useChosenTheme();
	return (
		<DocsContainer
			{...props}
			theme={theme === "dark" ? themes.dark : themes.light}
		/>
	);
}

const preview: Preview = {
	tags: ["autodocs"],

	// The tokens switch between light and dark with data-theme on the root.
	decorators: [
		withThemeByDataAttribute({
			themes: { light: "light", dark: "dark" },
			defaultTheme: "light",
			attributeName: "data-theme",
			parentSelector: "html",
		}),
	],

	parameters: {
		docs: { container: ThemedDocsContainer },

		// The theme sets the page's background, so Storybook's own is turned off.
		backgrounds: { disable: true },

		options: {
			storySort: {
				// Everything is sorted by name, except that the primitives, which are
				// for building components and not for using directly, come last.
				method: "alphabetical",
				order: ["*", "Primitive"],
			},
		},
	},
};

export default preview;
