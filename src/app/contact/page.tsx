import type { Metadata } from "next";
import { isValidIndustry, type IndustryId } from "@/config/industries";
import { resolveLeadConfig } from "@/server/lead-configs";
import { ContactPageClient } from "@/components/sparo/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Sparo — Websites, Software & Custom Solutions",
  description:
    "Connect directly with Sparo (founded by Vivek Bunker) via WhatsApp, phone, or email to scope custom business websites, management software, or Sparo OS.",
  robots: { index: true, follow: true },
};

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ industry?: string; lead?: string }>;
}) {
  const sp = await searchParams;
  const industryParam =
    sp.industry && isValidIndustry(sp.industry) ? (sp.industry as IndustryId) : "architecture";
  const lead = resolveLeadConfig(sp.lead);

  return (
    <ContactPageClient
      defaultIndustry={lead?.industry || industryParam}
      leadSlug={lead?.slug}
      leadBusinessName={lead?.businessName}
    />
  );
}
