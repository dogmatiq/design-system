# Component notes

Implementation notes for the shared component library: how each component
looks, and the type, links and icons that components share. Products build
these components from these notes. Nothing here is final until a component is
built from it. Anything not covered here is up to the product.

A comment in the [tokens] says when to use each color. The Tailwind classes
come from the [Tailwind theme].

## Type

In an application's interface, text is 14 pixels, and headings and figures are
at weight 600, except for the column headings of a [table](#table).

```
text:                  text-sm
headings and figures:  font-semibold
```

## Links

A link in the content of a page is `--dq-color-accent`, and its underline is
0.2 em below the text. In running text it's always underlined, so that color
isn't the only thing that sets it apart. In a list or a heading, it's
underlined on hover.

```
running text:     text-accent underline underline-offset-[0.2em]
list or heading:  text-accent underline-offset-[0.2em] hover:underline
```

## Icons

Icons are from [Lucide], or are custom icons that follow Lucide's
[icon design guide]. An icon for a concept takes the concept's color, such as
`--dq-color-concept-cluster` for an engine or `--dq-color-concept-projection`
for a projection.

```
text-concept-cluster    text-concept-projection
```

## Corners

Controls have 0.5 rem corners (Tailwind's `rounded-lg`), and cards have 0.75 rem
corners (`rounded-xl`). A pill or a circle uses `rounded-full`.

## Card

A card is filled with `--dq-color-surface-raised`, has 0.75 rem corners, and is
raised off the page by `--dq-shadow-raised`. It has no border.

```
bg-surface-raised rounded-xl shadow-raised
```

A card that is a link gets a 1-pixel outline in `--dq-color-line-subtle` on
hover. A card that is the target of the URL's fragment, such as `#payments`,
gets a 1-pixel outline in `--dq-color-line`. Draw the outline as a ring, with
`box-shadow`, not with `outline`: it takes no space, so the card doesn't move,
and it can't replace the focus ring.

```
hover:ring-1 hover:ring-line-subtle    target:ring-1 target:ring-line
```

## Buttons

- **Main button**, for the main thing on a page: filled with
  `--dq-color-accent`, with text in `--dq-color-surface` at weight 600. On
  hover, it's filled with the accent mixed 15% with `--dq-color-foreground`.
  Disabled, it's at 60% opacity.
- **Secondary button**: the same size as the main button, with no fill and a
  1-pixel border in `--dq-color-line-subtle`. On hover, the border is
  `--dq-color-line` and the fill is `--dq-color-surface-raised`.
- **Tertiary action**: a link, not a button.
- **Danger button**, for something that can't be undone, such as a deletion: the
  same size as the main button, filled with `--dq-color-critical-tint`, with
  text in `--dq-color-critical` at weight 600 and a transparent 1-pixel border.
  On hover, the border is `--dq-color-critical`. Disabled, it's at 60% opacity.

```
main:       bg-accent text-surface font-semibold rounded-lg disabled:opacity-60
secondary:  border border-line-subtle hover:border-line hover:bg-surface-raised rounded-lg
danger:     bg-critical-tint text-critical font-semibold border border-transparent hover:border-critical rounded-lg disabled:opacity-60
```

## Field

A field is a box that the user types into, such as an input or a textarea. It
has a 1-pixel border in `--dq-color-line`, is filled with `--dq-color-surface`,
and has text in `--dq-color-foreground`. When its value is invalid, the border
is `--dq-color-critical`, and the message that says why is in
`--dq-color-critical`.

```
border border-line bg-surface text-foreground rounded-lg aria-invalid:border-critical
```

## Table

A table is filled with `--dq-color-surface-raised`, with a row of column
headings at the top. A column heading is in capitals: 12 pixels, weight 500,
0.08 em letter spacing, in `--dq-color-foreground-subtlest`. Cells have 12
pixels of space at the sides and 8 above and below, or 4 above and below in a
table of many rows. A line in `--dq-color-line-subtlest` separates the rows, and
the hovered row is filled with `--dq-color-surface-inset`. A column of numbers
is aligned to the right, in tabular figures.

```
head:   text-xs font-medium uppercase tracking-[0.08em] text-foreground-subtlest
cells:  px-3 py-2 (or py-1 when dense) border-t border-line-subtlest
row:    hover:bg-surface-inset
number: text-right tabular-nums
```

## Icon tile

An icon on its own at the top of a card sits on a tile: a square with 0.5 rem
corners, filled with the tint of the icon's color, with the icon half as wide as
the tile. An icon beside text has no tile. An icon that isn't a concept is
`--dq-color-foreground-subtlest` on `--dq-color-surface-inset`.

```
bg-concept-cluster-tint text-concept-cluster rounded-lg
```

## Dialog overlay

A full-screen dialog whose content is drawn straight onto the page covers the
page with `--dq-color-surface-overlay` and blurs what's beneath it.

```
fixed inset-0 border-0 rounded-none shadow-none bg-surface-overlay backdrop-blur-sm
```

## Diagram

A diagram is drawn on a panel with 0.75 rem corners, filled with
`--dq-color-surface-inset`, with a 1-pixel border in `--dq-color-line-subtlest`.
Over the fill is a field of square dots, 2 pixels wide and 16 pixels apart, in
`--dq-color-line-subtle`. The square matches the dot of the i in the wordmark.
The cards on the panel are cards, as above.

An edge joins one card to another. It leaves a card straight, turns at right
angles and enters the next card straight. It's a 2-pixel line in
`--dq-color-line`, and each turn is rounded with a 12-pixel radius. Where one
edge splits to several cards, or several join into one, they share a line, and
each turn away from it or into it is rounded the same way, so that the turns
show which way the edges flow.

<!-- references -->

[icon design guide]: https://lucide.dev/contribute/icons/design-principles
[Lucide]: https://lucide.dev
[Tailwind theme]: ../tokens/tailwind.css
[tokens]: ../tokens/tokens.css
