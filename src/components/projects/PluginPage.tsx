import Link from "next/link";
import Container from "@/components/layout/Container";
import DemoPlayer from "@/components/media/DemoPlayer";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlassPanel from "@/components/ui/GlassPanel";
import TextLink from "@/components/ui/TextLink";
import { secondaryActionClasses } from "@/components/ui/ActionLink";
import type { PluginContent } from "@/lib/plugin-content";
import { studioLinks } from "@/lib/studio-links";
import themes from "./ProductTheme.module.css";

function ResourceIcon({ type }: { type: "documentation" | "fab" }) {
  return (
    <svg className="size-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "documentation" ? <><path d="M12 5.5C9 3.5 5 3.5 2 5v15c3-1.5 7-1.5 10 .5 3-2 7-2 10-.5V5c-3-1.5-7-1.5-10 .5Z" /><path d="M12 5.5v15" /></> : <><path d="M2 3h3l3 13h11l3-9H6" /><circle cx="9" cy="21" r="1" /><circle cx="19" cy="21" r="1" /></>}
    </svg>
  );
}

function ResourceLink({ type, href }: { type: "documentation" | "fab"; href?: string }) {
  const label = type === "documentation" ? "Documentation" : "View on Fab";
  if (type === "fab") {
    const className = `inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-button px-4 py-2.5 font-body font-bold uppercase! ${secondaryActionClasses}`;
    return href ? <Link href={href} className={className}><ResourceIcon type={type} />{label}</Link>
      : <button type="button" disabled className={className}><ResourceIcon type={type} /><span>{label} <span className="text-xs">· Coming soon</span></span></button>;
  }
  return href ? (
    <TextLink className="gap-2.5 border border-transparent font-body text-sm font-bold uppercase!" href={href}><ResourceIcon type={type} />{label}</TextLink>
  ) : (
    <span className="inline-flex min-h-11 items-center gap-2.5 border border-transparent py-2.5 font-body text-sm font-bold uppercase! text-muted"><ResourceIcon type={type} /><span>{label} <span className="text-xs">(pending)</span></span></span>
  );
}

export default function PluginPage({ plugin }: { plugin: PluginContent }) {
  return (
    <section className={`${plugin.id === "avc" ? themes.avc : ""} ${themes.page}`} aria-labelledby="plugin-title">
      <Container className="pt-32 pb-16 tablet:pt-40 tablet:pb-[100px]">
        <header>
          <ChapterLabel>Developer Tools</ChapterLabel>
          <h1 id="plugin-title" className={`my-4 text-[clamp(2.875rem,10vw,8rem)] tablet:my-6 ${plugin.id === "avc" ? "text-project-soft" : ""}`}>{plugin.title[0]}<br />{plugin.title[1]}</h1>
          <p className="max-w-[850px] text-base text-copy tablet:text-lg">{plugin.summary}</p>
          <nav aria-label={`${plugin.title.join(" ")} resources`} className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-1">
            <ResourceLink type="documentation" href={plugin.documentation} />
            <ResourceLink type="fab" href={plugin.fab} />
          </nav>
        </header>
        <div className="mt-10 grid min-w-0 items-start gap-10 desktop:grid-cols-[minmax(0,1fr)_340px] desktop:gap-12">
          <div className="min-w-0">
            {plugin.id === "avc" ? <DemoPlayer /> : <figure><div className="grid aspect-video place-items-center border border-dashed border-project-border bg-project-surface/40 px-6 text-center"><div><p className="text-lg">Hydrogen Vehicle Physics demonstration</p><p className="mt-3 text-sm text-muted">Demonstration media pending.</p></div></div><figcaption className="pt-3 text-xs text-caption">Development preview · Product footage has not been supplied.</figcaption></figure>}
            <section className="mt-10 border-t border-project-border pt-8" aria-labelledby="implementation-title">
              <h2 id="implementation-title" className="text-[2rem] tablet:text-[2.5rem]">System capabilities</h2>
              <div className="mt-7 grid gap-7">
                {plugin.details.map(detail => <div key={detail.title}><h3 className="font-body text-lg">{detail.title}</h3><p className="mt-2 max-w-[760px] text-base text-copy">{detail.description}</p></div>)}
              </div>
            </section>
          </div>
          <aside aria-labelledby="specifications-title" className="min-w-0 row-start-1 desktop:col-start-2 desktop:row-start-auto">
            <GlassPanel className="p-6 tablet:p-8">
              <h2 id="specifications-title" className="text-[1.75rem]">Technical specifications</h2>
              <dl className="mt-6 divide-y divide-project-border">
                {plugin.specifications.map(([label, value]) => <div key={label} className="py-4 first:pt-0 last:pb-0"><dt className="font-thin text-label text-muted">{label}</dt><dd className="mt-2 text-body-sm text-foreground">{value}</dd></div>)}
              </dl>
            </GlassPanel>
          </aside>
        </div>
        <section className="mt-12 border-t border-project-border pt-8 tablet:mt-16" aria-labelledby="support-title">
          <h2 id="support-title" className="text-[2rem]">Support & resources</h2>
          {plugin.id === "avc" ? <><p className="mt-4 max-w-[760px] text-base text-copy">Documentation includes guides for the camera system. For questions or bug reports, reach out on Discord or by email.</p><div className="mt-3 flex flex-wrap gap-x-8 gap-y-1"><TextLink className="text-sm" href={studioLinks.discord}>AVC support on Discord</TextLink><TextLink className="text-sm" href={studioLinks.email}>Email a question or bug report</TextLink></div><p className="mt-3 text-sm text-muted">Support is provided on a best-effort basis.</p></> : <p className="mt-4 max-w-[760px] text-base text-copy">HVP documentation and product support destinations will be added when they’re ready to share.</p>}
        </section>
      </Container>
    </section>
  );
}
