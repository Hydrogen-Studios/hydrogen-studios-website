import OctaneProductPage from "@/components/projects/OctanePage";
import StructuredData from "@/components/seo/StructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("octane"),
  icons: { icon: [{ url: "/logos/octane-favicon.svg?v=2", type: "image/svg+xml", sizes: "any" }] },
};

export default function OctanePage() {
  return <><StructuredData page="octane" /><OctaneProductPage /></>;
}
