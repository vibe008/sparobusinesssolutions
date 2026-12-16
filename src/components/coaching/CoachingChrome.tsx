"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, MessageCircle } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { useWhatsAppPreview, type useIndustryDemoStore } from "@/lib/demo-store";

export function CoachingPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"coaching">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const brandName = lead?.businessName || "Vidya Shikhar Academy";
  const primary = lead?.brandColors.primary || "#133427";
  const accent = lead?.brandColors.accent || "#B5E443";
  const accentText = lead?.brandColors.accentText || "#133427";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.enquirySubmitted) completedSteps.push("enquiry");
  if (store.state.journeyFlags.studentEnrolled) completedSteps.push("enroll");
  if (store.state.journeyFlags.feeAndReportTracked) completedSteps.push("track");

  const navItems = [
    { label: "Academy", path: "/coaching" },
    { label: "Courses & Notes", path: "/coaching/courses" },
    { label: "Admission & Fees", path: "/coaching/admission" },
    { label: "Demo Class", path: "/coaching/enquiry" },
  ];

  return (
    <div className="min-h-screen bg-white pb-24 font-coaching-sans text-[#133427]">
      <LeadBanner lead={lead} dashboardPath="/coaching/dashboard" variant="dark" />

      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E3DC] bg-[#F6F4EF] px-5 py-3.5">
          <Link href={withLeadQuery("/coaching", lead?.slug)} className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full font-bold"
              style={{ backgroundColor: accent, color: accentText }}
            >
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#133427]">
                {brandName}
              </span>
              <span className="block text-[11px] text-[#5D6F66]">
                {lead?.location || "MP Nagar Zone-II, Bhopal"}
              </span>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={withLeadQuery(item.path, lead?.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? "text-white" : "text-[#5D6F66] hover:bg-white hover:text-[#133427]"
                  }`}
                  style={active ? { backgroundColor: primary } : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brandName} Admissions`,
                  templateName: "Counselling WhatsApp Enquiry",
                  message: `Hello ${brandName}, please share upcoming batch timings, fee structure, and scholarship test dates.`,
                })
              }
              className="hidden items-center gap-1.5 rounded-full border border-[#133427]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#133427] hover:bg-zinc-50 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
              WhatsApp Desk
            </button>
            <Link
              href={withLeadQuery("/coaching/enquiry", lead?.slug)}
              className="rounded-full px-4 py-2 text-xs font-bold transition hover:opacity-90"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Free Demo Class
            </Link>
          </div>
        </header>

        <main className="mt-4 space-y-10">{children}</main>

        <footer className="mt-14 border-t border-[#E6E3DC] py-8 text-xs text-[#5D6F66]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>
              <strong className="text-[#133427]">{brandName}</strong> • {lead?.location || "Bhopal"} • Demo Education Portal
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={withLeadQuery("/coaching/dashboard", lead?.slug)} className="font-bold text-[#133427] underline">
                Institute Admin Software →
              </Link>
              <Link href="/contact?industry=coaching" className="font-semibold hover:underline">
                Get This Portal for Your Institute
              </Link>
            </div>
          </div>
          <SparoStudioFooterStrip industryId="coaching" leadSlug={lead?.slug} tone="warm" />
        </footer>
      </div>

      <DemoNavigationBar
        industry="coaching"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}
