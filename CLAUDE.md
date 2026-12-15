# @radar/ui

Radar Contable's components on Base UI, shaped like Base UI: the look of its examples and its API by parts. Read `README.md` first.

## Rules

- Each component is a folder: `src/components/<name>/parts.tsx` (named exports, one per part) and `index.ts` (`export * as <Name> from "./parts"`). Never export an object of parts.
- A part wraps one Base UI part, takes all its props, and merges our classes first with the caller's `className` through `withClass` (`src/lib/utils.ts`). Popups fold Portal + Positioner (+ Backdrop) into one `Popup` that takes the positioner's `side`, `align`, `sideOffset`.
- Behavior comes from `@base-ui/react` (docs bundled at `node_modules/@base-ui/react/docs/react/components/<name>.md`, with the Tailwind examples we follow). Don't write focus, keyboard or ARIA by hand, and don't add another headless library.
- The look is Base UI's examples, through tokens (`src/styles/tokens.css`): `bg-surface`, `text-ink`, `text-ink-muted`, `text-ink-disabled`, `border-line`, `bg-hover`, `bg-pressed`, `shadow-offset`, `bg-scrim`; status only `negative`, `warning`, `ok`, `info`. Never hex in a component. Shared looks live in `src/lib/classes.ts` (`control`, `popup`, `item`, `checkItem`…).
- State styles use Base UI's data attributes: `data-checked`, `data-active`, `data-highlighted`, `data-disabled`, `data-popup-open`, `data-starting-style` / `data-ending-style`.
- Spanish UI copy with accents, sentence case, "tú"; code and comments in English. Every part works in light and dark.
- greptileai/ui has no license: don't copy its code.

## Before you finish

`pnpm typecheck` and `pnpm shots`, then look at the screenshots in light and dark. A new component gets a section in `preview/main.tsx` and its checks in `scripts/shots.mjs`.
