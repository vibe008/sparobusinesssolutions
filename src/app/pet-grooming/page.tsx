import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { PetGroomingExperienceClient } from "@/components/sparo-verticals/WellnessAndCareLayouts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "pet-grooming");
  return buildDemoMetadata({
    industry: "pet-grooming",
    title: "Pet Grooming Spa Demo",
    description: "Breed-size pet grooming packages connected to Sparo Business.",
    lead,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "pet-grooming");
  return <PetGroomingExperienceClient lead={lead} />;
}
