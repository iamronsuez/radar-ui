"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";
import { control, popup, scrim, title } from "../../lib/classes";
import { cn, withClass } from "../../lib/utils";

/**
 * A modal: a focused task in a centered window (a short form, a read-only sheet).
 * Popup > Header (Title, Description) > Body > Footer. Long or multi-step forms: Drawer.
 * A yes/no about something that can't be undone: AlertDialog.
 */
export const Root = Base.Root;
export const Close = Base.Close;

/** A bordered button; with `render` (say, a primary Button) it keeps that element's look. */
export function Trigger({ className, ...props }: React.ComponentProps<typeof Base.Trigger>) {
  return <Base.Trigger {...props} className={props.render ? className : withClass(control + " justify-center px-3", className)} />;
}

const sizes = { sm: "w-[24rem]", md: "w-[32rem]", lg: "w-[44rem]" };

export type PopupProps = React.ComponentProps<typeof Base.Popup> & {
  /** Window width: sm 24rem (a question, a short note), md 32rem (a form; default), lg 44rem (a table, a preview). */
  size?: keyof typeof sizes;
};

/** The window with its scrim: portal, backdrop and popup in one. Taller than the screen, its Body scrolls. */
export function Popup({ className, size = "md", initialFocus, ref, ...props }: PopupProps) {
  const own = React.useRef<HTMLDivElement | null>(null);
  const setRef = React.useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );
  // Forms open on their first field, not on the ✕ in the header.
  const firstField = React.useCallback(
    () => own.current?.querySelector<HTMLElement>("input:not([type=hidden]):not([disabled]):not([aria-hidden=true]):not([tabindex='-1']), textarea:not([disabled])") ?? true,
    [],
  );
  return (
    <Base.Portal>
      <Base.Backdrop className={scrim + " z-40"} />
      <Base.Popup
        {...props}
        ref={setRef}
        initialFocus={initialFocus ?? firstField}
        className={withClass(
          popup +
            ` fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-4rem)] ${sizes[size]} max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden`,
          className,
        )}
      />
    </Base.Portal>
  );
}

export type HeaderProps = React.ComponentProps<"div"> & {
  /** Accessible name of the ✕ button. `null` hides it (the footer has Cancel). */
  closeLabel?: string | null;
};

/** Title and description on top, with the ✕ that closes. */
export function Header({ className, children, closeLabel = "Cerrar", ...props }: HeaderProps) {
  return (
    <div {...props} className={cn("flex items-start gap-3 px-4 pt-4 pb-2 greptile:px-5 greptile:pt-5", className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      {closeLabel !== null && (
        <Base.Close aria-label={closeLabel} className={control + " -my-1 size-8 shrink-0 justify-center border-transparent px-0 shadow-none"}>
          <X aria-hidden className="size-4" />
        </Base.Close>
      )}
    </div>
  );
}

export function Title({ className, ...props }: React.ComponentProps<typeof Base.Title>) {
  return <Base.Title {...props} className={withClass(title + " text-balance", className)} />;
}

export function Description({ className, ...props }: React.ComponentProps<typeof Base.Description>) {
  return <Base.Description {...props} className={withClass("text-sm text-ink-muted", className)} />;
}

/** The form or content; scrolls when the window is taller than the screen. */
export function Body({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-3 greptile:px-5", className)} />;
}

/** Buttons at the bottom, right-aligned: Close as "Cancelar", then the one primary action. */
export function Footer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("flex justify-end gap-3 px-4 pt-2 pb-4 greptile:mt-2 greptile:border-t greptile:border-line greptile:bg-surface-muted/40 greptile:px-5 greptile:py-3", className)}
    />
  );
}
