"use client";

import { AlertDialog as Base } from "@base-ui/react/alert-dialog";
import type * as React from "react";
import { control, popup, scrim, title } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * Asks before an action that is hard to undo. Title names the thing ("¿Eliminar Panadería La
 * Espiga SpA?"), the description says what happens, the button says the verb. Clicking outside
 * does not dismiss it; Escape and the cancel button do. Put `initialFocus` on the cancel button.
 */
export const Root = Base.Root;
export const Close = Base.Close;

/** A bordered button; with `render` (say, a primary Button) it keeps that element's look. */
export function Trigger({ className, ...props }: React.ComponentProps<typeof Base.Trigger>) {
  return <Base.Trigger {...props} className={props.render ? className : withClass(control + " justify-center px-3", className)} />;
}

/** The window with its scrim: portal, backdrop and popup in one. */
export function Popup({ className, ...props }: React.ComponentProps<typeof Base.Popup>) {
  return (
    <Base.Portal>
      <Base.Backdrop className={scrim + " z-40"} />
      <Base.Popup
        {...props}
        className={withClass(popup + " fixed top-1/2 left-1/2 z-50 -mt-8 flex w-96 max-w-[calc(100vw-3rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 p-4 greptile:w-[26rem] greptile:gap-5 greptile:p-5", className)}
      />
    </Base.Portal>
  );
}

export function Title({ className, ...props }: React.ComponentProps<typeof Base.Title>) {
  return <Base.Title {...props} className={withClass(title + " text-balance", className)} />;
}

export function Description({ className, ...props }: React.ComponentProps<typeof Base.Description>) {
  return <Base.Description {...props} className={withClass("text-sm text-ink-muted", className)} />;
}

/** The buttons row at the bottom, right-aligned. */
export function Actions({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={["flex justify-end gap-3", className].filter(Boolean).join(" ")} />;
}
