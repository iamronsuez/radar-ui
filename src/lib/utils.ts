import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ClassProp<State> = string | ((state: State) => string | undefined) | undefined;

/** Puts our classes first and the caller's after, for Base UI's string-or-function `className`. */
export function withClass<State>(base: string, className: ClassProp<State>): string | ((state: State) => string) {
  return typeof className === "function" ? (state: State) => cn(base, className(state)) : cn(base, className);
}
