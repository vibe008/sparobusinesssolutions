import type { Metadata } from "next";
import type { IndustryId } from "@/config/industries";
import type { LeadCustomization } from "@/lib/lead-types";

export function buildDemoMetadata(params: {
  industry?: IndustryId;
  title: string;
  description: string;
  isDashboard?: boolean;
  lead?: LeadCustomization | null;
}): Metadata {
  const shouldNoIndex = Boolean(params.isDashboard || params.lead);
  const fullTitle = params.lead ? `${params.lead.businessName} — ${params.title}` : params.title;

  return {
    title: fullTitle,
    description: params.description,
    robots: shouldNoIndex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: params.description,
      type: "website",
    },
  };
}

export function withLeadQuery(path: string, leadSlug?: string | null): string {
  if (!leadSlug) return path;
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}lead=${encodeURIComponent(leadSlug)}`;
}
