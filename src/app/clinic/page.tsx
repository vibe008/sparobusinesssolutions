import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ClinicHomeClient } from "@/components/clinic/ClinicPublicPages";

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
    title: "Clinic & Healthcare Practice Demo",
    description: "Interactive boutique healthcare clinic website & SaaS practice management demo.",
    lead,
  });
}

export default async function ClinicHomePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return <ClinicHomeClient lead={lead} />;
}
