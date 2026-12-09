import DeveloperTools from "@/components/home/DeveloperTools";
import SpeedbreakPreview from "@/components/home/SpeedbreakPreview";
import FindUs from "@/components/home/FindUs";
import StudioIntro from "@/components/home/StudioIntro";
import StudioHero from "@/components/home/StudioHero";
import StructuredData from "@/components/seo/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData page="home" />
      <StudioHero />
      <StudioIntro />
      <SpeedbreakPreview />
      <DeveloperTools />
      <FindUs />
    </>
  );
}
