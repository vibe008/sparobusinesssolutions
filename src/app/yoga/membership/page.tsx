import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { YogaMembershipClient } from "@/components/yoga/YogaPublicPages";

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
    title: "Studio Plans & Wellness Props Store",
    description: "Activate yoga studio plans and order cork mats, blocks, and wellness props.",
    lead,
  });
}

export default async function YogaMembershipPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return <YogaMembershipClient lead={lead} />;
}
