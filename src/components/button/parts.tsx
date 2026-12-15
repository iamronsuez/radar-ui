"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type * as React from "react";
import { control, focusRing } from "../../lib/classes";
import { withClass } from "../../lib/utils";

const variants = {
  /** Bordered, white: most actions. */
  default: control + " justify-center px-3",
  /** Inverted: the one main action of a screen. */
  primary: control + " justify-center px-3 border-primary bg-primary text-on-primary hover:not-data-disabled:bg-primary/85 active:not-data-disabled:bg-primary/75 data-pressed:bg-primary/85",
  /** No border: toolbars, quiet actions next to others. */
  ghost:
    "flex h-8 items-center justify-center gap-2 rounded-control px-3 text-sm leading-none whitespace-nowrap text-ink select-none hover:not-data-disabled:bg-hover active:not-data-disabled:bg-pressed data-disabled:text-ink-disabled " + focusRing,
  /** Deletes, revokes: red ink on the bordered look. */
  danger: control + " justify-center px-3 border-negative text-negative",
} as const;

export type ButtonProps = React.ComponentProps<typeof BaseButton> & {
  variant?: keyof typeof variants;
  /** `icon`: a 32px square for an icon-only button (give it an `aria-label`). */
  size?: "md" | "icon";
};

/** Runs an action. One `primary` per screen. */
export function Button({ variant = "default", size = "md", className, ...props }: ButtonProps) {
  return <BaseButton {...props} className={withClass(variants[variant] + (size === "icon" ? " w-8 px-0" : ""), className)} />;
}
