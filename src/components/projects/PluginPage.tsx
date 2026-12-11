import Container from "@/components/layout/Container";
import DemoPlayer from "@/components/media/DemoPlayer";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlassPanel from "@/components/ui/GlassPanel";
import TextLink from "@/components/ui/TextLink";
import ResourceLink from "./ResourceLink";
import type { PluginContent } from "@/lib/plugin-content";
import { studioLinks } from "@/lib/studio-links";
import themes from "./ProductTheme.module.css";
import LicensePrice from "./LicensePrice";
import OctaneLogo from "./OctaneLogo";
import DynaCamLogo from "./DynaCamLogo";
import ProductHighlights from "./ProductHighlights";

export default function PluginPage({ plugin }: { plugin: PluginContent }) {
  return (
    <section className={`${plugin.id === "dynacam" ? themes.dynacam : themes.octane} ${themes.page}`} aria-labelledby="plugin-title">
      <Container className="pt-32 pb-16 tablet:pt-40 tablet:pb-[100px]">
        <header>
          <ChapterLabel>Developer Tools</ChapterLabel>
          <div className="mt-4 grid min-w-0 items-start gap-8 tablet:mt-6 desktop:grid-cols-[minmax(0,1fr)_340px] desktop:gap-12">
            <div className="min-w-0 [container-type:inline-size]">
              {plugin.id === "octane" ? <h1 id="plugin-title" className="mb-6 w-[65%] tablet:mb-8"><OctaneLogo preload /></h1> : <h1 id="plugin-title" className="mb-6 w-full max-w-[672px] tablet:mb-8"><DynaCamLogo secondary preload /></h1>}
              <nav aria-label={`${plugin.title.join(" ")} resources`} className="flex flex-wrap items-center gap-x-8 gap-y-1">
                <ResourceLink type="documentation" href={plugin.documentation} />
                <ResourceLink type="demo" />
              </nav>
            </div>
            <aside aria-label={`${plugin.title.join(" ")} pricing`} className="flex min-w-0 flex-col items-end text-right">
              <LicensePrice personalPrice={plugin.price} professionalPrice={plugin.professionalPrice} />
              <div className="mt-6"><ResourceLink type="fab" href={plugin.fab} /></div>
              <p className="mt-3 max-w-[260px] text-xs text-muted">Pricing and purchase handled on Fab.</p>
            </aside>
          </div>
          <ProductHighlights product={plugin.id} description={plugin.summary} />
        </header>
        <div className="mt-10 grid min-w-0 items-start gap-10 desktop:grid-cols-[minmax(0,1fr)_340px] desktop:gap-12">
          <div className="min-w-0">
            {plugin.id === "dynacam" ? <DemoPlayer /> : <figure><div className="grid aspect-video place-items-center border border-dashed border-project-border bg-project-surface px-6 text-center"><div><p className="text-lg">OCTANE Vehicle Physics demonstration</p><p className="mt-3 text-sm text-muted">Demonstration media pending.</p></div></div><figcaption className="pt-3 text-xs text-caption">Development preview · Product footage has not been supplied.</figcaption></figure>}
            <section className="mt-10 border-t border-project-border pt-8" aria-labelledby="implementation-title">
              <h2 id="implementation-title" className="text-[2rem] tablet:text-[2.5rem]">System capabilities</h2>
              <div className="mt-7 grid gap-7">
                {plugin.details.map(detail => <div key={detail.title}><h3 className="font-body text-lg">{detail.title}</h3><p className="mt-2 max-w-[760px] text-base text-copy">{detail.description}</p></div>)}
              </div>
            </section>
          </div>
          <aside aria-labelledby="specifications-title" className="min-w-0 row-start-1 desktop:col-start-2 desktop:row-start-auto">
            <GlassPanel className="p-6 tablet:p-8">
              <h2 id="specifications-title" className="text-[2.5rem] compact:text-[2.5rem]">Overview</h2>
              <dl className="mt-6 divide-y divide-project-border">
                {plugin.specifications.map(([label, value]) => <div key={label} className="py-4 first:pt-0 last:pb-0"><dt className="font-thin text-label text-muted">{label}</dt><dd className="mt-2 text-body-sm text-foreground">{value}</dd></div>)}
              </dl>
            </GlassPanel>
          </aside>
        </div>
        <section className="mt-12 border-t border-project-border pt-8 tablet:mt-16" aria-labelledby="support-title">
          <h2 id="support-title" className="text-[2rem]">Support & resources</h2>
          {plugin.id === "dynacam" ? <><p className="mt-4 max-w-[760px] text-base text-copy">Documentation includes guides for the camera system. For questions or bug reports, reach out on Discord or by email.</p><div className="mt-3 flex flex-wrap gap-x-8 gap-y-1"><TextLink className="text-sm" href={studioLinks.discord}>DynaCam support on Discord</TextLink><TextLink className="text-sm" href={studioLinks.email}>Email a question or bug report</TextLink></div><p className="mt-3 text-sm text-muted">Support is provided on a best-effort basis.</p></> : <p className="mt-4 max-w-[760px] text-base text-copy">OCTANE documentation and product support destinations will be added when they’re ready to share.</p>}
        </section>
      </Container>
    </section>
  );
}
