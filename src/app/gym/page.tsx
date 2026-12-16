import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { GymHomeClient } from "@/components/gym/GymPublicPages";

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
    title: "Gym & Performance Club Demo",
    description: "Interactive gym website & membership SaaS demo built by Sparo.",
    lead,
  });
}

export default async function GymHomePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return <GymHomeClient lead={lead} />;
}
