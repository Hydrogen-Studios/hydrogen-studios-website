import DemoPlayer from "@/components/media/DemoPlayer";
import { site } from "@/lib/site-config";
import ProductShowcase from "./ProductShowcase";

export default function DynaCamPreview() {
  return (
    <ProductShowcase id="dynacam" identifier="01 / CAMERA SYSTEM" title={site.products.dynacam.toUpperCase()}
      description="A customizable, modular camera system for pawns. Drop it into your project, choose a camera profile, and tune its behavior in real time."
      features={["Drag-and-drop integration", "Camera Profile Data Assets with real-time tuning", "Blueprint and C++ accessible camera controls"]}
      href={site.routes.dynacam} cta="EXPLORE DynaCam">
      <DemoPlayer />
    </ProductShowcase>
  );
}
