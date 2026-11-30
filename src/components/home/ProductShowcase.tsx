import type { ReactNode } from "react";
import ActionLink from "@/components/ui/ActionLink";
import styles from "./ProductShowcase.module.css";
import themes from "@/components/projects/ProductTheme.module.css";

type ProductShowcaseProps = {
  id: "dynacam" | "octane";
  identifier: string;
  title: string;
  description: string;
  features: readonly [string, string, string];
  href: "/dynacam" | "/octane";
  cta: string;
  children: ReactNode;
};

export default function ProductShowcase({ id, identifier, title, description, features, href, cta, children }: ProductShowcaseProps) {
  return (
    <article id={id} className={`${styles.showcase} ${id === "octane" ? themes.octane : themes.dynacam}`} data-reverse={id === "octane"} aria-labelledby={id + "-title"}>
      <div className={styles.copy}>
        <p className="text-label font-thin text-muted">{identifier}</p>
        <h3 id={id + "-title"} className="mt-5 text-product">{title}</h3>
        <p className="mt-6 max-w-[500px] text-base text-copy">{description}</p>
        <ul className="mt-3 grid gap-3 text-body-sm text-copy upper">
          {features.map((feature) => <li key={feature} className="flex items-baseline gap-4"><span aria-hidden="true" className="relative -top-1 h-px w-3 shrink-0 bg-accent" /><span className="min-w-0 wrap-anywhere">{feature}</span></li>)}
        </ul>
      </div>
      <div className={styles.media}>{children}</div>
      <ActionLink href={href} className={styles.action}>{cta}</ActionLink>
    </article>
  );
}
