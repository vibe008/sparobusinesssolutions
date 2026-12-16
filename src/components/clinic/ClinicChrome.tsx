"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, MessageCircle, ShieldCheck } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { useWhatsAppPreview, type useIndustryDemoStore } from "@/lib/demo-store";

export function ClinicPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"clinic">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const brandName = lead?.businessName || "Aarogya Care Atelier";
  const primary = lead?.brandColors.primary || "#0B1B3B";
  const accent = lead?.brandColors.accent || "#2B59C3";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.appointmentBooked) completedSteps.push("book");
  if (store.state.journeyFlags.consultRecorded) completedSteps.push("confirm");
  if (store.state.journeyFlags.invoiceAndFollowUpCreated) completedSteps.push("invoice");

  const navItems = [
    { label: "Overview", path: "/clinic" },
    { label: "Services", path: "/clinic/services" },
    { label: "Doctors", path: "/clinic/doctors" },
    { label: "Book Slot", path: "/clinic/appointment" },
    { label: "Care Shop", path: "/clinic/shop" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-24 font-clinic-sans text-[#0B1B3B]">
      <LeadBanner lead={lead} dashboardPath="/clinic/dashboard" variant="light" />

      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAFBFD]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link href={withLeadQuery("/clinic", lead?.slug)} className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
              style={{ backgroundColor: primary }}
            >
              {lead?.monogram || "+"}
            </span>
            <div>
              <span className="block font-clinic-serif text-lg font-semibold leading-none tracking-tight">
                {brandName}
              </span>
              <span className="text-[10px] font-medium text-slate-500">
                {lead?.location || "MP Nagar & Kolar Rd, Bhopal"}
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
                    active ? "text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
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
                  recipient: `${brandName} Care Desk`,
                  templateName: "Clinic WhatsApp Desk",
                  message: `Hello ${brandName}, I would like to ask about doctor consultation timings and treatment packages.`,
                })
              }
              className="hidden items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
              WhatsApp Desk
            </button>
            <Link
              href={withLeadQuery("/clinic/appointment", lead?.slug)}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Appointment
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-12 px-4 pt-8 sm:px-6">{children}</main>

      <footer className="mx-auto mt-16 max-w-7xl border-t border-slate-200 px-4 py-8 text-xs text-slate-500 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            <span>
              <strong className="text-slate-800">{brandName}</strong> • Fictional demo data only — not a live clinical EHR.
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href={withLeadQuery("/clinic/dashboard", lead?.slug)} className="font-bold text-slate-900 underline">
              Explore Clinic Software →
            </Link>
            <Link href="/contact?industry=clinic" className="font-semibold text-slate-700 hover:underline">
              Request Clinic Platform
            </Link>
          </div>
        </div>
        <SparoStudioFooterStrip industryId="clinic" leadSlug={lead?.slug} tone="light" />
      </footer>

      <DemoNavigationBar
        industry="clinic"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}
