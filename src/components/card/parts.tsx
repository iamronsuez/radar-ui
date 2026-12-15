import type * as React from "react";
import { title } from "../../lib/classes";
import { cn } from "../../lib/utils";

/** Frames related content on a bordered surface: a company's summary, a deadline list. */
export function Root({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex flex-col rounded-popup border border-line bg-surface text-ink", className)} />;
}

export function Header({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex items-start justify-between gap-3 border-b border-line px-4 py-3 greptile:border-b-0 greptile:pb-0", className)} />;
}

export function Title({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 {...props} className={cn(title, "text-sm", className)} />;
}

export function Description({ className, ...props }: React.ComponentProps<"p">) {
  return <p {...props} className={cn("text-sm text-ink-muted", className)} />;
}

export function Content({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("px-4 py-3", className)} />;
}
