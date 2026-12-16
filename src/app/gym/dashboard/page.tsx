import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { GymDashboardClient } from "@/components/gym/GymDashboardClient";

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
    title: "Gym Management Dashboard",
    description: "Interactive gym operations, billing, and WhatsApp automation dashboard.",
    isDashboard: true,
    lead,
  });
}

export default async function GymDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return <GymDashboardClient lead={lead} />;
}
