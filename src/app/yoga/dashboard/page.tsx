import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { YogaDashboardClient } from "@/components/yoga/YogaDashboardClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return buildDemoMetadata({
    industry: "yoga",
    title: "Yoga Studio Management Software",
    description: "Interactive batch capacity, student attendance, renewals, and WhatsApp studio tools.",
    isDashboard: true,
    lead,
  });
}

export default async function YogaDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "yoga");
  return <YogaDashboardClient lead={lead} />;
}
