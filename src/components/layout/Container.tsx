import type { ComponentPropsWithoutRef } from "react";

type ContainerProps = ComponentPropsWithoutRef<"div"> & { as?: "div" | "section" };

export default function Container({ as: Tag = "div", className = "", ...props }: ContainerProps) {
  return <Tag className={`mx-auto w-[calc(100%-var(--page-gutter))] max-w-page ${className}`} {...props} />;
}
