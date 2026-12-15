/** The look every text-like control shares: input, select trigger, combobox trigger. */
export const fieldControlClass =
  "w-full rounded-sm border border-border-strong bg-surface font-sans text-body text-ink outline-none max-sm:text-[16px] transition-shadow placeholder:text-ink-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--primary-soft)] disabled:cursor-default disabled:bg-surface-sunk disabled:text-ink-muted aria-invalid:border-negative data-[status=warning]:border-sun-ink";

/** The open state of a trigger looks like focus. */
export const fieldOpenClass = "data-popup-open:border-primary data-popup-open:shadow-[0_0_0_3px_var(--primary-soft)]";

/** Floating panels (select, combobox): surface, border, pop shadow, a short scale-in. */
export const popupClass =
  "z-50 overflow-hidden rounded-md border border-border bg-surface text-ink shadow-[var(--shadow-pop)] outline-none origin-[var(--transform-origin)] transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none";

/** A row in a floating list; highlighted by keyboard or pointer. */
export const optionClass =
  "flex cursor-pointer items-center gap-2.5 rounded-sm px-2.5 py-2 text-body outline-none select-none data-highlighted:bg-surface-sunk data-disabled:cursor-default data-disabled:opacity-50";
