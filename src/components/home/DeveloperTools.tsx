import Container from "@/components/layout/Container";
import ChapterLabel from "@/components/ui/ChapterLabel";
import AvcPreview from "./AvcPreview";
import HvpPreview from "./HvpPreview";
import ParallaxBackground from "@/components/media/ParallaxBackground";

export default function DeveloperTools() {
  return (
    <section id="assets" className="border-y border-border bg-surface-hero py-section" aria-labelledby="assets-title">
      <Container>
        <div className="flex flex-wrap justify-between gap-5">
          <ChapterLabel>DEVELOPER TOOLS</ChapterLabel>
          <p className="text-label font-thin text-muted">UNREAL ENGINE ASSETS</p>
        </div>
        <h2 id="assets-title" className="uppercase mt-10 max-w-[850px] text-section">From our studio to yours.</h2>
        <p className="mt-6 max-w-[560px] text-base text-muted">[VERIFY PRODUCT RELATIONSHIP]</p>
        <p className="mt-2 text-label text-muted">Development preview · Internal project use awaiting confirmation.</p>
        <div className="mt-16 tablet:mt-20 desktop:mt-28">
          <AvcPreview />
          <div className="my-16 h-px bg-border tablet:my-20 desktop:my-28" aria-hidden="true" />
          <HvpPreview />
        </div>
      </Container>
    </section>
  );
}
