import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { CoachingEnquiryClient } from "@/components/coaching/CoachingPublicPages";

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
    title: "Demo Class & Counselling Enquiry",
    description: "Book a free classroom demo lecture or parent counselling slot.",
    lead,
  });
}

export default async function CoachingEnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return <CoachingEnquiryClient lead={lead} />;
}
