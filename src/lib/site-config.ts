import { studioLinks } from "./studio-links";

type SitePath = "/" | "/speedbreak" | "/dynacam" | "/octane";
type HomeAnchor = `/#${"studio" | "speedbreak" | "assets" | "find-us" | "dynacam" | "octane"}`;

export const site = {
  name: "Hydrogen Studios",
  legalName: "Hydrogen Studios, LLC",
  tagline: "From vehicle physics to virtual worlds.",
  routes: { home: "/", speedbreak: "/speedbreak", dynacam: "/dynacam", octane: "/octane" } satisfies Record<string, SitePath>,
  anchors: { studio: "/#studio", speedbreak: "/#speedbreak", tools: "/#assets", contact: "/#find-us", dynacam: "/#dynacam", octane: "/#octane" } satisfies Record<string, HomeAnchor>,
  products: { dynacam: "DynaCam", octane: "OCTANE Vehicle Physics" },
  links: studioLinks,
  email: studioLinks.email.slice("mailto:".length),
} as const;

export const heroNavigation = [
  { number: "01", label: "OUR STORY", subtitle: "Behind the studio", href: site.anchors.studio },
  { number: "02", label: "SPEEDBREAK", subtitle: "Welcome to Blackwater", href: site.anchors.speedbreak },
  { number: "03", label: "FOR DEVELOPERS", subtitle: "Our development tools", href: site.anchors.tools },
  { number: "04", label: "CONTACT US", subtitle: "Get in touch", href: site.anchors.contact },
] as const;
