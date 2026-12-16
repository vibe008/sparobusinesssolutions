import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { TattooExperienceClient } from "@/components/sparo-verticals/DarkAndPrecisionLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "tattoo");
  return buildDemoMetadata({
    industry: "tattoo",
    title: "Tattoo & Piercing Studio Demo",
    description: "Dark-gallery tattoo portfolio and consultation intake integrated with Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "tattoo");
  return <TattooExperienceClient lead={lead} />;
}
