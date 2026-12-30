import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { MobileBar } from "@/components/MobileBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "JuaFix Kenya — Solar installers and repair by county",
    template: "%s · JuaFix Kenya",
  },
  description:
    "Find solar installers, inverter and battery repair technicians, and solar equipment dealers in Kenya by county and town.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}>
      <head>
        <meta property="og:title" content="JuaFix Kenya" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="min-h-full pb-24 md:pb-0">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl px-4 py-5">{children}</main>
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
