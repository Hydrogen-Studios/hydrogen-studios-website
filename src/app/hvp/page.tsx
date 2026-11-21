import type { Metadata } from "next";
import ProjectPage, { ProjectOverview } from "@/components/projects/ProjectPage";
import ActionLink from "@/components/ui/ActionLink";

export const metadata: Metadata = { title: "Hydrogen Vehicle Physics | Hydrogen Studios", description: "A simcade modular async vehicle physics system for Unreal Engine 5, from Hydrogen Studios." };

export default function HVPPage() {
  return (
    <ProjectPage backHref="/#hvp" backLabel="Back to the developer tools" category="Unreal Engine 5 asset / Vehicle systems" title={<>Hydrogen<br />Vehicle Physics</>}>
      <ProjectOverview title="A closer look at HVP">
        <p>A simcade modular async vehicle physics system for Unreal Engine 5.</p>
        <p>Detailed product information, demonstration media, and product destinations will be added here when they’re ready to share.</p>
      </ProjectOverview>
      <ActionLink href="/#assets">Explore the studio’s developer tools</ActionLink>
    </ProjectPage>
  );
}
