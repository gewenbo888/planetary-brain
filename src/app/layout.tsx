import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import Script from "next/script";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const cjk = Noto_Sans_SC({ subsets: ["latin"], variable: "--font-cjk", display: "swap", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://planetary-brain.psyverse.fun"),
  title: "THE PLANETARY BRAIN · 行星大脑",
  description:
    "The internet is evolving into a planetary-scale nervous system. A bilingual cinematic archive of how billions of humans, machines, and AI systems are merging into one interconnected cognitive network.",
  keywords: [
    "planetary brain",
    "global brain",
    "internet as nervous system",
    "civilization OS",
    "collective intelligence",
    "AI cortex",
    "distributed cognition",
    "planetary intelligence",
    "行星大脑",
    "全球大脑",
    "互联网神经系统",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Planetary Brain · 行星大脑" }],
    title: "THE PLANETARY BRAIN",
    description: "The internet is evolving into a planetary-scale nervous system.",
    url: "https://planetary-brain.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "THE PLANETARY BRAIN",
    description: "The internet is evolving into a planetary-scale nervous system.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04060c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${cjk.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
