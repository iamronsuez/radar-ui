"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import type * as React from "react";
import { checkItem, control, groupLabel, item, popup, separator } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * A list of actions behind one button: a row's "⋯", "Exportar". Arrow keys move, a letter jumps,
 * Escape closes and returns focus. The screen's main action never hides here.
 */
export const Root = BaseMenu.Root;

/** Bordered by default; pass `render={<Button … />}` or a className for another look. */
/** A bordered button; with `render` (say, a primary Button) it keeps that element's look. */
export function Trigger({ className, ...props }: React.ComponentProps<typeof BaseMenu.Trigger>) {
  return <BaseMenu.Trigger {...props} className={props.render ? className : withClass(control + " justify-center gap-1.5 pr-2 pl-3", className)} />;
}

export type PopupProps = React.ComponentProps<typeof BaseMenu.Popup> &
  Pick<React.ComponentProps<typeof BaseMenu.Positioner>, "side" | "align" | "sideOffset" | "collisionPadding">;

/** The floating list: portal, positioner and popup in one. */
export function Popup({ className, side, align, sideOffset = 4, collisionPadding = 12, ...props }: PopupProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner side={side} align={align} sideOffset={sideOffset} collisionPadding={collisionPadding} className="z-50 outline-hidden">
        <BaseMenu.Popup {...props} className={withClass(popup + " relative min-w-48 py-1", className)} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** One action: a verb and the thing ("Descargar informe"). `data-danger` turns it red. */
export function Item({ className, ...props }: React.ComponentProps<typeof BaseMenu.Item>) {
  return <BaseMenu.Item {...props} className={withClass(item + " data-danger:text-negative data-danger:data-highlighted:text-surface data-danger:data-highlighted:before:bg-negative greptile:data-danger:data-highlighted:text-negative greptile:data-danger:data-highlighted:before:bg-negative-soft", className)} />;
}

export function Separator({ className, ...props }: React.ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator {...props} className={withClass(separator, className)} />;
}

export const Group = BaseMenu.Group;

export function GroupLabel({ className, ...props }: React.ComponentProps<typeof BaseMenu.GroupLabel>) {
  return <BaseMenu.GroupLabel {...props} className={withClass(groupLabel + " pl-4", className)} />;
}

export const RadioGroup = BaseMenu.RadioGroup;

/** One choice of a set (sort order, density); a dot marks the chosen one. */
export function RadioItem({ children, className, ...props }: React.ComponentProps<typeof BaseMenu.RadioItem>) {
  return (
    <BaseMenu.RadioItem {...props} className={withClass(checkItem + " pl-3", className)}>
      <BaseMenu.RadioItemIndicator className="col-start-1 flex items-center justify-center">
        <span aria-hidden className="size-1.5 rounded-full bg-current" />
      </BaseMenu.RadioItemIndicator>
      <span className="col-start-2">{children}</span>
    </BaseMenu.RadioItem>
  );
}
