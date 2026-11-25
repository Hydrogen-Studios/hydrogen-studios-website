import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bigShoulders = localFont({
  src: [
    {
      path: "../fonts/Anton-Regular.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/Anton-Regular.ttf",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-header",
  display: "swap",
});

const madeOuterSans = localFont({
  src: [
    {
      path: "../fonts/MADE Outer Sans Bold PERSONAL USE.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/MADE Outer Sans Thin PERSONAL USE.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/MADE Outer Sans Thin PERSONAL USE.otf",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-made-outer-sans",
  display: "swap",
});

const darkDimension = localFont({
  preload: false,
  src: "../fonts/Dark Dimension.ttf",
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: "Hydrogen Studios",
  description: "Meet Hydrogen Studios, the game studio developing Speedbreak and camera and vehicle physics tools for Unreal Engine.",
};

import Header from "@/components/layout/Header";
import StudioHeaderBoundary from "@/components/layout/StudioHeaderBoundary";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/motion/ScrollReveal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${madeOuterSans.variable} ${darkDimension.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col">
        <a className="fixed top-3 left-5 z-100 -translate-y-[180%] bg-white px-5 py-3 text-[#0a1120] focus:translate-y-0" href="#main-content">Skip to content</a>
        <StudioHeaderBoundary><Header /></StudioHeaderBoundary>
        <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
        <ScrollReveal><Footer /></ScrollReveal>
      </body>
    </html>
  );
}
