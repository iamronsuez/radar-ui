"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import * as React from "react";
import { cn } from "../lib/utils";

/**
 * A short hint on hover or focus, for what is worth knowing but not worth the space
 * ("Atajo: Ctrl + K para ir a la búsqueda desde cualquier parte"). Never the only way to learn
 * something: the same hint lives in the help panel. Hidden on touch screens.
 */
export function Tooltip({
  content,
  children,
  side = "bottom",
  className,
}: {
  content: React.ReactNode;
  /** The element that shows the hint: a button, a link, an icon with `tabIndex={0}`. */
  children: React.ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  return (
    <BaseTooltip.Provider delay={400}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner side={side} sideOffset={6} className="z-50">
            <BaseTooltip.Popup
              className={cn(
                "max-w-[280px] origin-[var(--transform-origin)] rounded-sm bg-ink px-2.5 py-1.5 text-caption text-surface shadow-[var(--shadow-pop)] transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0 pointer-coarse:hidden motion-reduce:transition-none",
                className,
              )}
            >
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}
