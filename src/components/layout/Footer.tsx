import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site-config";
import TextLink from "@/components/ui/TextLink";
import Container from "./Container";

export default async function Footer() {
  "use cache";
  cacheLife("hours");
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-footer pt-16 tablet:pt-20">
      <Container className="grid gap-10 pb-12 tablet:grid-cols-2 desktop:grid-cols-[1fr_1.1fr_1fr] desktop:gap-16">
        <div className="tablet:col-span-2 desktop:col-span-1">
          <Link href={site.routes.home} className="block w-[190px]" aria-label="Hydrogen Studios — Home">
            <Image src="/logos/logo_color.svg" alt="" width={1077} height={491} sizes="190px" />
          </Link>
          <p className="mt-5 max-w-65 text-sm text-muted">{site.tagline}</p>
        </div>
        <nav aria-label="Footer explore">
          <h2 className="mb-4 font-body text-label tracking-widest text-muted">EXPLORE</h2>
          <ul>
            {[
              ["Our Story", site.anchors.studio], ["Speedbreak", site.routes.speedbreak],
              [site.products.avc, site.routes.avc], [site.products.hvp, site.routes.hvp],
            ].map(([label, href]) => <li key={href}><TextLink href={href} tone="studio" className="text-body-sm">{label}</TextLink></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer support and contact" className="min-w-0">
          <h2 className="mb-4 font-body text-label tracking-widest text-muted">SUPPORT &amp; CONTACT</h2>
          <ul>
            <li><TextLink href={site.links.discord} tone="studio" className="text-body-sm">Discord — Community &amp; Support</TextLink></li>
            <li><TextLink href={site.links.email} tone="studio" className="wrap-anywhere text-body-sm">{site.email}</TextLink></li>
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-col items-start justify-between gap-2 border-t border-border py-6 text-label text-muted tablet:flex-row tablet:items-center">
        <p>© {year} {site.legalName}</p>
        <TextLink href="#top" tone="studio" className="gap-2 text-label">Back to top <span aria-hidden="true">↑</span></TextLink>
      </Container>
    </footer>
  );
}
