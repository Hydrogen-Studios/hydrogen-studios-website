import OctaneProductPage from "@/components/projects/OctanePage";
import StructuredData from "@/components/seo/StructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("octane");

export default function OctanePage() {
  return <><StructuredData page="octane" /><OctaneProductPage /></>;
}
