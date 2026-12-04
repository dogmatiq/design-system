import { themeInitScript } from "./init.js";

/**
 * The part of a Vite plugin that `dogmatiqTheme` uses. It is written out, so
 * that this package doesn't depend on Vite.
 */
export interface DogmatiqThemePlugin {
	name: string;
	transformIndexHtml(): {
		tag: "script";
		children: string;
		injectTo: "head-prepend";
	}[];
}

/**
 * dogmatiqTheme is a Vite plugin that applies the viewer's stored choice of
 * light or dark colors before the page is drawn, so that the page doesn't
 * change colors as it loads. It puts `themeInitScript` at the start of the
 * `<head>` of each of the app's pages. An app that uses `DarkModeSwitch` needs
 * it, or another way to run the script.
 *
 * ```ts
 * // vite.config.ts
 * import { dogmatiqTheme } from "@dogmatiq/design-system/vite";
 *
 * export default defineConfig({
 *   plugins: [dogmatiqTheme()],
 * });
 * ```
 */
export function dogmatiqTheme(): DogmatiqThemePlugin {
	return {
		name: "dogmatiq-theme",
		transformIndexHtml: () => [
			{ tag: "script", children: themeInitScript, injectTo: "head-prepend" },
		],
	};
}
