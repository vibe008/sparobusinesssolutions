import type { Metadata } from "next";
import { SparoHomeClient } from "@/components/sparo/SparoHomeClient";

export const metadata: Metadata = {
  title: "Sparo — Custom Business Websites & Interactive SaaS Platform",
  description:
    "Explore interactive website and SaaS management demos by Sparo for gyms, clinics, yoga studios, and coaching institutes.",
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return <SparoHomeClient />;
}
