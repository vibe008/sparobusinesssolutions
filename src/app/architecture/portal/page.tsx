import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ArchPortalClient } from "@/components/architecture/ArchPortalClient";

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
    title: "Architecture Client Portal",
    description: "Interactive client portal for drawing approvals, material selections, site photos, and invoices.",
    isDashboard: true,
    lead,
  });
}

export default async function ArchitecturePortalPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return <ArchPortalClient lead={lead} />;
}
