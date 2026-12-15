"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  /** A 16px Lucide icon before the label (underline tabs of a detail page). */
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  /** Count from SQL, shown after the label. */
  count?: number;
  /** An amber dot: the tab's view has unsaved changes. */
  modified?: boolean;
  disabled?: boolean;
}

export interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** What the tabs choose between, for screen readers: "Estado de las solicitudes". */
  label: string;
  /** segmented: pill filters over one list. underline: sections of a page. */
  variant?: "segmented" | "underline";
  /** Links each tab to its TabPanel (same id). Optional for filters that only change a list. */
  id?: string;
  className?: string;
}

/**
 * Tabs on Base UI: one tab stop, arrow keys move between tabs (and loop), Home/End jump to the
 * ends, disabled tabs are skipped. Selecting follows focus, so the arrow keys change the view.
 * A row wider than its box scrolls sideways, with a fade and an arrow at the cut-off edge.
 */
export function Tabs<T extends string>({ tabs, value, onChange, label, variant = "segmented", id, className }: TabsProps<T>) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const selectedIndex = tabs.findIndex((t) => t.id === value);

  // Keep the open tab in sight when the row scrolls (e.g. opened from ?tab=).
  React.useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelectorAll<HTMLElement>('[role="tab"]')[selectedIndex];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const l = list.getBoundingClientRect();
    const r = tab.getBoundingClientRect();
    if (r.left < l.left + 56) list.scrollLeft += r.left - l.left - 64;
    else if (r.right > l.right - 56) list.scrollLeft += r.right - l.right + 64;
  }, [selectedIndex]);

  const [edges, setEdges] = React.useState({ left: false, right: false });
  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => setEdges({ left: list.scrollLeft > 1, right: list.scrollLeft + list.clientWidth < list.scrollWidth - 1 });
    update();
    list.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(list);
    return () => {
      list.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [tabs.length]);

  function scrollBy(dir: 1 | -1) {
    const list = listRef.current;
    if (list) list.scrollBy({ left: dir * list.clientWidth * 0.7, behavior: "smooth" });
  }

  return (
    <BaseTabs.Root
      value={value}
      onValueChange={(next) => onChange(next as T)}
      className={cn("relative", variant === "segmented" ? "inline-flex w-fit max-w-full" : "flex", className)}
    >
      <BaseTabs.List
        ref={listRef}
        activateOnFocus
        aria-label={label}
        data-tour="page-tabs"
        className={cn(
          "min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          variant === "segmented"
            ? "inline-flex w-fit max-w-full gap-1 rounded-pill bg-surface-sunk p-1"
            : "flex gap-6 shadow-[inset_0_-1px_0_var(--border)]",
        )}
        style={edges.left || edges.right ? { maskImage: fade(edges), WebkitMaskImage: fade(edges) } : undefined}
      >
        {tabs.map((t) => (
          <BaseTabs.Tab
            key={t.id}
            value={t.id}
            disabled={t.disabled}
            id={id ? `${id}-tab-${t.id}` : undefined}
            aria-controls={id ? `${id}-panel-${t.id}` : undefined}
            className={cn(
              "group/tab inline-flex items-center gap-1.5 font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:opacity-45",
              variant === "segmented" &&
                "h-9 shrink-0 rounded-pill px-4 text-[14px] text-ink-muted hover:text-ink data-active:bg-surface data-active:text-ink data-active:shadow-[var(--shadow-card)]",
              // The underline is an inset shadow so the scrolling row never clips it.
              variant === "underline" &&
                "h-11 shrink-0 px-0.5 text-body text-ink-muted hover:text-ink hover:shadow-[inset_0_-2px_0_var(--border-strong)] data-active:text-ink data-active:shadow-[inset_0_-2px_0_var(--primary)]",
            )}
          >
            {t.icon && <t.icon aria-hidden className="size-4 shrink-0 text-ink-muted group-data-active/tab:text-primary" />}
            {t.label}
            {t.count != null && (
              <span
                className={cn(
                  "tabular-nums",
                  variant === "underline" &&
                    "rounded-pill bg-surface-sunk px-1.5 text-[12px] leading-5 group-data-active/tab:bg-primary-soft group-data-active/tab:text-primary",
                  variant === "segmented" && "text-ink-muted",
                )}
              >
                {t.count}
              </span>
            )}
            {t.modified && (
              <span className="size-[7px] rounded-pill bg-sun">
                <span className="sr-only">, con cambios sin guardar</span>
              </span>
            )}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {(["left", "right"] as const).map((side) =>
        edges[side] ? (
          <button
            key={side}
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => scrollBy(side === "left" ? -1 : 1)}
            className={cn(
              // Mouse only: the keyboard already moves between tabs and scrolls them into view.
              "absolute inset-y-0 z-10 flex w-12 cursor-pointer items-center text-ink-muted hover:text-ink",
              variant === "segmented" && "px-2",
              side === "left" ? "left-0 justify-start" : "right-0 justify-end",
            )}
          >
            {side === "left" ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        ) : null,
      )}
    </BaseTabs.Root>
  );
}

function fade({ left, right }: { left: boolean; right: boolean }) {
  return `linear-gradient(to right, ${left ? "transparent, black 56px" : "black"}, ${right ? "black calc(100% - 56px), transparent" : "black"})`;
}

/** The content of one tab. Render only the selected one; `tabsId` and `value` link it to its tab. */
export function TabPanel({ tabsId, value, className, children }: { tabsId: string; value: string; className?: string; children: React.ReactNode }) {
  return (
    <div role="tabpanel" id={`${tabsId}-panel-${value}`} aria-labelledby={`${tabsId}-tab-${value}`} tabIndex={0} className={cn("outline-none", className)}>
      {children}
    </div>
  );
}
