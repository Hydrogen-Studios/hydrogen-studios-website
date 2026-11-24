import type { Metadata } from "next";
import PluginPage from "@/components/projects/PluginPage";
import { plugins } from "@/lib/plugin-content";

export const metadata: Metadata = { title: "Advanced Vehicle Camera | Hydrogen Studios", description: "Explore Hydrogen Studios’ customizable modular camera system for pawns, with Camera Profile Data Assets, runtime tuning, and Blueprint and C++ control." };

export default function AVCPage() {
  return <PluginPage plugin={plugins.avc} />;
}
