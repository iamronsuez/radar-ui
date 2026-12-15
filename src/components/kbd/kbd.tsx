import type * as React from "react";
import { cn } from "../../lib/utils";

/** A key or shortcut beside a command: <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>. */
export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd {...props} className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-item border border-control-border px-1 font-mono text-xs leading-none", className)} />;
}
