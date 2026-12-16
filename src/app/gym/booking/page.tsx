import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { GymBookingClient } from "@/components/gym/GymPublicPages";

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
    title: "Free Trial, Personal Training & Club Store",
    description: "Book a 14-day gym trial, personal training assessment, or order supplements.",
    lead,
  });
}

export default async function GymBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "gym");
  return <GymBookingClient lead={lead} />;
}
