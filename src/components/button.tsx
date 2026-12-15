import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/utils";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-transparent font-sans font-semibold transition-colors active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-hover",
        secondary: "border-border-strong bg-surface text-ink hover:bg-surface-sunk",
        ghost: "bg-transparent text-primary hover:bg-primary-soft",
        // Tinted: a second positive action next to the primary one ("Guardar borrador" beside "Enviar").
        soft: "bg-primary-soft text-primary hover:brightness-95",
        danger: "bg-negative-soft text-negative hover:brightness-95",
        // Solid red, only for the final confirm of an action that can't be undone (ConfirmDialog).
        destructive: "bg-negative text-surface hover:brightness-110",
      },
      size: {
        md: "h-11 px-5 text-[15px]",
        sm: "h-8 px-3.5 text-[13px] [&_svg]:size-4",
        icon: "size-8 bg-surface-sunk text-ink hover:bg-border [&_svg]:size-4",
        // 44px square, for a lone icon action at control height (next to a 44px input).
        "icon-md": "size-11 bg-surface-sunk text-ink hover:bg-border",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * The action is running: a spinner replaces the leading icon, the button is disabled and
   * `aria-busy`. Pair it with a label that says so ("Guardando…").
   */
  loading?: boolean;
}

/** Pill-shaped action. One primary per screen or drawer; danger always leads to a confirmation step. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", loading, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), loading && "disabled:opacity-80", className)}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />
          {/* The leading icon (an aria-hidden element) gives its place to the spinner. */}
          {React.Children.toArray(children).filter((c) => !(React.isValidElement(c) && (c.props as { "aria-hidden"?: unknown })["aria-hidden"]))}
        </>
      ) : (
        children
      )}
    </button>
  ),
);
Button.displayName = "Button";
