"use client";

import TextLink from "@/components/ui/TextLink";

export default function BackToTop() {
  return (
    <TextLink
      href="#top"
      tone="studio"
      underline={false}
      className="gap-2 text-label desktop:justify-self-end"
      onClick={(event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }}
    >
      BACK TO TOP <span aria-hidden="true">↑</span>
    </TextLink>
  );
}
