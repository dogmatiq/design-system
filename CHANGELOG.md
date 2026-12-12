# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog], and this project adheres to
[Semantic Versioning].

<!-- references -->

[bc]: https://github.com/dogmatiq/.github/blob/main/VERSIONING.md#changelogs
[keep a changelog]: https://keepachangelog.com/en/1.1.0/
[semantic versioning]: https://semver.org/spec/v2.0.0.html

## [Unreleased]

### Changed

- `FloatingTrigger` and `Tooltip` now use the hooks of Floating UI to decide
  when their content opens and closes, so `@floating-ui/react` is a new
  dependency.
- **[BC]** Replaced `props`, which `FloatingTrigger` passes to its `children`
  function, with `getProps`. It returns the props to put on the anchor,
  together with the props that the anchor has of its own, such as event handlers
  and a `ref`.
- **[BC]** Renamed `FloatingTriggerHandlers` to `FloatingTriggerAnchorProps`,
  which is now a record of props, because the props that `FloatingTrigger` gives
  its anchor include a `ref`, and are more than event handlers.
  `TooltipChildProps` extends it.
- The content of a `FloatingTrigger` and a `Tooltip` now opens after the mouse
  pointer stays over the anchor for 700 milliseconds, and closes 300
  milliseconds after the pointer leaves, as Radix's do. Other content opens at
  once for 300 milliseconds after one closes. They were 300, 200 and 500.

### Fixed

- Pressing a button in the content of a `FloatingTrigger` could close the
  content before the button did anything, because the content closed when its
  anchor lost the focus. Now it stays open while the focus is inside it, and
  closes when the focus moves to something outside it and the anchor.
- Clicking a text field that was the anchor of a `FloatingTrigger` or `Tooltip`
  opened the content, though a click opens it for no other anchor. Now only
  focus from the keyboard opens it.

## [0.4.0] - 2026-12-10

### Added

- Added the `tertiary` variant of `Button`, for an action such as "Add a gift
  note", which the reader can ignore without losing anything. It has no border
  until the pointer is over it.
- Added the `variant` prop of `Link`, which draws a link as a `Button` of the
  `primary`, `secondary` or `tertiary` variant, for a link that sits among other
  controls. A `Link` without a `variant` is the plain text link that it was.
- Added the `StartLink` component, for a link such as "Explore" that takes the
  reader from a page that introduces something into the thing itself. It is
  drawn as the `primary` variant of `Link`, with an arrow after its text.
- Added the `LinkVariant` and `InlineLinkProps` types. `InlineLink` now takes
  `InlineLinkProps`, because `LinkProps` has `variant`, which an `InlineLink`
  doesn't use.

## [0.3.2] - 2026-12-06

### Fixed

- The thumb of `DarkModeSwitch` slid twice in Safari 18 when the page's theme
  changed. Now it slides once.

## [0.3.1] - 2026-12-06

### Changed

- `DogmaMessageIcon` is now an envelope tilted upward, with two lines trailing
  behind it, instead of a speech bubble. The speech bubble looked like a chat
  message, and the new icon shows a message in motion.
- `DarkModeSwitch` no longer fills its track with the accent color when dark
  mode is on. The track looks the same on or off, and only the moon in the
  thumb is the accent color.

## [0.3.0] - 2026-12-05

### Added

- Added the `Button` component, in the primary, secondary and danger kinds.
- Added the `Link` and `InlineLink` components.
- Added the `Card` component.
- Added the `DarkModeSwitch` component, a switch that chooses the theme of the
  page, light or dark, and stores the viewer's theme in the browser's storage.

### Changed

- **[BC]** The package's import paths now match the paths of its files, so that
  an import shows where the file is. Change these imports:
  - `@dogmatiq/design-system` is now `@dogmatiq/design-system/components`.
  - `@dogmatiq/design-system/primitive` is now
    `@dogmatiq/design-system/components/primitive`.
  - `@dogmatiq/design-system/tailwind.css` is now
    `@dogmatiq/design-system/theme/tailwind.css`.
  - `@dogmatiq/design-system/tokens.css` is now
    `@dogmatiq/design-system/theme/tokens.css`.
  - `@dogmatiq/design-system/fonts.css` is now
    `@dogmatiq/design-system/theme/fonts.css`.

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
[0.3.0]: https://github.com/dogmatiq/design-system/releases/tag/v0.3.0
[0.3.1]: https://github.com/dogmatiq/design-system/releases/tag/v0.3.1
[0.3.2]: https://github.com/dogmatiq/design-system/releases/tag/v0.3.2
[0.4.0]: https://github.com/dogmatiq/design-system/releases/tag/v0.4.0
