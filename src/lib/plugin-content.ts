export type PluginContent = {
  id: "dynacam" | "octane";
  title: readonly [string, ...string[]];
  summary: string;
  price?: string;
  professionalPrice?: string;
  documentation?: string;
  fab?: string;
  specifications: readonly (readonly [string, ...string[]])[];
  details: readonly { title: string; description: string }[];
};

export const plugins: Record<PluginContent["id"], PluginContent> = {
  dynacam: {
    id: "dynacam",
    title: ["DynaCam"],
    summary: "A customizable, modular camera system for vehicle and non-vehicle pawns. Choose a camera profile and tune its behavior in real time.",
    price: "24.99",
    professionalPrice: "44.99",
    documentation: "https://hydrogenstudios.notion.site/571ddd591baa4eb0b1b6c01ba2f8e1d5?v=5ee276a6c52143d381bce73a6ce6c979&pvs=4",
    fab: "https://www.fab.com/listings/9429a46e-b835-432e-8dbd-6eff1d705032",
    specifications: [
      ["Engine version", "Unreal Engine 5.8+"],
      ["System", "Modular camera system"],
      ["Pawn support", "Vehicle and non-vehicle pawns"],
      ["Programming interface", "Blueprint and C++"],
    ],
    details: [
      { title: "Integration", description: "Drag-and-drop integration, an example pawn, and a commented node and function library help you get started." },
      { title: "Camera profiles", description: "Store camera behaviors in Camera Profile Data Assets. Cycle profiles and tune them in real time, starting with racing-inspired presets or creating your own." },
      { title: "Runtime control", description: "Use Blueprint and C++ accessible functions to alter camera properties during construction and at runtime. Custom game logic can drive the camera, while camera variables can drive local post-process effects or camera shake." },
    ],
  },
  octane: {
    id: "octane",
    title: ["OCTANE", "Vehicle Physics"],
    summary: "A comprehensive modular vehicle physics framework for Unreal Engine, positioned around accessible simcade handling.",
    documentation: "/octane/docs",
    specifications: [
      ["Engine version", "Unreal Engine 5.8+"],
      ["System", "Vehicle physics"],
      ["Driving model", "Simcade"],
      ["Architecture", "Modular · Async"],
    ],
    details: [
      { title: "System overview", description: "OCTANE Vehicle Physics is a simcade modular async vehicle physics system for Unreal Engine 5." },
      { title: "Technical details pending", description: "Detailed features, integration guidance, and tuning information will be added when they’re ready to share." },
    ],
  },
};
