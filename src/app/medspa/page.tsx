import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { MedspaExperienceClient } from "@/components/sparo-verticals/DarkAndPrecisionLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "medspa");
  return buildDemoMetadata({
    industry: "medspa",
    title: "Medspa & Clinical Aesthetics Demo",
    description: "Clinical aesthetic protocols and Sparo package booking solution.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "medspa");
  return <MedspaExperienceClient lead={lead} />;
}
