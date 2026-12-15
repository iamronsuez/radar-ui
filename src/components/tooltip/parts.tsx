"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type * as React from "react";
import { popup } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * A short hint on hover or focus ("Atajo: Ctrl + K"). Never the only way to learn something,
 * and hidden on touch screens. Wrap the app (or a toolbar) in one Provider.
 */
export function Provider({ delay = 400, ...props }: React.ComponentProps<typeof BaseTooltip.Provider>) {
  return <BaseTooltip.Provider delay={delay} {...props} />;
}

export const Root = BaseTooltip.Root;
export const Trigger = BaseTooltip.Trigger;

export type PopupProps = React.ComponentProps<typeof BaseTooltip.Popup> &
  Pick<React.ComponentProps<typeof BaseTooltip.Positioner>, "side" | "align" | "sideOffset">;

/** The hint with its arrow: portal, positioner, popup and arrow in one. */
export function Popup({ children, className, side, align, sideOffset = 10, ...props }: PopupProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
        <BaseTooltip.Popup
          {...props}
          className={withClass(popup + " relative flex max-w-[280px] flex-col px-2 py-1 text-sm greptile:rounded-control greptile:border-primary greptile:bg-primary greptile:px-2.5 greptile:py-1.5 greptile:text-xs greptile:text-on-primary data-instant:transition-none pointer-coarse:hidden", className)}
        >
          <BaseTooltip.Arrow className="relative block h-1.5 w-3 overflow-clip before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:[transform:translate(-50%,50%)_rotate(45deg)] before:border before:border-line before:bg-surface greptile:hidden before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180" />
          {children}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
