import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ArchHomeClient } from "@/components/architecture/ArchPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return buildDemoMetadata({
    industry: "architecture",
    title: "Architecture Studio Portfolio & Practice OS",
    description:
      "Swiss editorial architecture showcase with project case studies, interactive drawings, studio software, and client portal.",
    lead,
  });
}

export default async function ArchitectureHomePage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return <ArchHomeClient lead={lead} />;
}
