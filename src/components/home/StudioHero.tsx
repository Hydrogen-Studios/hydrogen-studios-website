import Image from "next/image";
import Container from "@/components/layout/Container";
import ActionLink from "@/components/ui/ActionLink";
import { heroNavigation, site } from "@/lib/site-config";
import styles from "./StudioHero.module.css";

export default function StudioHero() {
  return (
    <section id="studio-hero" className={styles.hero} aria-labelledby="hero-title">
      <Container className="relative z-1 grid items-center gap-12 py-16 tablet:grid-cols-[1fr_1fr] tablet:gap-12 tablet:py-20 desktop:gap-24">
        <div>
          <h1 id="hero-title" tabIndex={-1} className="max-w-[280px] tablet:max-w-[380px] desktop:max-w-[500px]">
            <span className="sr-only">{site.name}</span>
            <Image src="/logos/logo_color.svg" alt="" width={1077} height={491} sizes="(min-width: 1680px) 500px, (min-width: 1100px) 38vw, (min-width: 760px) 42vw, 280px" loading="eager" fetchPriority="high" className="block h-auto w-full" />
          </h1>
          <p className="mt-6 text-base text-muted">{site.tagline}</p>
          <ActionLink href={site.links.discord} variant="secondary" tone="studio" compact className="mt-6">JOIN OUR DISCORD</ActionLink>
        </div>
        <nav aria-label="Explore the homepage" className="w-full tablet:ml-auto tablet:max-w-[480px]">
          <ol>
            {heroNavigation.map(({ number, label, subtitle, href }) => (
              <li key={number} className="border-b border-border">
                <a href={href} className="group grid grid-cols-[24px_minmax(0,1fr)] items-start gap-4 py-5 transition-colors hover:text-focus focus-visible:text-focus active:text-muted desktop:gap-5 desktop:py-6">
                  <span className="pt-1 text-label text-muted">{number}</span>
                  <span>
                    <span className={styles.destination}>{label}</span>
                    <span className="mt-2 block text-sm text-muted">{subtitle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
      <p className="absolute inset-x-5 bottom-5 text-center text-xs text-muted">Cinematic automotive artwork pending · Development preview</p>
    </section>
  );
}
