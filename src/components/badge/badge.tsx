import type * as React from "react";
import { cn } from "../../lib/utils";

const tones = {
  neutral: "border-control-border text-ink-muted greptile:bg-surface-muted",
  danger: "border-negative text-negative greptile:bg-negative-soft",
  warning: "border-warning text-warning greptile:bg-warning-soft",
  success: "border-ok text-ok greptile:bg-ok-soft",
  info: "border-info text-info greptile:bg-info-soft",
} as const;

export type BadgeProps = React.ComponentProps<"span"> & {
  /** The status it shows. Radar lights: urgent → danger, attention → warning, ok → success, informative → info, unchecked → neutral. */
  tone?: keyof typeof tones;
};

/** A short, non-interactive status or category: «Urgente», «Al día», «Sin declarar». Color is never alone: the word says it. */
export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex h-5 items-center rounded-item border px-1.5 text-xs leading-none font-medium whitespace-nowrap greptile:border-transparent greptile:px-2",
        tones[tone],
        className,
      )}
    />
  );
}
