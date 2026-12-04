<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://dogmatiq.io/res/img/dynamic/repo/design-system/banner/dark.svg">
  <img alt="Dogmatiq design-system" src="https://dogmatiq.io/res/img/dynamic/repo/design-system/banner/light.svg" height="44">
</picture>

Design tokens and React components for Dogmatiq's web interfaces.

[![Latest version](https://dogmatiq.io/res/img/dynamic/repo/design-system/badge/semver.svg)](https://github.com/dogmatiq/design-system/releases)
[![Build status](https://dogmatiq.io/res/img/dynamic/repo/design-system/badge/build.svg)](https://github.com/dogmatiq/design-system/actions/workflows/ci.yml)

</div>

Design tokens are the colors, fonts and shadow that every interface shares.

## Usage

```sh
pnpm add @dogmatiq/design-system
```

Your application needs a build tool, such as [Vite], that can import CSS from a
package.

With [Tailwind CSS] 4, import the theme after Tailwind itself. It loads the
tokens and the fonts too:

```css
@import "tailwindcss";
@import "@dogmatiq/design-system/theme/tailwind.css";
```

Without Tailwind CSS, import the tokens and the fonts:

```css
@import "@dogmatiq/design-system/theme/tokens.css";
@import "@dogmatiq/design-system/theme/fonts.css";
```

## Components

The React components need React 19 and Tailwind CSS 4, with the theme
imported as above. The theme tells Tailwind where the components' classes are,
so don't add an `@source` line for this package yourself. Import the components
from `components`:

```tsx
import { DogmatiqWordmark } from "@dogmatiq/design-system/components";
```

Primitives are the building blocks that other components are made from. The
`components` import doesn't include them. Import them from
`components/primitive` instead. For example, `FloatingSurface` is the surface
that floating content is drawn on:

```tsx
import { FloatingSurface } from "@dogmatiq/design-system/components/primitive";
```

The components are documented in the Storybook.

## Contents

- [`components`] — the React components.
- [`theme`] — the theme, light and dark:
  - [`tokens.css`] — the tokens, as CSS custom properties.
  - [`fonts.css`] — the fonts that the tokens name.
  - [`tailwind.css`] — the theme for Tailwind CSS, with classes for the tokens.
  - The script and the Vite plugin that apply a viewer's stored theme before the
    page is drawn, which `DarkModeSwitch` needs.

<!-- references -->

[`components`]: components/
[`fonts.css`]: theme/fonts.css
[tailwind css]: https://tailwindcss.com
[`tailwind.css`]: theme/tailwind.css
[`theme`]: theme/
[`tokens.css`]: theme/tokens.css
[vite]: https://vite.dev
