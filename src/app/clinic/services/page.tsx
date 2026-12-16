import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ClinicServicesClient } from "@/components/clinic/ClinicPublicPages";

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
    title: "Clinical Treatments & Care Packages",
    description: "Explore dermatology, dental, and physiotherapy services and multi-session care packages.",
    lead,
  });
}

export default async function ClinicServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return <ClinicServicesClient lead={lead} />;
}
