"use client";

import { Field as BaseField } from "@base-ui/react/field";
import type * as React from "react";
import { label, textBox } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * One form field: label, control, description and error, wired together (ids, `aria-describedby`,
 * validity). Server errors: pass `invalid` on Root and the message in Error.
 */
export function Root({ className, ...props }: React.ComponentProps<typeof BaseField.Root>) {
  return <BaseField.Root {...props} className={withClass("flex w-full flex-col items-start gap-1", className)} />;
}

export function Label({ className, ...props }: React.ComponentProps<typeof BaseField.Label>) {
  return <BaseField.Label {...props} className={withClass(label, className)} />;
}

/** The text box. A textarea: `render={<textarea />}` (it grows to 5rem). */
export function Control({ className, ...props }: React.ComponentProps<typeof BaseField.Control>) {
  return <BaseField.Control {...props} className={withClass(textBox + " [&:is(textarea)]:h-auto [&:is(textarea)]:min-h-20 [&:is(textarea)]:py-1.5", className)} />;
}

/** A hint under the control ("Sin puntos, con guion"). */
export function Description({ className, ...props }: React.ComponentProps<typeof BaseField.Description>) {
  return <BaseField.Description {...props} className={withClass("text-sm text-ink-muted", className)} />;
}

/** What's wrong, in red; shown only while the field is invalid (or for its `match`). */
export function Error({ className, ...props }: React.ComponentProps<typeof BaseField.Error>) {
  return <BaseField.Error {...props} className={withClass("text-sm text-negative", className)} />;
}
