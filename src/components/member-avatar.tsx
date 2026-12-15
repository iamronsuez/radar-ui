import * as React from "react";
import { cn } from "../lib/utils";

// Fills with the initials color that passes contrast on each (see the avatar-* token notes).
const tones = [
  "bg-avatar-1 text-on-primary",
  "bg-avatar-2 text-on-sun",
  "bg-avatar-3 text-surface",
  "bg-avatar-4 text-surface",
  "bg-avatar-5 text-[#14231c]",
] as const;

const sizes = {
  xs: "size-5 text-[9px]",
  sm: "size-7 text-[11px]",
  md: "size-9 text-[13px]",
  lg: "size-14 text-[18px]",
  xl: "size-24 text-[30px]",
};

export type AvatarSize = keyof typeof sizes;

export interface MemberAvatarProps {
  name: string;
  /** Stable member id; picks the same color for this person everywhere. */
  id: number | string;
  /** Profile photo (signed URL from Storage). Falls back to initials if missing or broken. */
  src?: string | null;
  size?: AvatarSize;
  /** Read the name to screen readers. Off when the name is already written next to it. */
  labelled?: boolean;
  className?: string;
}

/** Which of the five avatar-* colors belongs to this member. Shared with ParticipationBar. */
export function toneIndex(id: number | string) {
  if (typeof id === "number") return Math.abs(id) % tones.length;
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(hash) % tones.length;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** The face of every person in the fund: their photo, or their initials in their color. */
export function MemberAvatar({ name, id, src, size = "md", labelled, className }: MemberAvatarProps) {
  // Remember which URL failed, so a new src gets a fresh try without an effect racing the error event.
  const [brokenSrc, setBrokenSrc] = React.useState<string | null>(null);
  const showPhoto = src && src !== brokenSrc;
  return (
    <span
      role={labelled ? "img" : undefined}
      aria-label={labelled ? name : undefined}
      aria-hidden={labelled ? undefined : true}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-pill font-sans font-semibold",
        showPhoto ? "bg-surface-sunk" : tones[toneIndex(id)],
        sizes[size],
        className,
      )}
    >
      {showPhoto ? <img src={src} alt="" className="size-full object-cover" onError={() => setBrokenSrc(src)} /> : initials(name)}
    </span>
  );
}

export interface AvatarStackProps {
  people: { name: string; id: number | string; src?: string | null }[];
  /** How many faces before "+N". */
  max?: number;
  /** Everyone in the group, from SQL, when `people` is only the first few. */
  total?: number;
  size?: "xs" | "sm" | "md";
  className?: string;
}

/** A few overlapping faces and "+N" for a group: the associates of a crew, the approvers of a request. */
export function AvatarStack({ people, max = 4, total, size = "sm", className }: AvatarStackProps) {
  const shown = people.slice(0, max);
  const count = total ?? people.length;
  const rest = count - shown.length;
  const label = `${shown.map((p) => p.name).join(", ")}${rest > 0 ? ` y ${rest} más` : ""}`;
  return (
    <span role="img" aria-label={label} className={cn("inline-flex items-center", className)}>
      {shown.map((p, i) => (
        <MemberAvatar key={p.id} name={p.name} id={p.id} src={p.src} size={size} className={cn("ring-2 ring-surface", i > 0 && "-ml-2")} />
      ))}
      {rest > 0 && (
        <span
          aria-hidden
          className={cn("-ml-2 inline-flex items-center justify-center rounded-pill bg-surface-sunk font-semibold text-ink-muted ring-2 ring-surface", sizes[size])}
        >
          +{rest}
        </span>
      )}
    </span>
  );
}
