import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ClinicDashboardClient } from "@/components/clinic/ClinicDashboardClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return buildDemoMetadata({
    industry: "clinic",
    title: "Clinic Management Software Dashboard",
    description: "Interactive clinic schedule, digital Rx, billing, follow-ups, and multi-branch SaaS.",
    isDashboard: true,
    lead,
  });
}

export default async function ClinicDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return <ClinicDashboardClient lead={lead} />;
}
