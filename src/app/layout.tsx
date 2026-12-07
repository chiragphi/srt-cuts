import type { Metadata, Viewport } from "next";
import { Anton, Fraunces, Instrument_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono-space",
});

// Editorial serif for the landing page's display type.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://srtcuts.hair"),
  title: "SRT Cuts",
  description: "Licensed barber from Herriman, Utah. Book a cut at Savant Barbershop, South Jordan.",
  openGraph: {
    title: "SRT Cuts — Herriman barber",
    description: "Sharp cuts, clean lines. Book a cut at Savant Barbershop, South Jordan.",
    siteName: "SRT Cuts",
    type: "website",
    images: [{ url: "/srt-logo.png", width: 512, height: 512, alt: "SRT Cuts" }],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#09060d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${instrument.variable} ${spaceMono.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
