import PluginPage from "@/components/projects/PluginPage";
import StructuredData from "@/components/seo/StructuredData";
import { plugins } from "@/lib/plugin-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("octane");

export default function OctanePage() {
  return <><StructuredData page="octane" /><PluginPage plugin={plugins.octane} /></>;
}
