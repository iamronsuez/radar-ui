"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type * as React from "react";
import { withClass } from "../../lib/utils";

/** Turns a setting on or off, taking effect at once (office mail, the Claude connector). Wrap it in a `<label>` with its name. */
export function Root({ className, ...props }: React.ComponentProps<typeof BaseSwitch.Root>) {
  return (
    <BaseSwitch.Root
      {...props}
      className={withClass(
        "flex h-5 w-9 shrink-0 rounded-pill border border-control-border bg-track-off p-0.5 transition-colors duration-150 ease-[ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-checked:border-primary data-checked:bg-primary data-disabled:border-ink-disabled data-disabled:opacity-60 motion-reduce:transition-none",
        className,
      )}
    />
  );
}

export function Thumb({ className, ...props }: React.ComponentProps<typeof BaseSwitch.Thumb>) {
  return (
    <BaseSwitch.Thumb
      {...props}
      className={withClass(
        "size-3.5 rounded-pill bg-thumb-off shadow-control transition-[translate,background-color] duration-150 ease-[ease] data-checked:translate-x-4 data-checked:bg-thumb-on motion-reduce:transition-none",
        className,
      )}
    />
  );
}
