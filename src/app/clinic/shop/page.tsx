import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { ClinicShopClient } from "@/components/clinic/ClinicPublicPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return buildDemoMetadata({
    industry: "clinic",
    title: "Clinic Care Apothecary & Product Store",
    description: "Order doctor-recommended skin, sun, and oral care products.",
    lead,
  });
}

export default async function ClinicShopPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "clinic");
  return <ClinicShopClient lead={lead} />;
}
