import type * as React from "react";
import { cn } from "../lib/utils";

/** One key, as printed on the keyboard: surface-sunk, border, 12 px. */
export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-[6px] border border-border bg-surface-sunk px-1.5 font-mono text-[12px] font-semibold text-ink-muted",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export interface Shortcut {
  /** Each key of the combination: ["Ctrl", "V"]. */
  keys: string[];
  label: string;
}

/** The shortcuts card: one key combination per line, shown in the help panel and in empty grids. */
export function ShortcutList({ shortcuts, className }: { shortcuts: Shortcut[]; className?: string }) {
  return (
    <dl className={cn("m-0 grid gap-2", className)}>
      {shortcuts.map((s) => (
        <div key={s.label} className="flex items-center justify-between gap-3 text-body">
          <dt className="text-ink">{s.label}</dt>
          <dd className="m-0 flex shrink-0 items-center gap-1">
            {s.keys.map((k, i) => (
              <Kbd key={i}>{k}</Kbd>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
