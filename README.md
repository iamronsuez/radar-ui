# @radar/ui

Radar Contable's React components on [Base UI](https://base-ui.com) (MIT), shaped like Base UI. Two looks over the same components, both in light and dark:

- **Base UI** (default): the look of Base UI's examples. Neutral ink on white (inverted in dark), 1px ink borders, square corners, 32px controls, 14px text, a hard offset shadow on what floats, the highlighted row inverted. Inter.
- **Greptile** (`.theme-greptile` on `<html>`): in the style of Greptile's UI, with our own values. Soft gray borders, rounded corners, pill switches and avatars, soft shadows, tabs as a segmented control, a dark inverted tooltip, soft-tinted badges. DM Sans for text, Archivo for headings.

Status colors (`negative`, `warning`, `ok`, `info`) are only for status in both.
- **Base UI's API by parts:** each component is a namespace of styled parts that take every Base UI prop plus `className` (string or function of state). Popups fold Portal + Positioner (+ Backdrop) into one `Popup` that also takes the positioner's `side`, `align` and `sideOffset`.

```tsx
import { Select } from "@radar/ui/components/select";

<Select.Root items={periods} value={period} onValueChange={setPeriod}>
  <Select.Label>Periodo</Select.Label>
  <Select.Trigger>
    <Select.Value />
    <Select.Icon />
  </Select.Trigger>
  <Select.Popup>
    {periods.map((p) => <Select.Item key={p.value} value={p.value}>{p.label}</Select.Item>)}
  </Select.Popup>
</Select.Root>
```

## Components

| Import | Parts |
| --- | --- |
| `button` | `Button` (`variant`: default, primary, ghost, danger; `size`: md, icon) |
| `select` | Root, Label, Trigger, Value, Icon, Popup, Item, Group, GroupLabel, Separator |
| `combobox` | Root, createItems, Label, InputGroup, Input, Actions, Chips, Chip, Value, Popup, Empty, List, Item, Group, GroupLabel, Separator, Collection |
| `tabs` | Root, List, Tab, Indicator, Panels, Panel |
| `switch` | Root, Thumb |
| `checkbox` | Root, Indicator |
| `radio` | Group, Root, Indicator |
| `menu` | Root, Trigger, Popup, Item (`data-danger` for red), Separator, Group, GroupLabel, RadioGroup, RadioItem |
| `tooltip` | Provider, Root, Trigger, Popup |
| `dialog` / `alert-dialog` | Root, Trigger, Popup, Title, Description, Actions, Close |
| `drawer` | Root, Trigger, Popup (`width`: sm, md, lg), Header, Title, Description, Content, Footer, Close |
| `avatar` | Root, Image, Fallback |
| `card` | Root, Header, Title, Description, Content |
| `badge` | `Badge` (`tone`: neutral, danger, warning, success, info) |
| `kbd` | `Kbd` |

Labels: wrap a Switch, Checkbox or Radio in a `<label>` with its text; Select has `Select.Label`; a Combobox `Label` takes `htmlFor` its `Input`'s id.

## Use it in an app

React 19 and Tailwind v4.

```css
@import "@radar/ui/fonts.css";   /* first: a url() @import must precede every other rule */
@import "tailwindcss";
@import "@radar/ui/styles.css";
@source "../node_modules/@radar/ui/src";
```

Next.js: `transpilePackages: ["@radar/ui"]`. Dark mode: the `.dark` class on `<html>`. Greptile look: `.theme-greptile` on `<html>` (combines with `.dark`).

## Develop

```sh
pnpm install
pnpm preview      # http://localhost:4620, ?theme=dark for dark, ?look=greptile for the Greptile look
pnpm typecheck
pnpm shots [dir]  # screenshots of both looks in light and dark with popups open, plus 32 keyboard/ARIA checks
```

## Moving the portal from `packages/ui`

Every call site changes: the API is now parts, not one component with props. What the old components did on top of the behavior now lives in the screen (or in app-level recipes built from these parts):

- **Select**: no more `<option>` children or `onChange(e)`; `onValueChange(value)`. Playwright's `selectOption` doesn't apply: click the trigger, then the option by role.
- **Tabs**: counts, icons and the unsaved-changes dot go inside `Tabs.Tab` as children; no scroll fades. Arrow keys move focus and Enter opens (Base UI's default); a disabled tab is reachable and announced, never opened.
- **Combobox**: people (avatar + detail) are composed in `Combobox.Item`; `max` is enforced by the screen in `onValueChange`.
- **ConfirmDialog → AlertDialog**: clicking outside no longer cancels; the pending label and error line are the screen's.
- **Drawer**: Base UI's drawer (swipe to close). No icon tile, progress bar or `DrawerSummary`; compose them in `Drawer.Content`.
- **Menu**: `MenuItem onSelect` → `Menu.Item onClick`; `danger` → `data-danger`. Disabled items are reachable and announced.
- **Colors**: the radar blue is gone from chrome; screens that colored by brand use ink, and status keeps its own tokens.
