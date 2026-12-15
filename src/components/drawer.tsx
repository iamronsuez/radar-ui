"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Widths, from the `size-drawer*` tokens. Pick by content, not by importance:
 * - `sm` 400: one text field or a read-only sheet. Side panel.
 * - `md` 480 (default): confirmations and short forms (up to four fields). Side panel.
 * - `lg` 680: forms with five or more fields, in FormGrid rows of two. Centered modal.
 * - `xl` 920: money actions, the DrawerSummary in `aside` beside the form. Centered modal.
 */
export type DrawerSize = "sm" | "md" | "lg" | "xl";

const WIDTH: Record<DrawerSize, string> = {
  sm: "var(--size-drawer-sm)",
  md: "var(--size-drawer)",
  lg: "var(--size-drawer-lg)",
  xl: "var(--size-drawer-xl)",
};

/** The colour of the header's icon tile and wash: what kind of action this is. */
export type DrawerTone = "primary" | "sun" | "info" | "negative";

const TONE: Record<DrawerTone, { tile: string; wash: string; bar: string }> = {
  primary: { tile: "bg-primary text-on-primary", wash: "from-primary-soft", bar: "bg-primary" },
  sun: { tile: "bg-sun text-on-sun", wash: "from-sun-soft", bar: "bg-sun" },
  info: { tile: "bg-info text-white", wash: "from-info-soft", bar: "bg-info" },
  negative: { tile: "bg-negative text-white", wash: "from-negative-soft", bar: "bg-negative" },
};

const InDrawer = React.createContext(false);

/**
 * True inside a Drawer's body. Lists that cap their own height elsewhere (ErrorReport,
 * RecordsPreview, SuggestionList) grow instead, so the body is the only scroll.
 */
export function useInDrawer() {
  return React.useContext(InDrawer);
}

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  /** One line under the title, for screen readers and context. */
  description?: React.ReactNode;
  /** Sticky footer: Ghost "Cancelar" and the one Primary action. */
  footer?: React.ReactNode;
  /** Width; see DrawerSize. On phones every size is the whole screen. */
  size?: DrawerSize;
  /**
   * `side`: a full-height panel on the right. `center`: a modal as tall as its content (at most
   * the window minus 64px), centered over the page. By default `sm` and `md` open on the side and
   * `lg` and `xl` in the center, so a wide form never leaves a tall empty panel.
   */
  placement?: "side" | "center";
  /**
   * The figures to read while filling the form (a DrawerSummary, the cash plan). From 832px of
   * width it is a 360px column on the right, split from the form by a hairline, in the same
   * scroll; narrower, it goes above the form.
   */
  aside?: React.ReactNode;
  /** A lucide icon for the header tile (`<UserPlus />`); it says at a glance what the form does. */
  icon?: React.ReactNode;
  /** Colour of the icon tile, the header wash and the progress bar. `primary` by default. */
  tone?: DrawerTone;
  /** Multi-step forms: a segmented bar under the title, `step` counted from 1. */
  progress?: { step: number; total: number };
  className?: string;
  children: React.ReactNode;
}

/**
 * The panel for every create and edit flow and every money action: a side panel for short forms,
 * a centered modal for long ones. Escape, scrim click and the X close it. The body is the only
 * thing that scrolls: header and footer stay, and nothing inside keeps a scroll of its own.
 */
