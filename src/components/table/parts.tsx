"use client";

import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import type * as React from "react";
import { focusRing } from "../../lib/classes";
import { cn } from "../../lib/utils";

/**
 * A list of records in rows and columns (the portfolio, findings, documents), framed with its
 * toolbar on top and its footer below:
 * Root > Toolbar? > Content > Header / Body / Totals? > Footer?
 * Sorting, selection and paging are the screen's state; the parts draw them.
 */
export function Root({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex min-w-0 flex-col overflow-hidden rounded-popup border border-line bg-surface text-ink", className)} />;
}

/** Search, filters and actions above the table. */
export function Toolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex flex-wrap items-center gap-2 border-b border-line p-2 greptile:p-3", className)} />;
}

/** The `<table>`, scrolling sideways when it doesn't fit. Props go to the table; label it (`aria-label` or a caption). */
export function Content({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div className="min-w-0 overflow-x-auto">
      <table {...props} className={cn("w-full border-collapse text-sm", className)} />
    </div>
  );
}

/** The header row group. `sticky` keeps it in view while the page scrolls. */
export function Header({ className, sticky, ...props }: React.ComponentProps<"thead"> & { sticky?: boolean }) {
  return <thead {...props} className={cn("border-b border-line bg-surface greptile:bg-surface-muted/60", sticky && "sticky top-0 z-1", className)} />;
}

export function Body({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody {...props} className={cn("[&>tr:not(:last-child)]:border-b [&>tr]:border-line", className)} />;
}

/** A totals row group at the bottom of the table (sums of a book, of a month). */
export function Totals({ className, ...props }: React.ComponentProps<"tfoot">) {
  return <tfoot {...props} className={cn("border-t border-line font-bold greptile:bg-surface-muted/60 greptile:font-medium", className)} />;
}

/** A row. `selected` marks it (with `aria-selected` for the checkbox column's sake). */
export function Row({ className, selected, ...props }: React.ComponentProps<"tr"> & { selected?: boolean }) {
  return (
    <tr
      {...props}
      data-selected={selected || undefined}
      className={cn("[tbody>&]:hover:bg-hover/60 data-selected:bg-hover [tbody>&]:data-selected:hover:bg-hover", className)}
    />
  );
}

type Sort = "ascending" | "descending" | "none";

export type HeadProps = React.ComponentProps<"th"> & {
  /** Right-aligned with tabular figures: amounts, counts. */
  numeric?: boolean;
  /** The column's sort, when it can be sorted; set with `onSort`. */
  sort?: Sort;
  /** Makes the header a button that asks the screen to sort by this column. */
  onSort?: () => void;
};

/** A column header. Sortable when it gets `onSort`: a button, with `aria-sort` on the header. */
export function Head({ className, numeric, sort, onSort, children, ...props }: HeadProps) {
  const Icon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ChevronsUpDown;
  return (
    <th
      scope="col"
      aria-sort={onSort ? (sort ?? "none") : undefined}
      {...props}
      className={cn(
        "h-9 px-3 text-left align-middle text-sm font-bold whitespace-nowrap text-ink greptile:h-10 greptile:text-xs greptile:font-medium greptile:text-ink-muted",
        numeric && "text-right",
        className,
      )}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn("-mx-1.5 inline-flex h-7 items-center gap-1 rounded-item px-1.5 hover:bg-hover", numeric && "flex-row-reverse", focusRing)}
        >
          {children}
          <Icon aria-hidden className={cn("size-3.5", (!sort || sort === "none") && "text-ink-disabled")} />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

/** A cell. `numeric`: right-aligned with tabular figures. */
export function Cell({ className, numeric, ...props }: React.ComponentProps<"td"> & { numeric?: boolean }) {
  return <td {...props} className={cn("h-10 px-3 align-middle", numeric && "text-right tabular-nums", className)} />;
}

/** The one row shown when nothing matches; spans `colSpan` columns. */
export function Empty({ className, colSpan, children, ...props }: React.ComponentProps<"td">) {
  return (
    <tr>
      <td {...props} colSpan={colSpan} className={cn("px-3 py-10 text-center text-ink-muted", className)}>
        {children}
      </td>
    </tr>
  );
}

/** Below the table: the count ("1–20 de 46") and the pager buttons. */
export function Footer({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-sm text-ink-muted", className)} />;
}
