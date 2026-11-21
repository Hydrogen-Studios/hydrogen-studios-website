import { speedbreakPitch } from "@/lib/product-content";
import type { Metadata } from "next";
import ProjectPage, { ProjectOverview } from "@/components/projects/ProjectPage";
import Availability from "@/components/ui/Availability";

export const metadata: Metadata = { title: "Speedbreak | Hydrogen Studios", description: "An open-world street-racing RPG where car culture meets a gritty crime story. In development at Hydrogen Studios." };

export default function SpeedbreakPage() {
  return (
    <ProjectPage backHref="/#speedbreak" backLabel="Back to the studio’s work" category="Original game / In development" title="Speedbreak" theme="speedbreak">
      <ProjectOverview title="An open-world street-racing RPG set in Blackwater">
        <p>{speedbreakPitch}</p>
        <Availability />
      </ProjectOverview>
      <div className="border border-project-border border-l-[3px] border-l-hot-pink p-6 [background:radial-gradient(ellipse_at_left,color-mix(in_srgb,var(--project-accent)_24%,transparent),transparent_75%),var(--project-surface)] tablet:p-[35px]">
        <p className="mb-3 font-heading text-[2rem] leading-[1.1] font-bold">More from Blackwater</p>
        <span className="text-body-sm text-project-text">Gameplay imagery and community destinations will be added here when they’re ready to share.</span>
      </div>
    </ProjectPage>
  );
}
