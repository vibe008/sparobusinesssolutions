import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { createArchitectureSeed } from "@/lib/phase2-seed-data";
import { ArchProjectDetailClient } from "@/components/architecture/ArchPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  const project = createArchitectureSeed().portfolio.find((p) => p.slug === slug);
  return buildDemoMetadata({
    industry: "architecture",
    title: project ? `${project.title} — Architectural Case Study` : "Architectural Case Study",
    description:
      project?.summary ||
      "Detailed sample architectural monograph with floor plans, material swatches, and concept-to-completion comparison.",
    lead,
  });
}

export default async function ArchitectureProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lead?: string }>;
}) {
  const { slug } = await params;
  const exists = createArchitectureSeed().portfolio.some((p) => p.slug === slug);
  if (!exists) {
    notFound();
  }
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "architecture");
  return <ArchProjectDetailClient slug={slug} lead={lead} />;
}
