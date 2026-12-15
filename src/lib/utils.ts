import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom type scale so `text-body` and `text-ink` don't cancel each other,
// and the `pill` radius so `rounded-pill` replaces a control's `rounded-sm` instead of sitting beside it.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["hero", "title", "stat", "heading", "body-lg", "body", "body-strong", "label", "caption", "chip", "code"] },
      ],
      rounded: [{ rounded: ["pill"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
