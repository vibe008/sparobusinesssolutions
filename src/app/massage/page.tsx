import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { MassageExperienceClient } from "@/components/sparo-verticals/WellnessAndCareLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "massage");
  return buildDemoMetadata({
    industry: "massage",
    title: "Massage & Body Therapy Studio Demo",
    description: "Organic bodywork pressure & blend calibration studio connected to Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "massage");
  return <MassageExperienceClient lead={lead} />;
}
