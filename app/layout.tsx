import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ZARI — Couture Bridal & Occasion Wear Atelier",
    template: "%s",
  },
  description:
    "ZARI is a couture atelier for bridal and occasion wear in Hyderabad — handwoven fabrics, hand-set zardozi embroidery, and made-to-measure tailoring.",
  metadataBase: new URL("https://zari-couture.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
