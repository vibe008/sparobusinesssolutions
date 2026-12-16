import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { LashesExperienceClient } from "@/components/sparo-verticals/EditorialBeautyLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "lashes");
  return buildDemoMetadata({
    industry: "lashes",
    title: "Eyebrows & Lashes Studio Demo",
    description: "Minimalist lash mapping and brow artistry showcase connected to Sparo.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "lashes");
  return <LashesExperienceClient lead={lead} />;
}
