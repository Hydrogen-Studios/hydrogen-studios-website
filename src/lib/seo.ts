import type { Metadata } from "next";
import { site } from "./site-config";

export const siteUrl = "https://hydrogenstudios.us";
export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
export const studioLogo = "/logos/logo_color%20(2).png";

export const seoPages = {
  home: {
    name: site.name,
    path: site.routes.home,
    title: "Hydrogen Studios — Independent Game Development & Tools",
    description: "An independent game development studio creating immersive automotive experiences and advanced development tools for Unreal Engine.",
    image: studioLogo,
    imageAlt: "Hydrogen Studios logo",
  },
  speedbreak: {
    name: "Speedbreak",
    path: site.routes.speedbreak,
    title: "Speedbreak — Redefining Narrative-Driven Racing",
    description: "Discover Speedbreak, a story-driven racing game combining automotive culture, immersive storytelling and driving experiences.",
    image: studioLogo,
    imageAlt: "Hydrogen Studios logo",
  },
  octane: {
    name: site.products.octane,
    path: site.routes.octane,
    title: "OCTANE Vehicle Physics — Unreal Engine Vehicle Physics Framework",
    description: "Explore OCTANE, a comprehensive modular vehicle physics framework for Unreal Engine, spanning chassis dynamics, suspension, tires, drivetrain and vehicle authoring.",
    image: studioLogo,
    imageAlt: "Hydrogen Studios logo",
  },
  dynacam: {
    name: site.products.dynacam,
    path: site.routes.dynacam,
    title: "DynaCam — Advanced Vehicle Camera for Unreal Engine",
    description: "A modular vehicle camera system for creating dynamic, responsive and immersive driving experiences in Unreal Engine.",
    image: "/media/dynacam-demo.jpg",
    imageAlt: "DynaCam vehicle camera demo thumbnail",
  },
} as const;

export type SeoPage = keyof typeof seoPages;

export function canonicalUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata(key: SeoPage): Metadata {
  const { title, description, path, image, imageAlt } = seoPages[key];
  const url = canonicalUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      images: [{ url: canonicalUrl(image), alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: canonicalUrl(image), alt: imageAlt }],
    },
  };
}
