import type { Metadata } from "next";
import PluginPage from "@/components/projects/PluginPage";
import { plugins } from "@/lib/plugin-content";

const title = "DynaCam | Hydrogen Studios";
const description = "Explore DynaCam, Hydrogen Studios’ customizable modular camera system for pawns, with Camera Profile Data Assets, runtime tuning, and Blueprint and C++ control.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://hydrogenstudios.us/dynacam" },
  openGraph: { title, description, url: "https://hydrogenstudios.us/dynacam", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function DynaCamPage() {
  return <PluginPage plugin={plugins.dynacam} />;
}
