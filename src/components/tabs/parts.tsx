"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type * as React from "react";
import { withClass } from "../../lib/utils";

/**
 * Switches between sections of one page or record (Resumen, Tributario, RCV…). The active tab
 * is a box that joins the panel below. Filters over a list: Toggle group.
 */
export const Root = BaseTabs.Root;

/** The row of tabs. Put Tab elements and one Indicator inside. */
export function List({ className, ...props }: React.ComponentProps<typeof BaseTabs.List>) {
  return <BaseTabs.List {...props} className={withClass("relative z-1 -mb-px flex gap-1 overflow-x-auto [scrollbar-width:none] greptile:mb-3 greptile:w-fit greptile:max-w-full greptile:rounded-control greptile:bg-surface-muted greptile:p-0.5", className)} />;
}

export function Tab({ className, ...props }: React.ComponentProps<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      {...props}
      className={withClass(
        "flex h-[calc(2rem+1px)] shrink-0 items-center justify-center gap-1.5 bg-transparent px-2 py-0 text-sm leading-5 font-normal whitespace-nowrap text-ink-muted outline-none select-none hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus data-active:text-ink greptile:h-7 greptile:rounded-[calc(var(--r-control)-2px)] greptile:px-3 greptile:font-medium data-disabled:text-ink-disabled data-disabled:hover:text-ink-disabled",
        className,
      )}
    />
  );
}

/** The box behind the active tab; it slides when the tab changes. */
export function Indicator({ className, ...props }: React.ComponentProps<typeof BaseTabs.Indicator>) {
  return (
    <BaseTabs.Indicator
      {...props}
      className={withClass(
        "absolute top-0 left-0 -z-1 h-full w-(--active-tab-width) translate-x-(--active-tab-left) border-x border-t border-line bg-surface transition-[translate,width] greptile:top-0.5 greptile:h-7 greptile:rounded-[calc(var(--r-control)-2px)] greptile:border-0 greptile:shadow-control greptile:[box-shadow:0_1px_3px_rgb(0_0_0/0.08)] duration-150 ease-in-out motion-reduce:transition-none",
        className,
      )}
    />
  );
}

/** The bordered box under the tabs that holds the panels. */
export function Panels({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={["grid w-full grid-cols-1 border border-line rounded-popup overflow-hidden", className].filter(Boolean).join(" ")} />;
}

export function Panel({ className, ...props }: React.ComponentProps<typeof BaseTabs.Panel>) {
  return (
    <BaseTabs.Panel
      {...props}
      className={withClass(
        "col-start-1 row-start-1 w-full bg-surface p-4 text-sm text-ink outline-none focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus [[hidden]]:hidden",
        className,
      )}
    />
  );
}
