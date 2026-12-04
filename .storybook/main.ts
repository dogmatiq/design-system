import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
	framework: "@storybook/react-vite",
	stories: ["../components/**/*.stories.tsx", "../components/**/*.mdx"],
	addons: ["@storybook/addon-docs", "@storybook/addon-themes"],

	// Tailwind is added here rather than in a vite.config.ts, because the
	// shared makefiles treat a project with one as a Vite application.
	viteFinal(config) {
		config.plugins = [...(config.plugins ?? []), tailwindcss()];
		return config;
	},
};

export default config;
