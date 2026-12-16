import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { CoachingDashboardClient } from "@/components/coaching/CoachingDashboardClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return buildDemoMetadata({
    industry: "coaching",
    title: "Coaching Institute Management Dashboard",
    description: "Interactive admissions CRM, fee installments, attendance, exams, and parent WhatsApp tools.",
    isDashboard: true,
    lead,
  });
}

export default async function CoachingDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return <CoachingDashboardClient lead={lead} />;
}
