import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site-config";
import TextLink from "@/components/ui/TextLink";
import Container from "./Container";
import styles from "./Footer.module.css";
import BackToTop from "./BackToTop";

export default async function Footer() {
  "use cache";
  cacheLife("hours");
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-footer pt-16 tablet:pt-20">
      <Container className="grid gap-8 pb-12 tablet:grid-cols-2 desktop:grid-cols-[1fr_1.1fr_1fr]">
        <div className="tablet:col-span-2 desktop:col-span-1">
          <Link href={site.routes.home} className="block w-[160px]" aria-label="Hydrogen Studios — Home">
            <Image src="/logos/logo_color.svg" alt="" width={1077} height={491} sizes="160px" />
          </Link>
        </div>
        <nav aria-label="Footer explore" className="min-w-0 border-t border-border pt-6 tablet:border-t-0 tablet:pt-0 desktop:border-l desktop:pl-8">
          <h2 className="mb-4 font-body text-label font-thin text-muted">EXPLORE</h2>
          <ul className={styles.links}>
            {[
              ["Our Story", site.anchors.studio], ["Speedbreak", site.routes.speedbreak],
              [site.products.dynacam, site.routes.dynacam], [site.products.octane, site.routes.octane],
            ].map(([label, href]) => <li key={href}><TextLink href={href} tone="studio">{label}</TextLink></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer support and contact" className="min-w-0 border-t border-border pt-6 tablet:border-t-0 tablet:border-l tablet:pt-0 tablet:pl-8">
          <h2 className="mb-4 font-body text-label font-thin text-muted">SUPPORT &amp; CONTACT</h2>
          <ul className={styles.links}>
            <li><TextLink href={site.links.discord} tone="studio">Discord — Community &amp; Support</TextLink></li>
            <li><TextLink href={site.links.email} tone="studio" className="wrap-anywhere">{site.email}</TextLink></li>
          </ul>
        </nav>
      </Container>
      <Container className="grid gap-4 border-t border-border py-6 text-label text-muted desktop:grid-cols-[auto_minmax(0,1fr)_auto] desktop:items-center desktop:gap-8">
        <p className="desktop:whitespace-nowrap">© {year} {site.legalName}</p>
        <p className="max-w-[620px] text-xs leading-relaxed desktop:justify-self-center desktop:text-center">Unreal® Engine is a trademark or registered trademark of Epic Games, Inc.</p>
        <BackToTop />
      </Container>
    </footer>
  );
}
