"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, MessageCircle, X } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { useWhatsAppPreview, type useIndustryDemoStore } from "@/lib/demo-store";

export function BotanicalLotusMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 6C15.2 11.4 15.2 17.6 18 23C20.8 17.6 20.8 11.4 18 6Z"
        fill="#6B8E4E"
      />
      <path
        d="M9.5 11.5C9.5 17.2 12.6 21.5 17.5 23.6C15.9 18.2 13.5 14 9.5 11.5Z"
        fill="#3F5D2B"
      />
      <path
        d="M26.5 11.5C22.5 14 20.1 18.2 18.5 23.6C23.4 21.5 26.5 17.2 26.5 11.5Z"
        fill="#3F5D2B"
      />
      <path
        d="M5.5 18.5C8.5 22.8 12.6 24.8 17.5 24.8C13.6 21.6 9.8 19.6 5.5 18.5Z"
        fill="#89A66E"
      />
      <path
        d="M30.5 18.5C26.2 19.6 22.4 21.6 18.5 24.8C23.4 24.8 27.5 22.8 30.5 18.5Z"
        fill="#89A66E"
      />
      <path d="M10 27.5H26" stroke="#1E3523" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function YogaPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"yoga">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openWhatsAppPreview } = useWhatsAppPreview();

  const brandName = lead?.businessName || "Prana Wellness Studio";
  const primary = lead?.brandColors.primary || "#1E3523";
  const accent = lead?.brandColors.accent || "#6B8E4E";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.trialOrBatchBooked) completedSteps.push("trial");
  if (store.state.journeyFlags.planActivated) completedSteps.push("enroll");
  if (store.state.journeyFlags.attendanceAndReminderDone) completedSteps.push("attend");

  const navItems = [
    { label: "Home", path: "/yoga" },
    { label: "Yoga Styles", path: "/yoga/classes" },
    { label: "Schedules", path: "/yoga/schedule" },
    { label: "Memberships", path: "/yoga/membership" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF8F2] pb-24 font-yoga-sans text-[#1E3523]">
      <LeadBanner lead={lead} dashboardPath="/yoga/dashboard" variant="warm" />

      {/* Clean Single-Row Sticky Mobile & Desktop Header */}
      <header className="sticky top-0 z-30 border-b border-[#1E3523]/10 bg-[#FAF8F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href={withLeadQuery("/yoga", lead?.slug)}
            className="flex min-w-0 items-center gap-2.5"
          >
            <BotanicalLotusMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <span className="block truncate font-yoga-serif text-lg font-semibold tracking-tight sm:text-xl">
                {brandName}
              </span>
              <span className="block truncate text-[10px] font-medium text-[#5A6E58]">
                Hatha • Yin • Prenatal Yoga
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={withLeadQuery(item.path, lead?.slug)}
                  className={`text-sm transition ${
                    active
                      ? "font-semibold text-[#1E3523] underline decoration-[#6B8E4E] decoration-2 underline-offset-8"
                      : "font-medium text-[#5A6E58] hover:text-[#1E3523]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brandName} Desk`,
                  templateName: "WhatsApp Trial Enquiry",
                  message: `Namaste ${brandName}, I'd love to book a trial session for Hatha / Yin / Prenatal Yoga.`,
                })
              }
              className="hidden items-center gap-1.5 rounded-full border border-[#1E3523]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E3523] transition hover:bg-[#F3EFE6] lg:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" style={{ color: accent }} />
              WhatsApp
            </button>

            <Link
              href={withLeadQuery("/yoga#trial-booking", lead?.slug)}
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-bold text-[#FAF8F2] shadow-xs transition hover:opacity-95 sm:px-5 sm:py-2.5"
              style={{ backgroundColor: primary }}
            >
              <span>Book Trial</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle studio navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1E3523]/20 bg-white text-[#1E3523] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer Menu (WhatsApp-first ergonomics) */}
        {mobileMenuOpen && (
          <div className="border-t border-[#1E3523]/10 bg-[#FAF8F2] px-4 pb-4 pt-3 md:hidden">
            <div className="grid gap-1.5">
              {navItems.map((item) => {
                const active = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={withLeadQuery(item.path, lead?.slug)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-[#1E3523] text-[#FAF8F2]"
                        : "bg-white text-[#1E3523] ring-1 ring-[#1E3523]/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={withLeadQuery("/yoga/dashboard", lead?.slug)}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 rounded-xl bg-[#EAE3D5] px-4 py-2.5 text-sm font-bold text-[#1E3523]"
              >
                Open Management Software →
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-6 sm:space-y-16 sm:px-6 sm:pt-8">
        {children}
      </main>

      <footer className="mx-auto mt-16 max-w-6xl border-t border-[#1E3523]/12 px-4 py-8 text-xs text-[#5A6E58] sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-[#1E3523]">
              {brandName} • {lead?.location || "Bhopal (Sample Studio Location)"}
            </p>
            <p className="mt-1 text-[11px] text-[#5A6E58]">
              Confirmed styles: Hatha Yoga, Yin Yoga & Prenatal Yoga. Sample schedules, fees &
              instructor bios shown for interactive preview.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href={withLeadQuery("/yoga/dashboard", lead?.slug)}
              className="font-bold text-[#1E3523] underline"
            >
              Open Studio Software →
            </Link>
            <Link href="/contact?industry=yoga" className="font-semibold hover:underline">
              Customize for Your Studio
            </Link>
          </div>
        </div>
        <SparoStudioFooterStrip industryId="yoga" leadSlug={lead?.slug} tone="warm" />
      </footer>

      <DemoNavigationBar
        industry="yoga"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}
