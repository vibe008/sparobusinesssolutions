import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { YogaClassesClient } from "@/components/yoga/YogaPublicPages";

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
    title: "Programs, Meditation Retreats & Corporate Yoga",
    description: "Explore weekend meditation retreats, sound workshops, and corporate desk yoga.",
    lead,
  });
}

export default async function YogaClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return <YogaClassesClient lead={lead} />;
}