export function Drawer({ open, onOpenChange, title, description, footer, size = "md", placement, aside, icon, tone = "primary", progress, className, children }: DrawerProps) {
  const t = TONE[tone];
  const center = (placement ?? (size === "lg" || size === "xl" ? "center" : "side")) === "center";
  const panel = (
    <Dialog.Popup
      data-size={size}
      data-placement={center ? "center" : "side"}
      style={{ "--drawer-w": WIDTH[size] } as React.CSSProperties}
      className={cn(
        "flex flex-col overflow-hidden rounded-lg bg-surface text-ink shadow-[var(--shadow-pop)] outline-none motion-reduce:animate-none max-sm:rounded-none",
        center
          ? // As tall as its content, centered; the wrapper keeps 32px from the window. Phones: the whole screen.
            "pointer-events-auto relative max-h-full w-[min(var(--drawer-w),100%)] animate-modal-in max-sm:h-full max-sm:w-full"
          : // Full height on the right, 12px from the edges, never wider than the window. Phones: the whole screen.
            "fixed inset-y-3 right-3 z-50 w-[min(var(--drawer-w),calc(100vw-24px))] animate-drawer-in max-sm:inset-0 max-sm:w-full",
        className,
      )}
    >
      <div className={cn("relative border-b border-border bg-gradient-to-b to-surface to-70% px-6 pt-5 pb-4 max-sm:px-5 max-sm:pt-[max(1.25rem,env(safe-area-inset-top))]", t.wash)}>
        <div className="flex items-start gap-3.5">
          {icon && (
            <span
              aria-hidden
              className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-md shadow-[var(--shadow-pop)] [&>svg]:size-5", t.tile)}
            >
              {icon}
            </span>
          )}
          <div className={cn("min-w-0 flex-1", icon && "pt-0.5")}>
            <Dialog.Title className="m-0 font-display text-heading">{title}</Dialog.Title>
            {description ? (
              <Dialog.Description className="m-0 mt-0.5 text-caption text-ink-muted">{description}</Dialog.Description>
            ) : (
              <Dialog.Description className="sr-only">{title}</Dialog.Description>
            )}
          </div>
          <Dialog.Close
            aria-label="Cerrar"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-pill bg-surface/70 text-ink hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <X className="size-4" aria-hidden />
          </Dialog.Close>
        </div>
        {progress && progress.total > 1 && (
          <div className="mt-4 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={progress.total} aria-valuenow={progress.step}>
            {Array.from({ length: progress.total }, (_, i) => (
              <span
                key={i}
                className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i < progress.step ? t.bar : "bg-border")}
              />
            ))}
          </div>
        )}
      </div>
      <InDrawer.Provider value={true}>
        <div className="@container/drawer min-h-0 flex-1 overflow-y-auto overscroll-contain" data-drawer-body>
          {aside ? (
            <div className="grid @[52rem]/drawer:min-h-full @[52rem]/drawer:grid-cols-[minmax(0,1fr)_360px]">
              <aside className="flex min-w-0 flex-col gap-4 border-b border-border bg-surface-sunk/40 p-6 max-sm:p-5 @[52rem]/drawer:order-last @[52rem]/drawer:border-b-0 @[52rem]/drawer:border-l [&>.rounded-md]:bg-surface [&>.rounded-md]:shadow-[inset_0_0_0_1px_var(--border)]">
                {aside}
              </aside>
              <div className="flex min-w-0 flex-col gap-[18px] p-6 max-sm:p-5">{children}</div>
            </div>
          ) : (
            <div className="flex flex-col gap-[18px] p-6 max-sm:p-5">{children}</div>
          )}
        </div>
      </InDrawer.Provider>
      {footer && (
        <div className="flex items-center justify-end gap-3 border-t border-border bg-surface-sunk/50 px-6 py-4 max-sm:px-5 max-sm:pb-[max(1rem,env(safe-area-inset-bottom))] max-sm:[&>*]:flex-1">
          {footer}
        </div>
      )}
    </Dialog.Popup>
  );
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 animate-fade-in bg-scrim motion-reduce:animate-none" />
        {center ? (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-8 max-sm:p-0">{panel}</div>
        ) : (
          panel
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * Gray well that shows the figures SQL returns before a person confirms money. `total` is the
 * one figure to read: it goes last, large, under a hairline.
 */
export function DrawerSummary({
  rows,
  total,
}: {
  rows: { label: React.ReactNode; value: React.ReactNode }[];
  total?: { label: React.ReactNode; value: React.ReactNode };
}) {
  return (
    <div className="rounded-md bg-surface-sunk px-4 py-3.5">
      <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 text-[14px]">
        {rows.map((row, i) => (
          <div key={i} className="contents">
            <dt className="text-ink-muted">{row.label}</dt>
            <dd className="m-0 text-right font-semibold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      {total && (
        <div className="mt-3 flex flex-col gap-1 border-t border-border pt-3">
          <span className="text-caption text-ink-muted">{total.label}</span>
          <span className="font-display text-[26px] leading-tight font-semibold tracking-tight whitespace-nowrap text-primary tabular-nums">{total.value}</span>
        </div>
      )}
    </div>
  );
}
