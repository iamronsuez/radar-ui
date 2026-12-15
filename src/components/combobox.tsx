"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";
import { fieldControlClass, fieldOpenClass, optionClass, popupClass } from "../lib/field-control";
import { Highlight } from "./highlight";
import { MemberAvatar } from "./member-avatar";

export interface ComboboxOption {
  value: string;
  label: string;
  /** The fact that matters for this field, e.g. "Responsable de 12 empresas". From the RPC. */
  description?: string;
  /** Shows a MemberAvatar when the option is a person. */
  person?: { id: number | string };
  /** Visible but not selectable; `description` should say why. */
  disabled?: boolean;
}

interface BaseProps {
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  /** Text when nothing matches. Receives the query. */
  emptyText?: (query: string) => React.ReactNode;
  /** Large lists: search on the server instead of filtering here. */
  onSearch?: (query: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
  /** The field must be filled; FormCombobox sets it from `required`. */
  "aria-required"?: boolean;
}

interface SingleProps extends BaseProps {
  multiple?: false;
  value: string | null;
  onValueChange: (value: string | null) => void;
}

interface MultipleProps extends BaseProps {
  multiple: true;
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Maximum number of selections, e.g. 3 guarantors. */
  max?: number;
}

export type ComboboxProps = SingleProps | MultipleProps;

/** A select with a search box, for long lists and for picking people. */
export function Combobox(props: ComboboxProps) {
  const {
    options,
    placeholder = "Elegir…",
    searchPlaceholder = "Buscar",
    emptyText = (q) => `Nada con “${q}”.`,
    onSearch,
    disabled,
    invalid,
    id,
    className,
  } = props;
  const [query, setQuery] = React.useState("");
  const selected = props.multiple ? props.value : props.value ? [props.value] : [];
  const byValue = React.useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
  const full = props.multiple && props.max !== undefined && props.value.length >= props.max;
  const items = React.useMemo(
    () => BaseCombobox.createItems(options, { getValue: (o) => o.value, getLabel: (o) => o.label }),
    [options],
  );

  function remove(value: string) {
    if (props.multiple) props.onValueChange(selected.filter((v) => v !== value));
  }

  const single = !props.multiple && props.value ? byValue.get(props.value) : undefined;

  const trigger = (
    <BaseCombobox.Trigger
      id={id}
      aria-invalid={invalid || undefined}
      aria-labelledby={props["aria-labelledby"]}
      aria-required={props["aria-required"] || undefined}
      className={cn(fieldControlClass, fieldOpenClass, "flex min-h-11 cursor-pointer items-center gap-2.5 py-1.5 pr-3 pl-2 text-left data-disabled:cursor-default data-disabled:bg-surface-sunk")}
    >
      {props.multiple ? (
        selected.length ? (
          <span className="flex min-w-0 flex-1 flex-wrap gap-1.5 pr-1">
            {selected.map((v) => {
              const o = byValue.get(v);
              return (
                <span key={v} className="inline-flex h-7 items-center gap-1.5 rounded-pill bg-surface-sunk pr-1 pl-1 text-[13px] font-semibold">
                  {o?.person && <MemberAvatar name={o.label} id={o.person.id} size="xs" />}
                  {o?.label ?? v}
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Quitar a ${o?.label ?? v}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(v);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        remove(v);
                      }
                    }}
                    className="inline-flex size-5 items-center justify-center rounded-pill text-ink-muted hover:bg-border hover:text-ink"
                  >
                    <X className="size-3" aria-hidden />
                  </span>
                </span>
              );
            })}
          </span>
        ) : (
          <span className="flex-1 pl-1.5 text-ink-muted">{placeholder}</span>
        )
      ) : single ? (
        <span className="flex min-w-0 flex-1 items-center gap-2.5">
          {single.person && <MemberAvatar name={single.label} id={single.person.id} size="sm" />}
          <span className="truncate">{single.label}</span>
        </span>
      ) : (
        <span className="flex-1 pl-1.5 text-ink-muted">{placeholder}</span>
      )}
      <ChevronsUpDown className="size-[18px] shrink-0 text-ink-muted" aria-hidden />
    </BaseCombobox.Trigger>
  );

  const popup = (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner align="start" sideOffset={6} className="z-50 outline-none">
        <BaseCombobox.Popup className={cn(popupClass, "w-[var(--anchor-width)] min-w-64")}>
          <div className="flex h-11 items-center gap-2 border-b border-border px-3">
            <Search className="size-4 text-ink-muted" aria-hidden />
            <BaseCombobox.Input
              placeholder={searchPlaceholder}
              className="min-w-0 flex-1 border-0 bg-transparent text-body text-ink outline-none placeholder:text-ink-muted max-sm:text-[16px]"
            />
          </div>
          <BaseCombobox.Empty className="px-4 py-4 text-center text-caption text-ink-muted empty:hidden">{query ? emptyText(query) : null}</BaseCombobox.Empty>
          <BaseCombobox.List className="max-h-60 overflow-y-auto p-1.5 empty:hidden">
            {(o: ComboboxOption) => {
              const isSelected = selected.includes(o.value);
              const blocked = o.disabled || (full && !isSelected);
              return (
                <BaseCombobox.Item key={o.value} value={o.value} disabled={blocked} className={optionClass}>
                  {o.person && <MemberAvatar name={o.label} id={o.person.id} size="sm" />}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">
                      <Highlight text={o.label} query={query} />
                    </span>
                    {o.description && <span className="block text-caption text-ink-muted">{o.description}</span>}
                  </span>
                  <Check className={cn("size-[18px] text-primary", !isSelected && "invisible")} aria-hidden />
                </BaseCombobox.Item>
              );
            }}
          </BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );

  const shared = {
    items,
    disabled,
    inputValue: query,
    onInputValueChange: (q: string) => {
      setQuery(q);
      onSearch?.(q);
    },
    filter: onSearch ? null : undefined,
    onOpenChange: (open: boolean) => {
      if (!open) setQuery("");
    },
  };

  return (
    <div className={cn("relative", className)}>
      {props.multiple ? (
        <BaseCombobox.Root
          {...shared}
          multiple
          value={props.value}
          onValueChange={(next: string[]) => {
            if (props.max !== undefined && next.length > props.max) return;
            props.onValueChange(next);
            setQuery("");
          }}
        >
          {trigger}
          {popup}
        </BaseCombobox.Root>
      ) : (
        <BaseCombobox.Root {...shared} value={props.value} onValueChange={(next: string | null) => props.onValueChange(next)}>
          {trigger}
          {popup}
        </BaseCombobox.Root>
      )}
    </div>
  );
}
