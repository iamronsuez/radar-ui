"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type * as React from "react";
import { withClass } from "../../lib/utils";

/** A yes/no choice saved with its form. Wrap it in a `<label>` with its text. */
export function Root({ className, ...props }: React.ComponentProps<typeof BaseCheckbox.Root>) {
  return (
    <BaseCheckbox.Root
      {...props}
      className={withClass(
        "flex size-4 shrink-0 items-center justify-center border border-line bg-surface p-0 text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink data-checked:bg-ink data-indeterminate:bg-ink data-disabled:border-ink-disabled data-disabled:data-checked:bg-ink-disabled",
        className,
      )}
    />
  );
}

/** The check, or a dash when the box is indeterminate. */
export function Indicator({ className, children, ...props }: React.ComponentProps<typeof BaseCheckbox.Indicator>) {
  return (
    <BaseCheckbox.Indicator
      {...props}
      className={withClass("group flex data-unchecked:hidden", className)}
      render={(p, state) => (
        <span {...p}>{children ?? (state.indeterminate ? <Minus aria-hidden className="size-3" strokeWidth={3} /> : <Check aria-hidden className="size-3" strokeWidth={3} />)}</span>
      )}
    />
  );
}
