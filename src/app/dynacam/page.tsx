import PluginPage from "@/components/projects/PluginPage";
import StructuredData from "@/components/seo/StructuredData";
import { plugins } from "@/lib/plugin-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("dynacam");

export default function DynaCamPage() {
  return <><StructuredData page="dynacam" /><PluginPage plugin={plugins.dynacam} /></>;
}
