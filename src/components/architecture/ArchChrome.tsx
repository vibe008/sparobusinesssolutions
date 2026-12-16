"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FolderKanban, LayoutDashboard } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import type { useIndustryDemoStore } from "@/lib/demo-store";

export function ArchPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"architecture">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const brandName = lead?.businessName || "AAKAR ATELIER";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.enquirySubmitted) completedSteps.push("enquiry");
  if (store.state.journeyFlags.proposalAndProjectCreated) completedSteps.push("proposal");
  if (store.state.journeyFlags.clientApprovedAndBilled) completedSteps.push("approve");

  return (
    <div className="min-h-screen bg-[#F5F4F0] pb-24 text-[#141413]">
      <LeadBanner lead={lead} dashboardPath="/architecture/dashboard" variant="dark" />

      {/* Swiss Hairline Architectural Header */}
      <header className="sticky top-0 z-30 border-b border-[#141413]/15 bg-[#F5F4F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <Link href={withLeadQuery("/architecture", lead?.slug)} className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-[#141413] font-mono-code text-xs font-bold">
              {lead?.monogram || "AA"}
            </span>
            <div>
              <span className="block text-sm font-bold tracking-[0.14em] uppercase">{brandName}</span>
              <span className="block font-mono-code text-[10px] tracking-widest text-[#6E6D68]">
                ARCHITECTURE • SAMPLE STUDIO DEMO
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-widest md:flex">
            <Link
              href={withLeadQuery("/architecture#works", lead?.slug)}
              className="text-[#6E6D68] hover:text-[#141413]"
            >
              Works
            </Link>
            <Link
              href={withLeadQuery("/architecture#ethos", lead?.slug)}
              className="text-[#6E6D68] hover:text-[#141413]"
            >
              Philosophy
            </Link>
            <Link
              href={withLeadQuery("/architecture#process", lead?.slug)}
              className="text-[#6E6D68] hover:text-[#141413]"
            >
              Practice
            </Link>
            <Link
              href={withLeadQuery("/architecture/portal", lead?.slug)}
              className={`inline-flex items-center gap-1 ${
                pathname?.includes("/portal") ? "underline underline-offset-4" : "text-[#6E6D68] hover:text-[#141413]"
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              Client Portal
            </Link>
            <Link
              href={withLeadQuery("/architecture/dashboard", lead?.slug)}
              className="inline-flex items-center gap-1 text-[#6E6D68] hover:text-[#141413]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Studio OS
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={withLeadQuery("/architecture/portal", lead?.slug)}
              className="border border-[#141413]/30 px-3 py-2 font-mono-code text-[11px] font-semibold uppercase tracking-wider hover:bg-[#141413] hover:text-white md:hidden"
            >
              Portal
            </Link>
            <Link
              href={withLeadQuery("/architecture#enquiry", lead?.slug)}
              className="inline-flex items-center gap-1.5 bg-[#141413] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-zinc-800"
            >
              Project Enquiry
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-4 sm:px-8">{children}</main>

      <footer className="mx-auto mt-20 max-w-[1380px] border-t border-[#141413]/15 px-4 py-8 text-xs text-[#6E6D68] sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>
            <strong className="text-[#141413]">{brandName}</strong> • {lead?.location || "Bhopal & New Delhi"} • All
            portfolios, drawings, and awards are fictional demonstration content.
          </p>
          <div className="flex flex-wrap gap-5 font-mono-code text-[11px] uppercase">
            <Link href={withLeadQuery("/architecture/portal", lead?.slug)} className="text-[#141413] underline">
              Client Portal
            </Link>
            <Link href={withLeadQuery("/architecture/dashboard", lead?.slug)} className="text-[#141413] underline">
              Practice Software
            </Link>
            <Link href="/contact?industry=architecture" className="text-[#141413]">
              Commission Digital Platform →
            </Link>
          </div>
        </div>
        <SparoStudioFooterStrip industryId="architecture" leadSlug={lead?.slug} tone="stone" />
      </footer>

      <DemoNavigationBar
        industry="architecture"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}
