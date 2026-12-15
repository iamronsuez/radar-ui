"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SwitchProps {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Visible label next to the track; without it pass `aria-label`. */
  label?: React.ReactNode;
  /** Word after the track: "Encendido" / "Apagado" by default. Pass null to hide it. */
  stateText?: [on: React.ReactNode, off: React.ReactNode] | null;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "data-testid"?: string;
}

/** An on/off setting that applies at once or on save, like 2FA for a role. */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onCheckedChange, label, stateText = ["Encendido", "Apagado"], disabled, className, ...props },
  ref,
) {
  const control = (
    <BaseSwitch.Root
      ref={ref}
      nativeButton
      render={<button type="button" />}
      checked={checked}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      disabled={disabled}
      {...props}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-pill border-[1.5px] border-border-strong bg-surface-sunk transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-checked:border-primary data-checked:bg-primary data-disabled:cursor-default data-disabled:opacity-60"
    >
      <BaseSwitch.Thumb className="inline-block size-4 translate-x-[3px] rounded-full bg-surface shadow-[var(--shadow-card)] transition-transform data-checked:translate-x-[22px] data-checked:bg-on-primary motion-reduce:transition-none" />
    </BaseSwitch.Root>
  );
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {label ? (
        <label className="inline-flex items-center gap-2.5">
          <span className="text-body text-ink">{label}</span>
          {control}
        </label>
      ) : (
        control
      )}
      {stateText && <span className="text-label text-ink-muted">{checked ? stateText[0] : stateText[1]}</span>}
    </span>
  );
});
