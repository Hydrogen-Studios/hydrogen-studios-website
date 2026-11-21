import Link from "next/link";
import type { ComponentProps } from "react";

export default function TextLink({ className = "", tone = "project", ...props }: ComponentProps<typeof Link> & { tone?: "project" | "studio" }) {
  return <Link className={`inline-flex min-h-11 items-center py-2.5 underline underline-offset-[6px] transition-colors duration-200 hover:decoration-current focus-visible:decoration-current active:opacity-80 ${tone === "studio" ? "text-foreground decoration-transparent hover:text-focus" : "text-project-text decoration-current hover:text-white hover:decoration-2"} ${className}`} {...props} />;
}
