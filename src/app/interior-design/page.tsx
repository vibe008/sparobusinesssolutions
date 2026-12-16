import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { InteriorHomeClient } from "@/components/interior/InteriorStudioPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "interior-design");
  return buildDemoMetadata({
    industry: "interior-design",
    title: "Interior Design Studio & Material Showcase",
    description:
      "Warm material luxury interior design showcase with modular kitchens, mood boards, room planner SaaS, and client portal.",
    lead,
  });
}

export default async function InteriorDesignPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "interior-design");
  return <InteriorHomeClient lead={lead} />;
}
