"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronsUpDown, X } from "lucide-react";
import type * as React from "react";
import { checkItem, groupLabel, popup, separator } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * Picks one or more values by typing to filter a list: people, companies, long lists.
 * A short fixed list without search: Select.
 */
export const Root = BaseCombobox.Root;
export const createItems = BaseCombobox.createItems;
export const Value = BaseCombobox.Value;
export const Collection = BaseCombobox.Collection;

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label {...props} className={["cursor-default text-sm font-bold text-ink greptile:font-medium", className].filter(Boolean).join(" ")} />;
}

/** The bordered box around the input, chips and buttons; draws the focus ring for all of them. */
export function InputGroup({ className, ...props }: React.ComponentProps<typeof BaseCombobox.InputGroup>) {
  return (
    <BaseCombobox.InputGroup
      {...props}
      className={withClass(
        "relative flex min-h-8 w-full cursor-text flex-wrap items-center gap-0.5 rounded-control border border-control-border bg-surface pr-14 pl-2 shadow-control focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-focus greptile:focus-within:outline-offset-2 data-disabled:border-ink-disabled",
        className,
      )}
    />
  );
}

export function Input({ className, ...props }: React.ComponentProps<typeof BaseCombobox.Input>) {
  return (
    <BaseCombobox.Input
      {...props}
      className={withClass(
        "h-[calc(2rem-2px)] min-w-12 flex-1 border-0 bg-transparent p-0 text-sm font-normal text-ink outline-none placeholder:text-ink-muted any-pointer-coarse:text-base",
        className,
      )}
    />
  );
}

/** Clear and open buttons at the end of the InputGroup. */
export function Actions({ clearLabel = "Borrar", openLabel = "Abrir lista" }: { clearLabel?: string; openLabel?: string }) {
  const button = "flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-ink";
  return (
    <div className="absolute top-0 right-1 flex h-8 items-center">
      <BaseCombobox.Clear aria-label={clearLabel} className={button}>
        <X aria-hidden className="size-3.5" />
      </BaseCombobox.Clear>
      <BaseCombobox.Trigger aria-label={openLabel} className={button}>
        <ChevronsUpDown aria-hidden className="size-4" />
      </BaseCombobox.Trigger>
    </div>
  );
}

export function Chips({ className, ...props }: React.ComponentProps<typeof BaseCombobox.Chips>) {
  return <BaseCombobox.Chips {...props} className={withClass("flex flex-1 flex-wrap items-center gap-1 py-1", className)} />;
}

/** A chosen value in a multiple combobox, with its remove button. */
export function Chip({ children, removeLabel, className, ...props }: React.ComponentProps<typeof BaseCombobox.Chip> & { removeLabel: string }) {
  return (
    <BaseCombobox.Chip
      {...props}
      className={withClass(
        "group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden rounded-item bg-surface-muted py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-ink outline-none focus-within:bg-highlight focus-within:text-on-highlight [@media(hover:hover)]:data-highlighted:bg-highlight [@media(hover:hover)]:data-highlighted:text-on-highlight greptile:focus-within:bg-pressed greptile:[@media(hover:hover)]:data-highlighted:bg-pressed",
        className,
      )}
    >
      {children}
      <BaseCombobox.ChipRemove aria-label={removeLabel} className="flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-pressed group-focus-within:hover:bg-ink-muted rounded-item">
        <X aria-hidden className="size-3" />
      </BaseCombobox.ChipRemove>
    </BaseCombobox.Chip>
  );
}

export type PopupProps = React.ComponentProps<typeof BaseCombobox.Popup> &
  Pick<React.ComponentProps<typeof BaseCombobox.Positioner>, "side" | "align" | "sideOffset" | "anchor">;

/** The floating panel: portal, positioner and popup. Put Empty and List inside. */
export function Popup({ className, side, align, sideOffset = 4, anchor, ...props }: PopupProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner side={side} align={align} sideOffset={sideOffset} anchor={anchor} className="z-50 outline-none">
        <BaseCombobox.Popup
          {...props}
          className={withClass(popup + " max-h-[min(var(--available-height),24.5rem)] w-[var(--anchor-width)] max-w-[var(--available-width)] overflow-y-auto overscroll-contain py-1", className)}
        />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export function Empty({ className, ...props }: React.ComponentProps<typeof BaseCombobox.Empty>) {
  return <BaseCombobox.Empty {...props} className={withClass("py-2 pr-4 pl-2.5 text-sm leading-4 text-ink-muted empty:hidden", className)} />;
}

export function List({ className, ...props }: React.ComponentProps<typeof BaseCombobox.List>) {
  return <BaseCombobox.List {...props} className={withClass("scroll-py-1 outline-0 data-empty:p-0", className)} />;
}

/** One option. Children are its content; the check shows when it's chosen. */
export function Item({ children, className, ...props }: React.ComponentProps<typeof BaseCombobox.Item>) {
  return (
    <BaseCombobox.Item {...props} className={withClass(checkItem, className)}>
      <BaseCombobox.ItemIndicator className="col-start-1">
        <Check aria-hidden className="size-3.5" />
      </BaseCombobox.ItemIndicator>
      <div className="col-start-2 min-w-0">{children}</div>
    </BaseCombobox.Item>
  );
}

export const Group = BaseCombobox.Group;

export function GroupLabel({ className, ...props }: React.ComponentProps<typeof BaseCombobox.GroupLabel>) {
  return <BaseCombobox.GroupLabel {...props} className={withClass(groupLabel, className)} />;
}

export function Separator({ className, ...props }: React.ComponentProps<typeof BaseCombobox.Separator>) {
  return <BaseCombobox.Separator {...props} className={withClass(separator, className)} />;
}
