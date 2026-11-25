"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Speedbreak owns its header; RootLayout still supplies the shared studio footer. */
export default function StudioHeaderBoundary({ children }: { children: ReactNode }) {
  return usePathname() === "/speedbreak" ? null : children;
}
