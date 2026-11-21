import type { Metadata } from "next";
import DemoPlayer from "@/components/media/DemoPlayer";
import ProjectPage, { ProjectOverview } from "@/components/projects/ProjectPage";
import TextLink from "@/components/ui/TextLink";

export const metadata: Metadata = { title: "Advanced Vehicle Camera | Hydrogen Studios", description: "Explore Hydrogen Studios’ customizable modular camera system for pawns, with Camera Profile Data Assets, runtime tuning, and Blueprint and C++ control." };

export default function AVCPage() {
  return (
    <ProjectPage backHref="/#avc" backLabel="Back to the developer tools" category="Unreal Engine asset / Camera systems" title={<>Advanced<br />Vehicle Camera</>} theme="avc">
      <ProjectOverview title="Customize the camera around your game">
        <p>A customizable, modular camera system for pawns, including non-vehicle pawns. Drag-and-drop integration, Camera Profile Data Assets, and runtime profile tuning help you shape the camera’s behavior.</p>
        <p>Use Blueprint and C++ accessible functions, custom game logic, and camera variables to control camera properties, local post-process effects, or camera shake.</p>
      </ProjectOverview>
      <DemoPlayer className="mx-auto max-w-[1000px]" />
      <div className="mt-[45px] flex flex-col items-start gap-3 border-t border-project-border pt-[30px] tablet:flex-row tablet:flex-wrap tablet:items-stretch tablet:gap-x-[35px] tablet:gap-y-[18px]">
        <h2 className="mb-2 w-full text-[2rem] leading-[1.15]">Documentation and support</h2>
        <TextLink className="text-sm" href="https://hydrogenstudios.notion.site/571ddd591baa4eb0b1b6c01ba2f8e1d5?v=5ee276a6c52143d381bce73a6ce6c979&amp;pvs=4">Read the AVC documentation</TextLink>
        <TextLink className="text-sm" href="https://discord.gg/szfndVXYFn">AVC support on Discord</TextLink>
        <TextLink className="text-sm" href="mailto:contact@hydrogenstudios.us">Email a question or bug report</TextLink>
      </div>
    </ProjectPage>
  );
}
