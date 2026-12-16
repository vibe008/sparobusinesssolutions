import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { SalonExperienceClient } from "@/components/sparo-verticals/EditorialBeautyLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "salon");
  return buildDemoMetadata({
    industry: "salon",
    title: "Hair Salon & Styling Website Demo",
    description: "Editorial hair salon website paired with Sparo Marketplace and Business OS.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "salon");
  return <SalonExperienceClient lead={lead} />;
}
