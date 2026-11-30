import type { Metadata } from "next";
import PluginPage from "@/components/projects/PluginPage";
import { plugins } from "@/lib/plugin-content";

const title = "OCTANE Vehicle Physics | Hydrogen Studios";
const description = "OCTANE Vehicle Physics is a simcade modular async vehicle physics system for Unreal Engine 5, from Hydrogen Studios.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://hydrogenstudios.us/octane" },
  openGraph: { title, description, url: "https://hydrogenstudios.us/octane", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function OctanePage() {
  return <PluginPage plugin={plugins.octane} />;
}
