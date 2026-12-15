"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type * as React from "react";
import { control, scrim, title } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * A panel from the right edge for create and edit flows (invite a person, add a company),
 * keeping the page in view. Swipe right, Escape, the scrim or Close dismiss it.
 * Use `swipeDirection="right"` on Root (the default here).
 */
export function Root({ swipeDirection = "right", ...props }: React.ComponentProps<typeof BaseDrawer.Root>) {
  return <BaseDrawer.Root swipeDirection={swipeDirection} {...props} />;
}

export const Close = BaseDrawer.Close;

/** A bordered button; with `render` (say, a primary Button) it keeps that element's look. */
export function Trigger({ className, ...props }: React.ComponentProps<typeof BaseDrawer.Trigger>) {
  return <BaseDrawer.Trigger {...props} className={props.render ? className : withClass(control + " justify-center px-3", className)} />;
}

export type PopupProps = React.ComponentProps<typeof BaseDrawer.Popup> & {
  /** Panel width; defaults to 24rem. */
  width?: "sm" | "md" | "lg";
};

const widths = { sm: "w-[20rem]", md: "w-[24rem]", lg: "w-[36rem]" };

/** The panel with its scrim: portal, backdrop, viewport and popup in one. It scrolls as a whole. */
export function Popup({ className, width = "md", ...props }: PopupProps) {
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className={scrim + " z-40 opacity-[calc(1-var(--drawer-swipe-progress,0))] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-swiping:duration-0"} />
      <BaseDrawer.Viewport className="fixed inset-0 z-50 flex items-stretch justify-end">
        <BaseDrawer.Popup
          {...props}
          className={withClass(
            `relative flex h-full ${widths[width]} max-w-[calc(100vw-3rem)] flex-col border-l border-line bg-surface text-ink shadow-popup outline-none greptile:m-2 greptile:h-[calc(100%-1rem)] greptile:rounded-popup greptile:border overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x,0px))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-swiping:select-none data-starting-style:[transform:translateX(100%)] data-ending-style:[transform:translateX(100%)] data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] motion-reduce:transition-none`,
            className,
          )}
        />
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

/** Title, description and the close button, on top. */
export function Header({ children, closeLabel = "Cerrar" }: { children: React.ReactNode; closeLabel?: string }) {
  return (
    <div className="flex items-start gap-3 border-b border-line p-6 pb-4">
      <div className="min-w-0 flex-1">{children}</div>
      <BaseDrawer.Close aria-label={closeLabel} className={control + " size-8 shrink-0 justify-center px-0 greptile:border-transparent greptile:shadow-none"}>
        <X aria-hidden className="size-4" />
      </BaseDrawer.Close>
    </div>
  );
}

export function Title({ className, ...props }: React.ComponentProps<typeof BaseDrawer.Title>) {
  return <BaseDrawer.Title {...props} className={withClass(title, className)} />;
}

export function Description({ className, ...props }: React.ComponentProps<typeof BaseDrawer.Description>) {
  return <BaseDrawer.Description {...props} className={withClass("mt-1 text-sm text-ink-muted", className)} />;
}

/** The form or content between header and footer. */
export function Content({ className, ...props }: React.ComponentProps<typeof BaseDrawer.Content>) {
  return <BaseDrawer.Content {...props} className={withClass("flex flex-1 flex-col gap-4 p-6", className)} />;
}

/** Buttons at the bottom: Close as "Cancelar", then the one primary action. */
export function Footer({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={["sticky bottom-0 flex justify-end gap-3 border-t border-line bg-surface p-4 px-6 greptile:bg-surface-muted/40", className].filter(Boolean).join(" ")} />;
}
