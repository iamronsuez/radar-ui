"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronsUpDown } from "lucide-react";
import type * as React from "react";
import { checkItem, control, groupLabel, popup, separator } from "../../lib/classes";
import { cn, withClass } from "../../lib/utils";

/** Picks one value from a short, fixed list. Long lists or search: Combobox. */
export const Root = BaseSelect.Root;

export function Label({ className, ...props }: React.ComponentProps<typeof BaseSelect.Label>) {
  return <BaseSelect.Label {...props} className={withClass("cursor-default text-sm font-bold text-ink greptile:font-medium", className)} />;
}

export function Trigger({ className, ...props }: React.ComponentProps<typeof BaseSelect.Trigger>) {
  return <BaseSelect.Trigger {...props} className={withClass(control + " min-w-40 justify-between pr-1 pl-2", className)} />;
}

export function Value({ className, ...props }: React.ComponentProps<typeof BaseSelect.Value>) {
  return <BaseSelect.Value {...props} className={withClass("truncate data-placeholder:text-ink-muted", className)} />;
}

/** The up-down caret at the end of the trigger. */
export function Icon({ children, ...props }: React.ComponentProps<typeof BaseSelect.Icon>) {
  return <BaseSelect.Icon {...props}>{children ?? <ChevronsUpDown aria-hidden className="size-4" />}</BaseSelect.Icon>;
}

export type PopupProps = React.ComponentProps<typeof BaseSelect.Popup> &
  Pick<React.ComponentProps<typeof BaseSelect.Positioner>, "side" | "align" | "sideOffset" | "alignItemWithTrigger">;

/** The floating list: portal, positioner, popup and list in one. Children are Items and Groups. */
export function Popup({ children, className, side, align, sideOffset = 4, alignItemWithTrigger, ...props }: PopupProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner side={side} align={align} sideOffset={sideOffset} alignItemWithTrigger={alignItemWithTrigger} className="z-50 outline-hidden select-none">
        <BaseSelect.Popup {...props} className={withClass(popup + " min-w-[var(--anchor-width)]", className)}>
          <BaseSelect.List className="relative max-h-[var(--available-height)] scroll-py-6 overflow-y-auto py-1">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

/** One option. Children are its label; the check shows when it's the value. */
export function Item({ children, className, ...props }: React.ComponentProps<typeof BaseSelect.Item>) {
  return (
    <BaseSelect.Item {...props} className={withClass(checkItem, className)}>
      <BaseSelect.ItemIndicator className="col-start-1">
        <Check aria-hidden className="size-3.5" />
      </BaseSelect.ItemIndicator>
      <BaseSelect.ItemText className={cn("col-start-2")}>{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  );
}

export const Group = BaseSelect.Group;

export function GroupLabel({ className, ...props }: React.ComponentProps<typeof BaseSelect.GroupLabel>) {
  return <BaseSelect.GroupLabel {...props} className={withClass(groupLabel, className)} />;
}

export function Separator({ className, ...props }: React.ComponentProps<typeof BaseSelect.Separator>) {
  return <BaseSelect.Separator {...props} className={withClass(separator, className)} />;
}
