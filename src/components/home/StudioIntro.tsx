import Container from "@/components/layout/Container";
import ChapterLabel from "@/components/ui/ChapterLabel";

export default function StudioIntro() {
  return (
    <section id="studio" className="border-t border-border py-section" aria-labelledby="studio-title">
      <Container>
        <ChapterLabel id="studio-title">WHO WE ARE</ChapterLabel>
        <div className="mt-12 grid items-end gap-10 desktop:grid-cols-[1.45fr_1fr] desktop:gap-12">
          <h2 className="text-[clamp(2.5rem,8.4vw,8.125rem)] leading-[1.02] tracking-[-.025em] desktop:col-span-2 desktop:row-start-1">
            <span className="block">DRIVEN BY CARS.</span>
            <span className="block">INSPIRED BY ART.</span>
            <span className="block text-accent">BUILT FOR GAMES.</span>
          </h2>
          <p className="max-w-[440px] text-base text-muted before:mb-6 before:block before:h-0.5 before:w-12 before:bg-accent before:content-[''] desktop:col-start-2 desktop:ml-auto wide:max-w-[420px]">
            We&apos;re an independent studio bringing together our love for cars, art, and games to create experiences worth remembering.
          </p>
        </div>
      </Container>
    </section>
  );
}
