import type { Metadata } from "next";
import { Mukta, Yatra_One } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

const body = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
const display = Yatra_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: `${site.name} | ${site.nameHi}`,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
