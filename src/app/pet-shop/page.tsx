import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { PetShopHomeClient } from "@/components/petshop/PetShopPages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "pet-shop");
  return buildDemoMetadata({
    industry: "pet-shop",
    title: "Boutique Pet Shop & E-Commerce Demo",
    description:
      "Interactive boutique pet store with food, toys, accessories, simulated checkout, order tracking, and retail SaaS.",
    lead,
  });
}

export default async function PetShopPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "pet-shop");
  return <PetShopHomeClient lead={lead} />;
}
