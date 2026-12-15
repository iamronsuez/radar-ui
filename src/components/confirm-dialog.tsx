"use client";

import { Dialog } from "@base-ui/react/dialog";
import { CircleAlert, TriangleAlert } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The question, naming the thing: "¿Rechazar la solicitud VIA-2026-0151 de Carlos Mendoza?" */
  title: React.ReactNode;
  /** What happens and whether it can be undone, in one or two sentences. */
  description: React.ReactNode;
  /** The verb on the button: "Rechazar solicitud". Never "Sí" or "Aceptar". */
  confirmLabel: string;
  /** Shown on the button while onConfirm runs: "Rechazando…". */
  pendingLabel?: string;
  cancelLabel?: string;
  /** danger: deletes, reverts, anything that can't be undone. primary: important but safe. */
  tone?: "danger" | "primary";
  /**
   * Runs the action (usually one app_* RPC). Return false to keep the dialog open, e.g. when
   * the RPC returned errors; anything else closes it.
   */
  onConfirm: () => unknown | Promise<unknown>;
  /** Error from the last attempt (fn_result errors), shown above the buttons. */
  error?: React.ReactNode;
  /** Extra content between the description and the buttons: a summary, a typed confirmation. */
  children?: React.ReactNode;
  /** Keeps the confirm button disabled, e.g. until a typed confirmation matches. */
  confirmDisabled?: boolean;
}

/**
 * A modal question before an action that is hard to undo. Focus starts on "Cancelar" so Enter
 * never confirms by accident; Escape and the scrim cancel unless the action is running.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  pendingLabel,
  cancelLabel = "Cancelar",
  tone = "danger",
  onConfirm,
  error,
  children,
  confirmDisabled,
}: ConfirmDialogProps) {
  const [pending, setPending] = React.useState(false);
  const cancelRef = React.useRef<HTMLButtonElement>(null);

  async function run() {
    setPending(true);
    try {
      const result = await onConfirm();
      if (result !== false) onOpenChange(false);
    } finally {
      setPending(false);
    }
  }

  const Icon = tone === "danger" ? TriangleAlert : CircleAlert;

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 animate-fade-in bg-scrim motion-reduce:animate-none" />
        <Dialog.Popup
          role="alertdialog"
          initialFocus={cancelRef}
          className="fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-[440px] -translate-x-1/2 -translate-y-1/2 animate-pop-in flex-col gap-4 rounded-lg bg-surface p-6 text-ink shadow-[var(--shadow-pop)] outline-none motion-reduce:animate-none"
        >
          <div className="flex items-start gap-3.5">
            <span
              aria-hidden
              className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-pill",
                tone === "danger" ? "bg-negative-soft text-negative" : "bg-primary-soft text-primary",
              )}
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <Dialog.Title className="m-0 font-display text-heading text-balance">{title}</Dialog.Title>
              <Dialog.Description className="m-0 mt-1.5 text-body text-ink-muted">{description}</Dialog.Description>
            </div>
          </div>
          {children}
          {error && (
            <p role="alert" className="m-0 flex items-start gap-1.5 text-caption text-negative">
              <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              <span>{error}</span>
            </p>
          )}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button ref={cancelRef} variant="ghost" disabled={pending} onClick={() => onOpenChange(false)}>
              {cancelLabel}
            </Button>
            <Button
              variant={tone === "danger" ? "destructive" : "primary"}
              disabled={pending || confirmDisabled}
              onClick={run}
            >
              {pending ? (pendingLabel ?? `${confirmLabel}…`) : confirmLabel}
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
