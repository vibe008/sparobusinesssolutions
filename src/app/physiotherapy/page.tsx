import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { PhysiotherapyExperienceClient } from "@/components/sparo-verticals/DarkAndPrecisionLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "physiotherapy");
  return buildDemoMetadata({
    industry: "physiotherapy",
    title: "Physical Therapy & Sports Rehab Demo",
    description: "Sports physiotherapy body-zone rehab showcase integrated with Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "physiotherapy");
  return <PhysiotherapyExperienceClient lead={lead} />;
}
