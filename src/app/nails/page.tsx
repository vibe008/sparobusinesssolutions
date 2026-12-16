import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { NailsExperienceClient } from "@/components/sparo-verticals/EditorialBeautyLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "nails");
  return buildDemoMetadata({
    industry: "nails",
    title: "Nail Studio & Lounge Demo",
    description: "Expressive nail studio shade selector and Sparo booking solution.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "nails");
  return <NailsExperienceClient lead={lead} />;
}
