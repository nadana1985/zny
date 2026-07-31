import type { Metadata } from "next";
import { Playfair_Display, EB_Garamond, JetBrains_Mono } from "next/font/google";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Zen N Youniq | Bespoke Luxury Corporate Gifting",
  description:
    "Crafting bespoke luxury gifting experiences for enterprises. AI-powered custom hampers, laser-engraved tech, sustainable eco-gifts, and artisanal curations.",
  keywords: [
    "corporate gifting",
    "luxury gifts",
    "custom hampers",
    "branded gifts",
    "eco-friendly gifts",
    "India",
  ],
  openGraph: {
    title: "Zen N Youniq | Bespoke Luxury Corporate Gifting",
    description:
      "Crafting bespoke luxury gifting experiences for enterprises. AI-powered custom hampers, laser-engraved tech, sustainable eco-gifts.",
    url: "https://zny.co.in",
    siteName: "Zen N Youniq",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${ebGaramond.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--zny-obsidian)] text-[var(--zny-silk)]">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
