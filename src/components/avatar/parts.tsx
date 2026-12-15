"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type * as React from "react";
import { withClass } from "../../lib/utils";

/** A person: their photo, or their initials until it loads or when there is none. */
export function Root({ className, ...props }: React.ComponentProps<typeof BaseAvatar.Root>) {
  return (
    <BaseAvatar.Root
      {...props}
      className={withClass("inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-pill border border-line bg-surface-muted align-middle text-xs font-medium text-ink select-none", className)}
    />
  );
}

export function Image({ className, ...props }: React.ComponentProps<typeof BaseAvatar.Image>) {
  return <BaseAvatar.Image {...props} className={withClass("size-full object-cover", className)} />;
}

export function Fallback({ className, ...props }: React.ComponentProps<typeof BaseAvatar.Fallback>) {
  return <BaseAvatar.Fallback {...props} className={withClass("flex size-full items-center justify-center", className)} />;
}
