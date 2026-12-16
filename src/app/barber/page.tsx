import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { BarberExperienceClient } from "@/components/sparo-verticals/DarkAndPrecisionLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "barber");
  return buildDemoMetadata({
    industry: "barber",
    title: "Barber Shop & Grooming Demo",
    description: "Vintage-modern barbershop showcase connected to Sparo chair scheduling.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "barber");
  return <BarberExperienceClient lead={lead} />;
}
