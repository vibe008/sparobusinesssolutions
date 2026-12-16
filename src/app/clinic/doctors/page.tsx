import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ClinicDoctorsClient } from "@/components/clinic/ClinicPublicPages";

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
    title: "Specialist Doctors & Availability",
    description: "View specialist doctor credentials, branch timings, and consultation availability.",
    lead,
  });
}

export default async function ClinicDoctorsPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return <ClinicDoctorsClient lead={lead} />;
}
