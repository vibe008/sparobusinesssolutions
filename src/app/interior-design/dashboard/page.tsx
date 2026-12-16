import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { InteriorDashboardClient } from "@/components/interior/InteriorStudioPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "interior-design");
  return buildDemoMetadata({
    industry: "interior-design",
    title: "Interior Design Room Planner & Vendor SaaS",
    description: "Room-wise planning, material mood boards, vendors, and installation schedules.",
    isDashboard: true,
    lead,
  });
}

export default async function InteriorDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "interior-design");
  return <InteriorDashboardClient lead={lead} />;
}
