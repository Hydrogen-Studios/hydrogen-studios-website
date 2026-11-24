"use client";

import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & { href: string };

export default function SectionLink({ href, ...props }: Props) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = href.indexOf("#");
        const section = hash >= 0 ? document.getElementById(href.slice(hash + 1)) : null;
        if (!section) return;
        event.preventDefault();
        section.scrollIntoView({
          block: "start",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        // Move keyboard navigation to the destination instead of leaving it in the hero.
        const heading = section.querySelector<HTMLElement>("h1, h2, h3") ?? section;
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }}
    />
  );
}
