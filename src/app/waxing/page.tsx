import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { WaxingExperienceClient } from "@/components/sparo-verticals/WellnessAndCareLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "waxing");
  return buildDemoMetadata({
    industry: "waxing",
    title: "Waxing & Personal Care Studio Demo",
    description: "Clean personal care and area estimator integrated with Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "waxing");
  return <WaxingExperienceClient lead={lead} />;
}
