import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { SpaExperienceClient } from "@/components/sparo-verticals/WellnessAndCareLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "spa");
  return buildDemoMetadata({
    industry: "spa",
    title: "Day Spa & Sauna Sanctuary Demo",
    description: "Thermal sauna circuit hospitality experience connected to Sparo OS.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "spa");
  return <SpaExperienceClient lead={lead} />;
}
