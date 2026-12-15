# @radar/ui

Radar Contable's components on Base UI, shaped like Base UI: its API by parts and two looks, Base UI's examples (default) and Greptile's style (`.theme-greptile`). Read `README.md` first.

## Rules

- Each component is a folder: `src/components/<name>/parts.tsx` (named exports, one per part) and `index.ts` (`export * as <Name> from "./parts"`). Never export an object of parts.
- Where Base UI has no component (Table, Sidebar, Card), parts are plain elements with the same rules; behavior that exists in Base UI (dialog, tooltip, `useRender` for `render`) is reused, not rewritten.
- A part wraps one Base UI part, takes all its props, and merges our classes first with the caller's `className` through `withClass` (`src/lib/utils.ts`). Popups fold Portal + Positioner (+ Backdrop) into one `Popup` that takes the positioner's `side`, `align`, `sideOffset`.
- Behavior comes from `@base-ui/react` (docs bundled at `node_modules/@base-ui/react/docs/react/components/<name>.md`, with the Tailwind examples we follow). Don't write focus, keyboard or ARIA by hand, and don't add another headless library.
- Looks go through tokens (`src/styles/tokens.css`, one block per `:root`, `.dark`, `.theme-greptile`, `.theme-greptile.dark`): colors `surface`, `surface-muted`, `ink`, `ink-muted`, `ink-disabled`, `line`, `control-border`, `check-border`, `hover`, `pressed`, `highlight`, `on-highlight`, `primary`, `on-primary`, `track-off`, `thumb-off`, `thumb-on`, `focus`, `scrim`; status only `negative`, `warning`, `ok`, `info` (+ `-soft`); radii `rounded-control`, `rounded-popup`, `rounded-item`, `rounded-pill`; shadows `shadow-control`, `shadow-popup`; fonts `font-sans`, `font-heading`, `font-mono`. Never hex in a component. Shared looks live in `src/lib/classes.ts` (`control`, `popup`, `item`, `checkItem`, `title`…).
- What a token can't express (a segmented tab list, a tooltip without arrow) goes in the `greptile:` variant, after the base classes. Prefer a token over a `greptile:` override.
- Greptile look: our own values in its style. greptileai/ui has no license: don't copy its code, classes or CSS.
- State styles use Base UI's data attributes: `data-checked`, `data-active`, `data-highlighted`, `data-disabled`, `data-popup-open`, `data-starting-style` / `data-ending-style`.
- Spanish UI copy with accents, sentence case, "tú"; code and comments in English. Every part works in light and dark.

## Before you finish

`pnpm typecheck` and `pnpm shots`, then look at the screenshots of both looks in light and dark. A new component gets a section in `preview/main.tsx` (app-level ones, like Sidebar and Table, in `preview/app.tsx`, `?page=app`) and its checks in `scripts/shots.mjs`.
