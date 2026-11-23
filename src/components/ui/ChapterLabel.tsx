import type { ComponentPropsWithoutRef } from "react";

export default function ChapterLabel({ className = "", ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={`flex items-center gap-4 font-body font-thin text-label text-muted uppercase after:h-px after:w-12 after:bg-border after:content-[''] ${className}`} {...props} />;
}
