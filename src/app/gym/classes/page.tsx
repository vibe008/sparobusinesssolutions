import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { GymClassesClient } from "@/components/gym/GymPublicPages";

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
    title: "Group Classes & Workout Schedule",
    description: "Book group conditioning, barbell, and mobility sessions online.",
    lead,
  });
}

export default async function GymClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return <GymClassesClient lead={lead} />;
}
