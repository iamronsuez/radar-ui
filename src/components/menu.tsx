"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { EllipsisVertical } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";
import { popupClass } from "../lib/field-control";

export interface MenuProps {
  /**
   * What opens the menu. Pass a Button (it receives the trigger props). Without it, a 32px
   * icon button with three dots, labelled by `label`.
   */
  trigger?: React.ReactElement;
  /** Accessible name of the default trigger: "Más acciones para Panadería La Espiga". */
  label?: string;
  align?: "start" | "end";
  /** Menu width in px; defaults to 224. */
  width?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * A list of secondary actions behind one button: the row's "⋮", "Exportar ▾", the split part
 * of a SplitButton. Arrow keys move, typing a letter jumps, Escape closes and returns focus.
 * Primary actions never hide here.
 */
export function Menu({ trigger, label = "Más acciones", align = "end", width = 224, open, onOpenChange, className, children }: MenuProps) {
  return (
    <BaseMenu.Root open={open} onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined} modal={false}>
      {trigger ? (
        <BaseMenu.Trigger render={trigger} />
      ) : (
        <BaseMenu.Trigger
          aria-label={label}
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-pill text-ink-muted hover:bg-surface-sunk hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-popup-open:bg-surface-sunk data-popup-open:text-ink"
        >
          <EllipsisVertical aria-hidden className="size-[18px]" />
        </BaseMenu.Trigger>
      )}
      <BaseMenu.Portal>
        <BaseMenu.Positioner align={align} sideOffset={6} collisionPadding={12} className="z-50 outline-none">
          <BaseMenu.Popup style={{ width }} className={cn(popupClass, "max-w-[calc(100vw-24px)] py-1", className)}>
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

export interface MenuItemProps {
  /** A 16px Lucide icon before the label. */
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  /** Red text and icon: deletes, revokes, rejects. It still opens a ConfirmDialog. */
  danger?: boolean;
  /** One line under the label: "Se descarga con los filtros de la vista". */
  description?: React.ReactNode;
  /** A keyboard shortcut shown on the right, e.g. <Kbd>E</Kbd>. */
  shortcut?: React.ReactNode;
  disabled?: boolean;
  /** Runs the action; to navigate, call the router here (the item stays a menuitem, not a link). */
  onSelect?: () => void;
  children: React.ReactNode;
}

/** One action: a verb and the thing, sentence case ("Descargar informe"). */
export function MenuItem({ icon: Icon, danger, description, shortcut, disabled, onSelect, children }: MenuItemProps) {
  return (
    <BaseMenu.Item
      disabled={disabled}
      onClick={() => onSelect?.()}
      className={cn(
        "group mx-1 flex cursor-pointer items-start gap-2.5 rounded-sm px-2.5 py-2 text-[14px] leading-5 outline-none select-none data-disabled:cursor-default data-disabled:opacity-45",
        danger ? "text-negative data-highlighted:bg-negative-soft" : "text-ink data-highlighted:bg-surface-sunk",
      )}
    >
      {Icon && <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", danger ? "text-negative" : "text-ink-muted group-data-highlighted:text-ink")} />}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate">{children}</span>
        {description && <span className="text-caption text-ink-muted">{description}</span>}
      </span>
      {shortcut && <span className="ml-auto shrink-0 pl-3">{shortcut}</span>}
    </BaseMenu.Item>
  );
}

/** A hairline between groups of actions (edit · move · delete). */
export function MenuSeparator() {
  return <BaseMenu.Separator className="my-1 h-px bg-border" />;
}

/** A small heading over a group, or the signed-in person on top of a user menu. */
export function MenuLabel({ children }: { children: React.ReactNode }) {
  return (
    <BaseMenu.Group>
      <BaseMenu.GroupLabel className="px-3.5 pt-2 pb-1 text-caption text-ink-muted">{children}</BaseMenu.GroupLabel>
    </BaseMenu.Group>
  );
}

/** One choice of a set inside a menu (sort order, density). */
export function MenuRadioGroup({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <BaseMenu.RadioGroup value={value} onValueChange={(v) => onValueChange(String(v))}>
      {children}
    </BaseMenu.RadioGroup>
  );
}

export function MenuRadioItem({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <BaseMenu.RadioItem
      value={value}
      className="relative mx-1 flex cursor-pointer items-center gap-2.5 rounded-sm py-2 pr-2.5 pl-8 text-[14px] leading-5 text-ink outline-none select-none data-highlighted:bg-surface-sunk"
    >
      <BaseMenu.RadioItemIndicator className="absolute left-3 inline-flex">
        <span aria-hidden className="size-1.5 rounded-pill bg-primary" />
      </BaseMenu.RadioItemIndicator>
      {children}
    </BaseMenu.RadioItem>
  );
}
