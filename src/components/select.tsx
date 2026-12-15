"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";
import { fieldControlClass, fieldOpenClass, optionClass, popupClass } from "../lib/field-control";

type OptionItem = { value: string; label: React.ReactNode; disabled?: boolean };
type OptionGroup = { label: React.ReactNode; items: OptionItem[] };

/** Reads `<option>` and `<optgroup>` children, so call sites written for a native select keep working. */
function readOptions(children: React.ReactNode): (OptionItem | OptionGroup)[] {
  const out: (OptionItem | OptionGroup)[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ value?: string | number; label?: React.ReactNode; disabled?: boolean; children?: React.ReactNode }>(child)) return;
    if (child.type === "option") {
      out.push({ value: String(child.props.value ?? child.props.children ?? ""), label: child.props.children, disabled: child.props.disabled });
    } else if (child.type === "optgroup") {
      out.push({ label: child.props.label, items: readOptions(child.props.children) as OptionItem[] });
    } else if (child.type === React.Fragment) {
      out.push(...readOptions(child.props.children));
    }
  });
  return out;
}

const isGroup = (o: OptionItem | OptionGroup): o is OptionGroup => "items" in o;

/** The shape of a native change event that call sites read: `e.target.value`. */
export type SelectChangeEvent = { target: { value: string; name?: string } };

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  /** Native-compatible: receives `{ target: { value, name } }`. */
  onChange?: (event: SelectChangeEvent) => void;
  onValueChange?: (value: string) => void;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  /** `<option>` (and `<optgroup>`) elements, as with a native select. */
  children: React.ReactNode;
  name?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  /** Width and spacing of the control, e.g. `w-44`. */
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "data-testid"?: string;
}

/**
 * A dropdown for short, fixed lists, drawn with the design system on every device. Takes the
 * same `<option>` children and `onChange` as a native select. Long lists or people: Combobox.
 */
export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(function Select(
  { value, defaultValue, onChange, onValueChange, onBlur, children, name, id, disabled, required, invalid, className, ...aria },
  ref,
) {
  const options = readOptions(children);
  const flat = options.flatMap((o) => (isGroup(o) ? o.items : [o]));
  const items = flat.map((o) => ({ value: o.value, label: o.label }));

  const item = (o: OptionItem) => (
    <BaseSelect.Item key={o.value} value={o.value} disabled={o.disabled} className={optionClass}>
      <BaseSelect.ItemText className="min-w-0 flex-1 truncate">{o.label}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator>
        <Check aria-hidden className="size-[18px] text-primary" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );

  return (
    <BaseSelect.Root
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => {
        const next = v == null ? "" : String(v);
        onValueChange?.(next);
        onChange?.({ target: { value: next, name } });
      }}
      name={name}
      disabled={disabled}
      required={required}
    >
      <BaseSelect.Trigger
        ref={ref}
        id={id}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        {...aria}
        className={cn(
          fieldControlClass,
          fieldOpenClass,
          "flex h-11 cursor-pointer items-center gap-2 pr-3 pl-3.5 text-left data-disabled:cursor-default data-disabled:bg-surface-sunk data-disabled:text-ink-muted",
          className,
        )}
      >
        <BaseSelect.Value className="min-w-0 flex-1 truncate" />
        <BaseSelect.Icon>
          <ChevronDown aria-hidden className="size-[18px] text-ink-muted" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50 outline-none">
          <BaseSelect.Popup className={cn(popupClass, "min-w-[var(--anchor-width)]")}>
            <BaseSelect.List className="max-h-[min(20rem,var(--available-height))] overflow-y-auto p-1.5">
              {options.map((o, i) =>
                isGroup(o) ? (
                  <BaseSelect.Group key={i} className="py-1">
                    <BaseSelect.GroupLabel className="px-2.5 py-1 text-caption text-ink-muted">{o.label}</BaseSelect.GroupLabel>
                    {o.items.map(item)}
                  </BaseSelect.Group>
                ) : (
                  item(o)
                ),
              )}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
});
