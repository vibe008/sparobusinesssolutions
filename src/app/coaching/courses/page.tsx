import type { Metadata } from "next";
import { resolveLeadConfig } from "@/server/lead-configs";
import { buildDemoMetadata } from "@/lib/metadata-helpers";
import { CoachingCoursesClient } from "@/components/coaching/CoachingPublicPages";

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
    title: "Courses, Syllabus & Study Materials",
    description: "Explore structured classroom courses, syllabi, and printed study banks.",
    lead,
  });
}

export default async function CoachingCoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const sp = await searchParams;
  const lead = resolveLeadConfig(sp.lead, "coaching");
  return <CoachingCoursesClient lead={lead} />;
}
