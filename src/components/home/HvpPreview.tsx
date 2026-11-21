import { site } from "@/lib/site-config";
import ProductShowcase from "./ProductShowcase";
import styles from "./HvpArt.module.css";

export default function HvpPreview() {
  return (
    <ProductShowcase id="hvp" identifier="02 / VEHICLE PHYSICS" title={site.products.hvp.toUpperCase()}
      description="A simcade modular async vehicle physics system for Unreal Engine 5."
      features={["[VERIFY HVP FEATURE 1]", "[VERIFY HVP FEATURE 2]", "[VERIFY HVP FEATURE 3]"]}
      href={site.routes.hvp} cta="EXPLORE HVP">
      <figure>
        <div className={`${styles.composition} relative grid aspect-video place-items-center overflow-hidden`} aria-hidden="true">
          <div className={`${styles.tread} top-[-85px] left-[16%]`} />
          <div className={`${styles.tread} top-[-75px] right-[9%]`} />
          <span className={`${styles.label} relative font-heading text-7xl font-bold text-foreground`}>HVP</span>
        </div>
        <figcaption className="mt-3 text-label text-muted">Abstract studio artwork · Product media pending</figcaption>
      </figure>
    </ProductShowcase>
  );
}
