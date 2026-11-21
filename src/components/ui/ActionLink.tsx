import Link from "next/link";
import type { ComponentProps } from "react";

type ActionLinkProps = ComponentProps<typeof Link> & {
  compact?: boolean;
  variant?: "primary" | "secondary";
  tone?: "project" | "studio";
};

export default function ActionLink({ children, className = "", compact = false, variant = "primary", tone = "project", ...props }: ActionLinkProps) {
  const treatment = variant === "primary"
    ? tone === "studio" ? "border-transparent bg-accent text-white hover:bg-accent-hover" : "border-transparent bg-[var(--project-action)] text-white hover:bg-[var(--project-action-hover)]"
    : "border-border bg-surface text-foreground hover:border-muted";
  return (
    <Link className={`group inline-flex items-center justify-between gap-6 rounded-button border px-6 py-2.5 text-sm leading-normal font-bold underline-offset-4 transition-colors duration-200 hover:underline active:brightness-90 ${treatment} ${compact ? "min-h-11" : "min-h-14"} ${className}`} {...props}>
      {children}
      <svg aria-hidden="true" className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
    </Link>
  );
}
