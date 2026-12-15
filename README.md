# @radar/ui

Radar Contable's React components on [Base UI](https://base-ui.com) (MIT), with the radar theme (tokens, Inter, the radar blue). Base UI gives behavior: keyboard, focus, ARIA, popup positioning. This package gives the look and the props the portal already uses, so screens don't change when a component moves here.

It replaces `packages/ui` in the `radar-contable` monorepo step by step:

1. Done: `Select`, `Tabs`, `Switch`, `Checkbox` (+ `Radio`, `ChoiceGroup`), `Combobox`.
2. Done: `Drawer` (+ `DrawerSummary`), `ConfirmDialog`, `Menu` (+ items, separator, label, radio), `Tooltip`; `Button` and `Kbd` come along unchanged.
3. Next: `SearchPalette` (off cmdk), and the rest of `packages/ui` that still imports Radix (`filter-bar`, `saved-views`, `help`, `term`, `column-picker`, `list-bar`, `paste-dialog`), then Radix leaves the portal.

## Use it in an app

React 19 and Tailwind v4.

```css
@import "@radar/ui/fonts.css";   /* first: a url() @import must precede every other rule */
@import "tailwindcss";
@import "@radar/ui/styles.css";
@source "../node_modules/@radar/ui/src";
```

```tsx
import { Select } from "@radar/ui/components/select";
```

Next.js: `transpilePackages: ["@radar/ui"]`. Dark mode: the `.dark` class on `<html>`.

## Develop

```sh
pnpm install
pnpm preview      # http://localhost:4620, ?theme=dark for dark
pnpm typecheck
pnpm shots [dir]  # screenshots in light and dark, popups open, and keyboard/ARIA checks
```

## Changes for call sites coming from `packages/ui`

- **Select** is no longer a native `<select>`: it draws its own list on every device. It still takes `<option>` / `<optgroup>` children and `onChange(e)` with `e.target.value`, plus `onValueChange(value)`. Playwright's `selectOption` doesn't work on it: click the trigger, then the option by role.
- **Checkbox** is a Base UI checkbox (`role="checkbox"` on a span), not a hidden native input. `onChange(e)` still gets `e.target.checked`; `ref` points at the box (for focus). Use it controlled (`checked`) or with `Controller`, not `register`.
- **Tabs**: a disabled tab is reachable with the arrow keys and announced as unavailable, but never opens (the ARIA recommendation). Before, the keys skipped it.
- **Radio** stays a native input, so `register` still works.
- **Menu**: `MenuItem` keeps `onSelect`. A disabled item is reachable with the arrow keys and announced as unavailable (Radix skipped it). A custom `trigger` must forward its ref and props (our `Button` does).
- **Tooltip**: the trigger is `children` as before (no `asChild`); it must forward its ref and props.
- **Drawer / ConfirmDialog**: same props. `ConfirmDialog` still starts on «Cancelar» and the scrim still cancels.
