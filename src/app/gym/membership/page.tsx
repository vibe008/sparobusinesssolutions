import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { GymMembershipClient } from "@/components/gym/GymPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return buildDemoMetadata({
    industry: "gym",
    title: "Membership Plans & Online Registration",
    description: "Explore gym membership tiers, offers, and instant signup.",
    lead,
  });
}

export default async function GymMembershipPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return <GymMembershipClient lead={lead} />;
}
