"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { useWhatsAppPreview, type useIndustryDemoStore } from "@/lib/demo-store";

export function GymPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"gym">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const brandName = lead?.businessName || "FORGE.";
  const accent = lead?.brandColors.accent || "#C8FF3D";
  const accentText = lead?.brandColors.accentText || "#0C0D0F";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.trialBooked) completedSteps.push("trial");
  if (store.state.journeyFlags.memberConverted) completedSteps.push("convert");
  if (store.state.journeyFlags.reminderSent) completedSteps.push("remind");

  const navItems = [
    { label: "Club", path: "/gym" },
    { label: "Memberships", path: "/gym/membership" },
    { label: "Classes", path: "/gym/classes" },
    { label: "Trial & Store", path: "/gym/booking" },
  ];

  return (
    <div className="min-h-screen bg-[#F2F1ED] pb-24 font-gym-sans text-[#0C0D0F]">
      <LeadBanner lead={lead} dashboardPath="/gym/dashboard" variant="dark" />

      <div className="mx-auto max-w-[1380px] px-3 pt-3 sm:px-5">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0C0D0F] px-5 py-3.5 text-white">
          <Link
            href={withLeadQuery("/gym", lead?.slug)}
            className="font-gym-display text-xl font-extrabold tracking-tight"
          >
            {brandName.replace(/\.$/, "")}
            <span style={{ color: accent }}>.</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={withLeadQuery(item.path, lead?.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? "bg-white text-[#0C0D0F]" : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`}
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
                  recipient: `${brandName} Front Desk (${lead?.contactDisplay || "Bhopal"})`,
                  templateName: "WhatsApp Quick Enquiry",
                  message: `Hi ${brandName}, I saw your club website and would like details on memberships & 14-day free trial slots.`,
                })
              }
              className="hidden items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </button>
            <Link
              href={withLeadQuery("/gym/booking", lead?.slug)}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition hover:opacity-90"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Try 14 Days Free
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="mt-3 space-y-6">{children}</main>

        <footer className="mt-10 border-t border-zinc-300/80 py-6 text-xs text-zinc-600">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>
              <strong className="text-zinc-900">{brandName}</strong> • {lead?.location || "Arera Colony, Bhopal"} •{" "}
              {lead?.contactDisplay || "+91 755-400-DEMO"}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href={withLeadQuery("/gym/dashboard", lead?.slug)} className="font-bold text-zinc-900 underline">
                Owner Management Software →
              </Link>
              <Link href="/contact?industry=gym" className="font-semibold text-zinc-800 hover:underline">
                Get a Website Like This
              </Link>
            </div>
          </div>
          <SparoStudioFooterStrip industryId="gym" leadSlug={lead?.slug} tone="light" />
        </footer>
      </div>

      <DemoNavigationBar
        industry="gym"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}
