<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://dogmatiq.io/res/img/dynamic/repo/design-system/banner/dark.svg">
  <img alt="Dogmatiq design-system" src="https://dogmatiq.io/res/img/dynamic/repo/design-system/banner/light.svg" height="44">
</picture>

Design tokens for Dogmatiq's web interfaces.

[![Latest version](https://dogmatiq.io/res/img/dynamic/repo/design-system/badge/semver.svg)](https://github.com/dogmatiq/design-system/releases)
[![Build status](https://dogmatiq.io/res/img/dynamic/repo/design-system/badge/build.svg)](https://github.com/dogmatiq/design-system/actions/workflows/ci.yml)

</div>

Design tokens are the colors, fonts and shadow that every interface shares. This
repository holds them, with notes on how components look.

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

## Contents

- [`tokens.css`] — the tokens, as CSS custom properties.
- [`fonts.css`] — the fonts that the tokens name.
- [`tailwind.css`] — a theme for Tailwind CSS, with classes for the tokens.
- [Component notes] — how components look, and the type, links and icons that
  they share.

<!-- references -->

[component notes]: docs/components.md
[`fonts.css`]: tokens/fonts.css
[tailwind css]: https://tailwindcss.com
[`tailwind.css`]: tokens/tailwind.css
[`tokens.css`]: tokens/tokens.css
[vite]: https://vite.dev
