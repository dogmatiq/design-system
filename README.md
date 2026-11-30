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
imported as above. The theme tells Tailwind where the components' classes are,
so don't add an `@source` line for this package yourself. The components are
imported from the package itself:

```tsx
import { DogmatiqLockup, DogmatiqWordmark } from "@dogmatiq/design-system";

<DogmatiqWordmark className="text-sm" />
<DogmatiqLockup name="example" className="text-sm md:text-base" />
```

- `DogmatiqWordmark` — the Dogmatiq wordmark, in the color of the text around
  it, so it follows the theme.
- `DogmatiqLockup` — the Dogmatiq lockup, which pairs the wordmark with a name
  to show that the name is Dogmatiq's. It's the wordmark, a thin rule and the
  name, drawn from the measurements in the brand guide.

Both are sized from the font size, like text, so they take the font size
around them, or a class such as `text-sm` sets it. The lockup's name is at the
font size, and its wordmark is the same size as a `DogmatiqWordmark` would be.
At 14 pixels the wordmark is about 85 pixels wide. It's never narrower than the
brand guide's minimum of 64 pixels.

Keep one x-height, about half the wordmark's height, clear around either.

## Contents

- [`tokens.css`] — the tokens, as CSS custom properties.
- [`fonts.css`] — the fonts that the tokens name.
- [`tailwind.css`] — a theme for Tailwind CSS, with classes for the tokens.
- [`components`] — the React components, which the package builds into `dist`.

## License

The code is under the MIT license. The Dogmatiq wordmark, in [`logos`], isn't:
it has its own [license][logos license]. Anyone may redistribute it as part of
this package and display it to refer to Dogmatiq, but only official Dogmatiq
projects may use it as their own logo, including with `DogmatiqLockup`.

<!-- references -->

[`components`]: components/
[`fonts.css`]: tokens/fonts.css
[`logos`]: logos/
[logos license]: logos/LICENSE
[tailwind css]: https://tailwindcss.com
[`tailwind.css`]: tokens/tailwind.css
[`tokens.css`]: tokens/tokens.css
[vite]: https://vite.dev
