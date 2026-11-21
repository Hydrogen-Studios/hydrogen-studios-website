import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bigShoulders = localFont({
  src: [
    {
      path: "../fonts/BigShouldersDisplay-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/BigShouldersDisplay-Light.ttf",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-big-shoulders",
  display: "swap",
});

const baiJamjuree = localFont({
  src: [
    {
      path: "../fonts/BaiJamjuree-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/BaiJamjuree-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/BaiJamjuree-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-bai-jamjuree",
  display: "swap",
});

const darkDimension = localFont({
  preload: false,
  src: "../fonts/Dark Dimension.ttf",
  variable: "--font-accent",
});

const tjfHardhatt = localFont({
  preload: false,
  src: "../fonts/TjfHardhattXtraBold-q2nK6.otf",
  variable: "--font-accent-secondary",
});

export const metadata: Metadata = {
  title: "Hydrogen Studios",
  description: "Meet Hydrogen Studios, the game studio developing Speedbreak and camera and vehicle physics tools for Unreal Engine.",
};

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${baiJamjuree.variable} ${darkDimension.variable} ${tjfHardhatt.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col">
        <a className="fixed top-3 left-5 z-100 -translate-y-[180%] bg-white px-5 py-3 text-[#0a1120] focus:translate-y-0" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
