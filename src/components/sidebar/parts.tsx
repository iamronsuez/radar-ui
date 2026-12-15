"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useRender } from "@base-ui/react/use-render";
import { PanelLeft } from "lucide-react";
import * as React from "react";
import { focusRing, groupLabel, popup, scrim } from "../../lib/classes";
import { cn } from "../../lib/utils";

/**
 * The app's main navigation on the left. On wide screens a column that collapses to icons;
 * under 768px a sheet that Trigger opens. Layout:
 * Provider > Root (Header, Content > Group > GroupLabel + Menu > Item > Link, Footer) + Inset.
 */

type SidebarContext = {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  isMobile: boolean;
};

const Context = React.createContext<SidebarContext | null>(null);

/** The sidebar's state, for parts the screen builds (an org switcher that hides its name when collapsed). */
export function useSidebar() {
  const ctx = React.useContext(Context);
  if (!ctx) throw new Error("Sidebar parts go inside Sidebar.Provider");
  return ctx;
}

const mobileQuery = "(max-width: 767px)";
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(mobileQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const useIsMobile = () =>
  React.useSyncExternalStore(subscribe, () => window.matchMedia(mobileQuery).matches, () => false);

export type ProviderProps = React.ComponentProps<"div"> & {
  /** Controlled collapsed state (wide screens); keep it in the person's preferences. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

/** Holds the state and lays out sidebar + page side by side, full height. */
export function Provider({ collapsed: collapsedProp, defaultCollapsed = false, onCollapsedChange, className, ...props }: ProviderProps) {
  const [own, setOwn] = React.useState(defaultCollapsed);
  const collapsed = collapsedProp ?? own;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const isMobile = useIsMobile();
  const setCollapsed = React.useCallback(
    (next: boolean) => {
      setOwn(next);
      onCollapsedChange?.(next);
    },
    [onCollapsedChange],
  );
  const value = React.useMemo(
    () => ({ collapsed: collapsed && !isMobile, setCollapsed, mobileOpen: mobileOpen && isMobile, setMobileOpen, isMobile }),
    [collapsed, setCollapsed, mobileOpen, isMobile],
  );
  return (
    <Context.Provider value={value}>
      <div {...props} className={cn("flex min-h-dvh w-full bg-surface text-ink", className)} />
    </Context.Provider>
  );
}

export type RootProps = Omit<React.ComponentProps<"nav">, "aria-label"> & {
  /** Names the navigation landmark and the mobile sheet. */
  label: string;
};

const column = "group/sidebar flex flex-col bg-surface text-sm greptile:bg-surface-muted/50";

/** The column (or, on phones, the sheet). */
export function Root({ label, className, children, ...props }: RootProps) {
  const { collapsed, isMobile, mobileOpen, setMobileOpen } = useSidebar();
  if (isMobile) {
    return (
      <BaseDialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <BaseDialog.Portal>
          <BaseDialog.Backdrop className={scrim + " z-40"} />
          <BaseDialog.Popup
            aria-label={label}
            className={cn(
              popup,
              column,
              "fixed inset-y-0 left-0 z-50 w-72 max-w-[calc(100vw-3rem)] rounded-none border-y-0 border-l-0 transition-transform duration-200 data-starting-style:-translate-x-full data-starting-style:scale-100 data-ending-style:-translate-x-full data-ending-style:scale-100 greptile:bg-surface",
            )}
          >
            <nav {...props} aria-label={label} className={cn("flex min-h-0 flex-1 flex-col", className)}>
              {children}
            </nav>
          </BaseDialog.Popup>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    );
  }
  return (
    <nav
      {...props}
      aria-label={label}
      data-collapsed={collapsed || undefined}
      className={cn(
        column,
        "sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-line transition-[width] duration-150 ease-out motion-reduce:transition-none md:flex data-collapsed:w-12",
        className,
      )}
    >
      {children}
    </nav>
  );
}

/** On top: the office switcher or the logo. */
export function Header({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex h-12 shrink-0 items-center gap-2 border-b border-line px-2 greptile:border-b-0", className)} />;
}

/** The scrolling middle with the groups. */
export function Content({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto py-3", className)} />;
}

/** At the bottom: the person, help, settings. */
export function Footer({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex shrink-0 flex-col gap-1 border-t border-line p-2", className)} />;
}

export function Group({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} role="group" className={cn("flex flex-col gap-0.5 px-2", className)} />;
}

/** A group's heading; gone when collapsed. Link it to its Group with `id` / `aria-labelledby`. */
export function GroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn(groupLabel, "px-2 group-data-collapsed/sidebar:sr-only", className)} />;
}

export function Menu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul {...props} className={cn("m-0 flex list-none flex-col gap-0.5 p-0", className)} />;
}

export function Item(props: React.ComponentProps<"li">) {
  return <li {...props} />;
}

/** Text that hides (but stays readable to screen readers) when the sidebar collapses. */
export function Label({ className, ...props }: React.ComponentProps<"span">) {
  return <span {...props} className={cn("min-w-0 flex-1 truncate group-data-collapsed/sidebar:sr-only", className)} />;
}

export type LinkProps = useRender.ComponentProps<"a"> & {
  /** The page you're on: marks it and sets `aria-current="page"`. */
  active?: boolean;
  /** A 16px icon (lucide), always visible. */
  icon?: React.ReactNode;
  /** A count after the label ("4" findings); a dot when collapsed. */
  badge?: React.ReactNode;
  /** The label; also the tooltip when collapsed. */
  children: React.ReactNode;
};

/** A destination. An `<a>`; Next's Link: `render={<NextLink href="/firms" />}`. Closes the phone sheet. */
export function Link({ active, icon, badge, children, render, className, onClick, ...props }: LinkProps) {
  const { collapsed, isMobile, setMobileOpen } = useSidebar();
  const element = useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "group/link relative flex h-8 items-center gap-2 rounded-item px-2 text-ink no-underline select-none hover:bg-hover data-active:bg-highlight data-active:text-on-highlight data-active:hover:bg-highlight greptile:data-active:font-medium",
          focusRing,
          className,
        ),
        onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
          onClick?.(event);
          if (isMobile) setMobileOpen(false);
        },
        children: (
          <>
            {icon && <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4" aria-hidden>{icon}</span>}
            <Label>{children}</Label>
            {badge != null && (
              <span className="ml-auto text-xs tabular-nums text-ink-muted group-data-active/link:text-on-highlight group-data-collapsed/sidebar:absolute group-data-collapsed/sidebar:top-1 group-data-collapsed/sidebar:right-1 group-data-collapsed/sidebar:size-1.5 group-data-collapsed/sidebar:overflow-hidden group-data-collapsed/sidebar:rounded-pill group-data-collapsed/sidebar:bg-negative group-data-collapsed/sidebar:text-[0px]">
                {badge}
              </span>
            )}
          </>
        ),
      },
      { "data-active": active ? "" : undefined, ...props } as React.ComponentProps<"a">,
    ),
  });
  if (!collapsed) return element;
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={element} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side="right" sideOffset={8} className="z-50">
          <BaseTooltip.Popup className={cn(popup, "px-2 py-1 text-sm greptile:rounded-control greptile:border-primary greptile:bg-primary greptile:text-xs greptile:text-on-primary")}>
            {children}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

export type TriggerProps = React.ComponentProps<"button"> & {
  /** Accessible names for each state. */
  labels?: { collapse: string; expand: string; open: string };
};

/** Collapses the column (wide screens) or opens the sheet (phones). Put one in the page's top bar. */
export function Trigger({ labels = { collapse: "Contraer menú", expand: "Expandir menú", open: "Abrir menú" }, className, ...props }: TriggerProps) {
  const { collapsed, setCollapsed, isMobile, mobileOpen, setMobileOpen } = useSidebar();
  return (
    <button
      type="button"
      aria-label={isMobile ? labels.open : collapsed ? labels.expand : labels.collapse}
      aria-expanded={isMobile ? mobileOpen : !collapsed}
      onClick={() => (isMobile ? setMobileOpen(true) : setCollapsed(!collapsed))}
      {...props}
      className={cn("flex size-8 shrink-0 items-center justify-center rounded-control text-ink hover:bg-hover", focusRing, className)}
    >
      <PanelLeft aria-hidden className="size-4" />
    </button>
  );
}

/** The page next to the sidebar. */
export function Inset({ className, ...props }: React.ComponentProps<"main">) {
  return <main {...props} className={cn("flex min-w-0 flex-1 flex-col", className)} />;
}
