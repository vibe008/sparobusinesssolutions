import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { CoachingAdmissionClient } from "@/components/coaching/CoachingPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return buildDemoMetadata({
    industry: "coaching",
    title: "Online Admission & Scholarship Calculator",
    description: "Calculate merit scholarship eligibility and complete online registration.",
    lead,
  });
}

export default async function CoachingAdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return <CoachingAdmissionClient lead={lead} />;
}
