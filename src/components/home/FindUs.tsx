import Container from "@/components/layout/Container";
import ChapterLabel from "@/components/ui/ChapterLabel";
import SocialIcon, { type SocialIconName } from "@/components/ui/SocialIcon";
import ParallaxBackground from "@/components/media/ParallaxBackground";
import { site } from "@/lib/site-config";

type Destination = { icon: SocialIconName; label: string; description: string; href: string };
const groups: { title: string; destinations: Destination[] }[] = [
  { title: "COMMUNITY", destinations: [
    { icon: "instagram", label: "Instagram", description: "Behind the scenes", href: site.links.instagram },
    { icon: "discord", label: "Discord", description: "Join the community", href: site.links.discord },
  ] },
  { title: "PRODUCTS & CONTACT", destinations: [
    { icon: "fab", label: "Fab Marketplace", description: "Explore our Unreal Engine assets", href: site.links.fab },
    { icon: "email", label: "Email", description: site.email, href: site.links.email },
  ] },
];

export default function FindUs() {
  return (
    <section id="find-us" className="relative isolate py-section" aria-labelledby="find-us-title">
      {/* <ParallaxBackground src="/media/wallpaper2a.png" speed={0.8} vignette vignetteSize = "60% 85%"/> */}
      <Container>
        <ChapterLabel>HYDROGEN STUDIOS</ChapterLabel>
        <div className="mt-10 grid gap-12 tablet:grid-cols-2 desktop:grid-cols-[1.05fr_1fr_1.2fr] desktop:gap-12">
          <div className="tablet:col-span-2 desktop:col-span-1">
            <h2 id="find-us-title" className="text-section">Find us.</h2>
            <p className="mt-5 text-lg text-muted">See what we&apos;re building.</p>
            <div className="mt-7 h-0.5 w-12 bg-accent" aria-hidden="true" />
          </div>
          {groups.map(({ title, destinations }) => (
            <nav key={title} aria-label={title} className="min-w-0">
              <h3 className="mb-5 font-body text-label font-thin text-muted">{title}</h3>
              <ul>
                {destinations.map(({ icon, label, description, href }) => (
                  <li key={icon} className="border-b border-border">
                    <a href={href} className="group grid min-h-[112px] grid-cols-[24px_minmax(0,1fr)_16px] items-center gap-4 py-6 transition-colors hover:text-focus focus-visible:text-focus active:text-muted">
                      <SocialIcon name={icon} />
                      <span className="min-w-0">
                        <span className="block text-lg uppercase font-bold">{label}</span>
                        <span className="mt-1 block wrap-anywhere text-sm text-muted">{description}</span>
                      </span>
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>
    </section>
  );
}
