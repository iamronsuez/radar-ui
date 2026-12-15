"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import type * as React from "react";
import { textBox } from "../../lib/classes";
import { withClass } from "../../lib/utils";

/**
 * A text box outside a form field: the search box of a table toolbar. In a form use Field
 * (label, description and error come with it). Give it an `aria-label` when it has no label.
 */
export function Input({ className, ...props }: React.ComponentProps<typeof BaseInput>) {
  return <BaseInput {...props} className={withClass(textBox, className)} />;
}
