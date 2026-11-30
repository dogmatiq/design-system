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
@import "@dogmatiq/design-system/tailwind.css";
```

Without Tailwind CSS, import the tokens and the fonts:

```css
@import "@dogmatiq/design-system/tokens.css";
@import "@dogmatiq/design-system/fonts.css";
```

## Components

The React components need React 19 and Tailwind CSS 4, with the theme
imported as above. The theme tells Tailwind to generate the components'
classes. They're imported from the package itself:

```tsx
import { DogmatiqLockup, DogmatiqWordmark } from "@dogmatiq/design-system";

<DogmatiqWordmark className="h-6" />
<DogmatiqLockup name="example" width={80} />
```

- `DogmatiqWordmark` — the Dogmatiq wordmark, in the color of the text around
  it, so it follows the theme. Size it by its height with a class, such as
  `h-6`. It's 20 pixels tall by default, and never less than 16.
- `DogmatiqLockup` — the wordmark, a thin rule and the name of a product or
  repository, drawn from the measurements in the brand guide. `width` is the
  wordmark's, not the whole lockup's.

Keep one x-height, 11.6% of the wordmark's width, clear around either.

## Contents

- [`tokens.css`] — the tokens, as CSS custom properties.
- [`fonts.css`] — the fonts that the tokens name.
- [`tailwind.css`] — a theme for Tailwind CSS, with classes for the tokens.
- [`components`] — the React components, which the package builds into `dist`.

## License

The code is under the MIT license. The Dogmatiq wordmark, in [`logos`], isn't:
it has its own [license][logos license], which allows it to be redistributed
unaltered as part of this package and displayed through its components.

<!-- references -->

[`components`]: components/
[`fonts.css`]: tokens/fonts.css
[`logos`]: logos/
[logos license]: logos/LICENSE
[tailwind css]: https://tailwindcss.com
[`tailwind.css`]: tokens/tailwind.css
[`tokens.css`]: tokens/tokens.css
[vite]: https://vite.dev
