"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type * as React from "react";
import { withClass } from "../../lib/utils";

/** Picks exactly one of a few options, all in view. Label the group with `aria-labelledby`. */
export function Group({ className, ...props }: React.ComponentProps<typeof BaseRadioGroup>) {
  return <BaseRadioGroup {...props} className={withClass("flex flex-col items-start gap-1 text-ink", className)} />;
}

export function Root({ className, ...props }: React.ComponentProps<typeof BaseRadio.Root>) {
  return (
    <BaseRadio.Root
      {...props}
      className={withClass(
        "flex size-4 shrink-0 items-center justify-center rounded-full border border-line bg-surface p-0 text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink data-checked:bg-ink data-disabled:border-ink-disabled",
        className,
      )}
    />
  );
}

export function Indicator({ className, ...props }: React.ComponentProps<typeof BaseRadio.Indicator>) {
  return (
    <BaseRadio.Indicator
      {...props}
      className={withClass("flex items-center justify-center before:size-2 before:rounded-full before:bg-current data-unchecked:hidden", className)}
    />
  );
}
