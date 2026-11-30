import type { ComponentPropsWithoutRef } from "react";

export default function GlassPanel({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`rounded-[var(--radius-header)] bg-[var(--glass-panel-background,rgba(0,0,0,0.5))] shadow-[var(--glass-shadow),var(--glass-inset-shadow)] backdrop-blur-md ${className}`} {...props} />;
}
