import type { Metadata } from "next";
import PluginPage from "@/components/projects/PluginPage";
import { plugins } from "@/lib/plugin-content";

export const metadata: Metadata = { title: "Hydrogen Vehicle Physics | Hydrogen Studios", description: "A simcade modular async vehicle physics system for Unreal Engine 5, from Hydrogen Studios." };

export default function HVPPage() {
  return <PluginPage plugin={plugins.hvp} />;
}
