import type { ReactNode } from "react";
import ScrollReveal from "@/components/motion/ScrollReveal";

export default function Template({ children }: { children: ReactNode }) {
  return <ScrollReveal>{children}</ScrollReveal>;
}
