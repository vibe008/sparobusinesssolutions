import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { CoachingHomeClient } from "@/components/coaching/CoachingPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return buildDemoMetadata({
    industry: "coaching",
    title: "Coaching & Education Institute Demo",
    description: "Interactive coaching institute website & admissions/fee SaaS demo.",
    lead,
  });
}

export default async function CoachingHomePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return <CoachingHomeClient lead={lead} />;
}
