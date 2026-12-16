import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { PetShopDashboardClient } from "@/components/petshop/PetShopPages";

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
    title: "Pet Shop Inventory & Retail Dashboard",
    description: "Inventory, purchase orders, pet profiles, fulfillment, and repeat reminders.",
    isDashboard: true,
    lead,
  });
}

export default async function PetShopDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "pet-shop");
  return <PetShopDashboardClient lead={lead} />;
}
