import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./ActionLink.module.css";

export const secondaryActionClasses = "border border-border bg-surface text-sm text-foreground transition-colors duration-200 enabled:hover:border-muted hover:border-muted disabled:cursor-not-allowed disabled:text-muted disabled:hover:border-border";

type ActionLinkProps = ComponentProps<typeof Link> & {
  compact?: boolean;
  variant?: "primary" | "secondary";
  tone?: "project" | "studio";
};

export default function ActionLink({ children, className = "", compact = false, variant = "primary", tone = "project", ...props }: ActionLinkProps) {
  const treatment = variant === "primary"
    ? `${styles.primary} ${tone === "studio" ? styles.studio : ""} border-0 text-body-sm text-white`
    : secondaryActionClasses;
  return (
    <Link className={`${styles.action} group inline-flex w-fit max-w-full items-center justify-start gap-3 rounded-button px-6 py-2.5 font-body leading-normal font-bold underline-offset-4 active:brightness-90 ${treatment} ${compact ? "min-h-11" : "min-h-14"} ${className}`} {...props}>
      {children}
      <svg aria-hidden="true" className="relative top-px h-5 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 14 24" fill="currentColor"><path d="M0 5h7l7 7-7 7H0l7-7Z" /></svg>
    </Link>
  );
}
