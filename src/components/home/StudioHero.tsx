import HeroIntro from "./HeroIntro";
import HeroLogo from "./HeroLogo";
import Container from "@/components/layout/Container";
import ActionLink from "@/components/ui/ActionLink";
import SectionLink from "@/components/ui/SectionLink";
import { heroNavigation, site } from "@/lib/site-config";
import styles from "./StudioHero.module.css";
import ParallaxBackground from "@/components/media/ParallaxBackground";

export default function StudioHero() {
  return (
    <HeroIntro className={styles.hero}>
      <ParallaxBackground src="/media/wallpaper1.png" speed={0.8} revealOnLoad />
      <Container className="relative z-1 grid items-center gap-12 pt-16 pb-32 mb-20 tablet:grid-cols-[1fr_1fr] tablet:gap-12 tablet:pt-20 desktop:gap-24 desktop:pb-20">
        <div className="text-center tablet:text-left">
          <h1 data-intro-logo id="hero-title" tabIndex={-1} className="mx-auto max-w-[224px] tablet:mx-0 tablet:max-w-[304px] desktop:max-w-[400px]">
            <span className="sr-only">{site.name}</span>
            <HeroLogo />
          </h1>
          <p data-intro-support className="mt-6 text-base text-muted">{site.tagline}</p>
          <ActionLink data-intro-support href={site.links.discord} variant="secondary" tone="studio" compact className="mt-6">JOIN OUR DISCORD</ActionLink>
        </div>
        <nav aria-label="Explore the homepage" className="w-full tablet:ml-auto tablet:max-w-[480px]">
          <ol>
            {heroNavigation.map(({ number, label, subtitle, href }) => (
              <li data-intro-support key={number} className="border-b border-border">
                <SectionLink href={href} className="group grid grid-cols-[24px_minmax(0,1fr)] items-start gap-4 py-5 transition-colors hover:text-focus focus-visible:text-focus active:text-muted desktop:gap-5 desktop:py-6">
                  <span className={`${styles.destinationNumber} mt-1 text-label text-muted`}>{number}</span>
                  <span>
                    <span className={styles.destination}>{label}</span>
                    <span className={`${styles.destinationSubtitle} mt-4 block text-sm text-muted`}>{subtitle}</span>
                  </span>
                </SectionLink>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
      <p data-intro-support className="absolute inset-x-5 bottom-18 text-center text-xs text-muted desktop:inset-x-48 desktop:bottom-5">Studio artwork · Development preview</p>
    </HeroIntro>
  );
}
