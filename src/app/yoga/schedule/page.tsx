import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { YogaScheduleClient } from "@/components/yoga/YogaPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return buildDemoMetadata({
    industry: "yoga",
    title: "Morning & Evening Batch Schedule",
    description: "Filter studio and live online yoga batches and reserve your mat.",
    lead,
  });
}

export default async function YogaSchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return <YogaScheduleClient lead={lead} />;
}
