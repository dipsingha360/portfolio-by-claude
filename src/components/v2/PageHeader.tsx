import type { ReactNode } from "react";
import { bandPadding, container } from "@/lib/layout";

/** Design: each page opens on a rounded panel that sits under the floating navbar. */
export function PageHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <header className={`rounded-b-[40px] bg-surface pb-14 pt-32 md:rounded-b-[56px] md:pb-[72px] ${bandPadding}`}>
      <div className={`${container} flex flex-col gap-6 ${className}`}>{children}</div>
    </header>
  );
}

/** Centred content column with the shared side padding. */
export function Section({
  children,
  className = "",
  id,
  label,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={bandPadding}>
      <div className={`${container} ${className}`}>{children}</div>
    </section>
  );
}

/** Small rounded tag (design: blue-tinted pill). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-chip-line bg-chip px-3 py-1.5 text-[13px] leading-4 text-accent-text">
      {children}
    </span>
  );
}

/** Neutral pill used for skills and tools. */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-panel px-3.5 py-2 text-[13px] leading-4">{children}</span>
  );
}

/** Design's quote-mark glyph, in the accent colour. */
export function QuoteMark({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={(size * 26) / 34} viewBox="0 0 34 26" className="fill-accent">
      <path d="M2 24 10 2h6L9 24zM18 24 26 2h6l-7 22z" />
    </svg>
  );
}

/** Light pill button with an arrow (design: "Explore more work", "Book a call"). */
export const pillButton =
  "inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full bg-action-primary px-[22px] py-3.5 text-[15px] font-medium leading-5 text-text-inverse transition-opacity hover:opacity-85";

/** Outlined pill button, same size as pillButton, for a second action beside it. */
export const pillButtonSecondary =
  "inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full border border-border-control px-[22px] py-3.5 text-[15px] font-medium leading-5 text-text-primary transition-colors hover:bg-raised";

export function ArrowRight() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
