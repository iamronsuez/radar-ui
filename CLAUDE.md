# @radar/ui

Radar Contable's components on Base UI with the radar theme. Read `README.md` first.

## Rules

- Behavior comes from `@base-ui/react` (docs bundled at `node_modules/@base-ui/react/docs/react/components/<name>.md`). Don't write focus, keyboard or ARIA by hand, and don't add another headless library (no Radix, no cmdk).
- Keep the props of the `packages/ui` component being replaced, so `web/` call sites don't change. When Base UI forces a difference, write it under "Changes for call sites" in the README.
- Tokens, never hex: classes from `src/styles/` (`bg-surface`, `text-ink`, `border-border-strong`, `bg-primary`…). Floating panels use `popupClass`, list rows `optionClass`, controls `fieldControlClass` (`src/lib/field-control.ts`).
- State styles use Base UI's data attributes: `data-checked`, `data-active`, `data-highlighted`, `data-disabled`, `data-popup-open`, `data-starting-style` / `data-ending-style` for enter and exit.
- Spanish UI copy with accents, sentence case, "tú"; code and comments in English. Every component works in light and dark.
- greptileai/ui has no license: don't copy its code. Ideas only.

## Before you finish

`pnpm typecheck` and `pnpm shots`, then look at the screenshots in light and dark. A new component gets a section in `preview/main.tsx` and its checks in `scripts/shots.mjs`.
