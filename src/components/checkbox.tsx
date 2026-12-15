"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";

const rowClass = (card?: boolean) =>
  cn(
    "group relative flex cursor-pointer items-start gap-3 text-body text-ink has-disabled:cursor-default has-disabled:text-ink-muted has-data-disabled:cursor-default has-data-disabled:text-ink-muted",
    card ? "rounded-md border border-border-strong px-3.5 py-3" : "py-1.5",
  );

const boxClass =
  "flex size-[22px] shrink-0 items-center justify-center border-[1.5px] border-border-strong bg-surface transition-colors";

function Text({ label, description, card }: { label: React.ReactNode; description?: React.ReactNode; card?: boolean }) {
  return (
    <span className="min-w-0">
      <span className={cn("block", card && "font-semibold")}>{label}</span>
      {description && <span className="block text-caption text-ink-muted">{description}</span>}
    </span>
  );
}

/** The shape of a native change event that call sites read: `e.target.checked`. */
export type CheckboxChangeEvent = { target: { checked: boolean; name?: string; value?: string; type: "checkbox" } };

export interface CheckboxProps {
  label: React.ReactNode;
  /** A sentence under the label. With `card`, explains what the option means. */
  description?: React.ReactNode;
  /** Bordered card layout for options that need explaining. */
  card?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  /** Native-compatible: receives `{ target: { checked, name, value } }`. */
  onChange?: (event: CheckboxChangeEvent) => void;
  onCheckedChange?: (checked: boolean) => void;
  onBlur?: React.FocusEventHandler<HTMLElement>;
  name?: string;
  value?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  "aria-describedby"?: string;
  "data-testid"?: string;
}

/** A yes/no choice: checked fills primary, mixed shows a dash. */
export const Checkbox = React.forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  { label, description, card, indeterminate, onChange, onCheckedChange, className, name, value, ...props },
  ref,
) {
  return (
    <label className={cn(rowClass(card), card && "has-data-checked:border-primary has-data-checked:bg-primary-soft", className)}>
      <BaseCheckbox.Root
        ref={ref}
        name={name}
        value={value}
        indeterminate={indeterminate}
        onCheckedChange={(next) => {
          onCheckedChange?.(next);
          onChange?.({ target: { checked: next, name, value, type: "checkbox" } });
        }}
        {...props}
        className={cn(
          boxClass,
          "rounded-[6px] text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:border-border data-disabled:bg-surface-sunk",
        )}
      >
        <BaseCheckbox.Indicator>
          {indeterminate ? <Minus aria-hidden className="size-[15px]" strokeWidth={3} /> : <Check aria-hidden className="size-[15px]" strokeWidth={3} />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <Text label={label} description={description} card={card} />
    </label>
  );
});

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  card?: boolean;
}

/** One choice out of a few. Group radios in a ChoiceGroup. Native input: works with `register`. */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(({ label, description, card, className, ...props }, ref) => (
  <label className={cn(rowClass(card), card && "has-checked:border-primary has-checked:bg-primary-soft", className)}>
    <input ref={ref} type="radio" className="peer sr-only" {...props} />
    <span
      className={cn(
        boxClass,
        "rounded-full peer-checked:border-2 peer-checked:border-primary peer-checked:*:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-disabled:border-border peer-disabled:bg-surface-sunk",
      )}
    >
      <span className="size-2.5 rounded-full" />
    </span>
    <Text label={label} description={description} card={card} />
  </label>
));
Radio.displayName = "Radio";

export function ChoiceGroup({ legend, className, children }: { legend: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <fieldset className={cn("m-0 flex flex-col gap-2 border-0 p-0", className)}>
      <legend className="mb-1 p-0 text-label text-ink">{legend}</legend>
      {children}
    </fieldset>
  );
}
