import { site } from "@/lib/site-config";
import ProductShowcase from "./ProductShowcase";
import OctaneLogo from "@/components/projects/OctaneLogo";

export default function OctanePreview() {
  return (
    <ProductShowcase id="octane" identifier="02 / VEHICLE PHYSICS" title={site.products.octane.toUpperCase()}
      description="A simcade modular async vehicle physics system for Unreal Engine 5."
      features={["Simcade vehicle physics", "Modular architecture", "Asynchronous physics"]}
      href={site.routes.octane} cta="EXPLORE OCTANE">
      <figure>
        <div className="grid aspect-video place-items-center rounded-[var(--radius-header)] border border-project-border bg-project-surface px-6 tablet:px-10">
          <OctaneLogo />
        </div>
        <figcaption className="mt-3 text-label text-muted">Product media pending</figcaption>
      </figure>
    </ProductShowcase>
  );
}
