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

## Contents

- [`tokens.css`] — the tokens, as CSS custom properties.
- [`tailwind.css`] — a theme for [Tailwind CSS], with classes for the tokens.
- [`tokens.html`] — a page that shows the tokens in light and in dark, to open
  in a browser.
- [Component notes] — how components look, and the type, links and icons that
  they share.

<!-- references -->

[component notes]: docs/components.md
[tailwind css]: https://tailwindcss.com
[`tailwind.css`]: tokens/tailwind.css
[`tokens.css`]: tokens/tokens.css
[`tokens.html`]: tokens/tokens.html
