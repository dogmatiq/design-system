# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog], and this project adheres to
[Semantic Versioning].

<!-- references -->

[keep a changelog]: https://keepachangelog.com/en/1.1.0/
[semantic versioning]: https://semver.org/spec/v2.0.0.html

## [Unreleased]

### Added

- Added the `DogmatiqWordmark` and `DogmatiqLockup` React components, styled
  with Tailwind CSS.
- Added the icons of the concepts of a Dogma system: `DogmaHandlerKindIcon` and
  `DogmaMessageKindIcon`, for the kinds of handler and message, and
  `DogmaApplicationIcon`, `DogmaEngineIcon`, `DogmaClusterIcon`,
  `DogmaClusterNodeIcon`, `DogmaQueueIcon`, `DogmaEventStreamIcon`,
  `DogmaMessageIcon` and `DogmaMessageEnvelopeIcon`. They are compatible with
  Lucide's icons. Added `lucide-react` as a dependency, which they need.
- Added `DogmaSiteIcon`, the icon of a site, which is the place that an
  application is installed within.
- Added `DogmaWorkloadIcon`, the icon of a workload, which is a share of an
  application's work that one node of a cluster owns.
- Added `DogmaConcurrencyPreferenceIcon`, the icon of a concurrency preference,
  which is a hint that a handler gives to its engine about handling several
  messages at once. Its `preference` prop chooses between `maximize` and
  `minimize`.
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

- `react` is now a required peer dependency, because the components need it. It
  was optional.

## [0.1.0] - 2026-12-01

- Initial release

<!-- references -->

[unreleased]: https://github.com/dogmatiq/design-system
[0.1.0]: https://github.com/dogmatiq/design-system/releases/tag/v0.1.0
