/** Shared looks, so every part draws the same control, popup and row. Values come from tokens.css. */

export const focusRing = "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus greptile:focus-visible:outline-offset-2";

/** A bordered 32px control: buttons, triggers. */
export const control =
  "flex h-8 items-center gap-2 rounded-control border border-control-border bg-surface text-sm leading-none font-normal whitespace-nowrap text-ink shadow-control select-none hover:not-data-disabled:bg-hover active:not-data-disabled:bg-pressed data-pressed:bg-hover data-popup-open:bg-hover data-disabled:border-ink-disabled data-disabled:text-ink-disabled disabled:border-ink-disabled disabled:text-ink-disabled greptile:data-disabled:border-control-border greptile:disabled:border-control-border " +
  focusRing;

/** What floats: menus, listboxes, tooltips, dialogs. */
export const popup =
  "rounded-popup border border-line bg-surface text-ink shadow-popup outline-hidden origin-[var(--transform-origin)] transition-[scale,opacity] duration-100 ease-out data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0 motion-reduce:transition-none";

/** A highlighted row: inverted in the default look, a gray fill in Greptile's. */
const highlight =
  "data-highlighted:relative data-highlighted:z-0 data-highlighted:text-on-highlight data-highlighted:before:absolute data-highlighted:before:inset-x-1 data-highlighted:before:inset-y-0 data-highlighted:before:z-[-1] data-highlighted:before:rounded-item data-highlighted:before:bg-highlight data-highlighted:before:content-['']";

/** A row in a menu. */
export const item =
  "flex cursor-default items-center gap-2 py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-disabled:text-ink-disabled " + highlight;

/** A row with a check column on the left: select and combobox options, menu radios. */
export const checkItem =
  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-4 pl-2.5 text-sm leading-4 outline-hidden select-none data-disabled:text-ink-disabled " +
  highlight;

export const separator = "mx-1 my-1 h-px bg-line";
export const groupLabel = "px-2.5 py-1.5 text-xs font-bold text-ink-muted greptile:font-medium";
export const scrim =
  "fixed inset-0 min-h-dvh bg-scrim transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0";
/** Titles of dialogs, drawers and cards. */
export const title = "font-heading text-base font-bold greptile:font-medium";
/** A text box: inputs and textareas. Invalid fields (Base UI's `data-invalid`) turn the border red. */
export const textBox =
  "h-8 w-full min-w-0 rounded-control border border-control-border bg-surface px-2 text-sm font-normal text-ink shadow-control placeholder:text-ink-muted any-pointer-coarse:text-base focus:outline-2 focus:-outline-offset-1 focus:outline-focus greptile:focus:outline-offset-2 data-invalid:border-negative data-invalid:focus:outline-negative data-disabled:border-ink-disabled data-disabled:text-ink-disabled disabled:text-ink-disabled greptile:data-disabled:border-control-border greptile:data-disabled:bg-surface-muted";
/** A field's label, above its control. */
export const label = "cursor-default text-sm font-bold text-ink greptile:font-medium";
