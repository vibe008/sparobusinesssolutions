import type { Metadata } from "next";
import {
  DM_Sans,
  Fraunces,
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Newsreader,
  Plus_Jakarta_Sans,
  Syne,
  Work_Sans,
} from "next/font/google";
import { WhatsAppPreviewProvider } from "@/lib/demo-store";
import { FloatingWhatsAppButton } from "@/components/shared/SparoContactElements";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://demo.sparoconnects.com"),
  title: {
    default: "Sparo — Custom Business Websites & Interactive SaaS Platform",
    template: "%s | Sparo Digital Solutions",
  },
  description:
    "Explore interactive websites, booking workflows, WhatsApp automation, and industry-specific management software built by Sparo for gyms, clinics, yoga studios, and coaching institutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    plusJakarta.variable,
    instrumentSerif.variable,
    syne.variable,
    manrope.variable,
    newsreader.variable,
    fraunces.variable,
    dmSans.variable,
    workSans.variable,
    jetbrainsMono.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <body
        className="min-h-screen bg-[#F7F6F2] text-[#0B0D11] antialiased"
        suppressHydrationWarning
      >
        <WhatsAppPreviewProvider>
          {children}
          <FloatingWhatsAppButton />
        </WhatsAppPreviewProvider>
      </body>
    </html>
  );
}
