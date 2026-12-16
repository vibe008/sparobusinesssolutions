import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ArchDashboardClient } from "@/components/architecture/ArchDashboardClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return buildDemoMetadata({
    industry: "architecture",
    title: "Architecture Studio Management Software",
    description: "Leads, proposals, drawing approvals, milestone billing, and site logs.",
    isDashboard: true,
    lead,
  });
}

export default async function ArchitectureDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return <ArchDashboardClient lead={lead} />;
}
