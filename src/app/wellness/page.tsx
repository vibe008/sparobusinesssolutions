import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { WellnessExperienceClient } from "@/components/sparo-verticals/WellnessAndCareLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "wellness");
  return buildDemoMetadata({
    industry: "wellness",
    title: "Holistic Wellness Center Demo",
    description: "Integrative breath, sound, and holistic wellness hub connected to Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "wellness");
  return <WellnessExperienceClient lead={lead} />;
}
