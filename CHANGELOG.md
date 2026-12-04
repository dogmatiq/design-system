# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog], and this project adheres to
[Semantic Versioning].

<!-- references -->

[bc]: https://github.com/dogmatiq/.github/blob/main/VERSIONING.md#changelogs
[keep a changelog]: https://keepachangelog.com/en/1.1.0/
[semantic versioning]: https://semver.org/spec/v2.0.0.html

## [Unreleased]

### Added

- Added the `Button` component, in the primary, secondary and danger kinds.
- Added the `Link` and `InlineLink` components.
- Added the `Card` component.
- Added the `DarkModeSwitch` component, a switch that chooses between dark
  and light colors for the page, and keeps the viewer's choice.
- Added `dogmatiqTheme`, a Vite plugin, and `themeInitScript`, which apply the
  viewer's choice before the page is drawn. Import them from
  `@dogmatiq/design-system/vite` and `@dogmatiq/design-system/theme-init`. An
  app that uses `DarkModeSwitch` needs one of them, or the page doesn't
  remember the viewer's choice.

## [0.2.0] - 2026-12-03

### Added

- Added the `DogmatiqWordmark` and `DogmatiqLockup` React components, styled
  with Tailwind CSS.
- Added the icons of the concepts of a Dogma system, such as `DogmaEngineIcon`,
  `DogmaQueueIcon` and `DogmaHandlerKindIcon`. They are compatible with Lucide's
  icons. Added `lucide-react` as a dependency, which they need.
- Added the `FloatingSurface` component, the surface that floating content, such
  as a tooltip, is drawn on. Import it from `@dogmatiq/design-system/primitive`.
- Added the `FloatingLayer` component, which floats content above the page,
  next to an element. Import it from `@dogmatiq/design-system/primitive`.
- Added the `FloatingTrigger` component, which floats content next to an
  element while the element is pointed at, focused or tapped. Import it from
  `@dogmatiq/design-system/primitive`.
- Added the `Tooltip` component, which explains an element with a short
  statement that appears next to it.
- Added `react-dom` as a required peer dependency, which `FloatingLayer` and
  `Tooltip` need.

### Changed

- **[BC]** `react` is now a required peer dependency, because the components
  need it. It was optional.

## [0.1.0] - 2026-12-01

- Initial release

<!-- references -->

[unreleased]: https://github.com/dogmatiq/design-system
[0.1.0]: https://github.com/dogmatiq/design-system/releases/tag/v0.1.0
[0.2.0]: https://github.com/dogmatiq/design-system/releases/tag/v0.2.0
