import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { YogaHomeClient } from "@/components/yoga/YogaPublicPages";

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
    title: "Yoga & Wellness Studio Demo",
    description: "Warm, organic yoga sanctuary website & studio management software demo.",
    lead,
  });
}

export default async function YogaHomePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return <YogaHomeClient lead={lead} />;
}
