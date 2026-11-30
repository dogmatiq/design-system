import { withThemeByDataAttribute } from "@storybook/addon-themes";
import type { Preview } from "@storybook/react-vite";
import "./preview.css";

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
		// The theme sets the page's background, so Storybook's own is turned off.
		backgrounds: { disable: true },
	},
};

export default preview;
