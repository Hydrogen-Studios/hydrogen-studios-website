import Container from "@/components/layout/Container";
import ActionLink from "@/components/ui/ActionLink";
import ChapterLabel from "@/components/ui/ChapterLabel";
import { site } from "@/lib/site-config";
import styles from "./SpeedbreakPreview.module.css";
import ParallaxBackground from "@/components/media/ParallaxBackground";

export default function SpeedbreakPreview() {
  return (
    <section id="speedbreak" className={styles.section} aria-labelledby="speedbreak-title">
      <ParallaxBackground src="/media/wallpaper2.png" speed={0.9} />
      <Container className="relative z-1">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <ChapterLabel>HYDROGEN STUDIOS PRESENTS</ChapterLabel>
          <p className="flex items-center gap-2.5 text-label font-thin text-muted">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />IN DEVELOPMENT
          </p>
        </div>
        <div className="mt-12 desktop:mt-16">
          <h2 id="speedbreak-title" className="text-[clamp(3.8rem,13vw,10rem)]">SPEEDBREAK</h2>
          <p className="mt-5 text-body-sm font-thin text-muted tablet:text-lg">WELCOME TO BLACKWATER</p>
          <p className="mt-7 max-w-[460px] text-base text-copy">An open-world street-racing RPG where car culture meets a gritty crime story. Build your ride, earn your place in Blackwater&apos;s underground, and uncover the corruption beneath its streets.</p>
          <ActionLink href={site.routes.speedbreak} tone="studio" className="mt-8">DISCOVER SPEEDBREAK</ActionLink>
        </div>
        <div className={styles.artwork} data-reveal>
          <p className="text-label text-muted">Artwork placeholder · Not a game screenshot</p>
        </div>
        <dl className="mt-12 flex flex-col gap-5 border-t border-border pt-6 text-label text-lg tablet:flex-row tablet:gap-10 desktop:mt-20">
          <div><dt className="mb-1 text-xs font-thin text-muted">CURRENT VERSION</dt><dd className="wrap-anywhere">0.5.0</dd></div>
          <div className="tablet:border-l tablet:border-border tablet:pl-10"><dt className="mb-1 text-xs font-thin text-muted">UP NEXT</dt><dd className="wrap-anywhere">ALPHA COMING SOON</dd></div>
        </dl>
      </Container>
    </section>
  );
}
