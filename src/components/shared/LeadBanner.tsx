"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Sparkles, ArrowRight } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";

export function LeadBanner({
  lead,
  dashboardPath,
  variant = "dark",
}: {
  lead: LeadCustomization | null;
  dashboardPath?: string;
  variant?: "dark" | "light" | "warm";
}) {
  if (!lead) return null;

  const theme =
    variant === "dark"
      ? "bg-[#15171C] text-zinc-100 border-b border-white/10"
      : variant === "warm"
      ? "bg-[#1E3523] text-[#FAF8F2] border-b border-black/10"
      : "bg-[#0B1B3B] text-white border-b border-blue-900/20";

  return (
    <div className={`w-full px-4 py-2 text-xs sm:px-6 ${theme}`}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: lead.brandColors.accent,
              color: lead.brandColors.accentText,
            }}
          >
            <Sparkles className="h-3 w-3" />
            Unofficial Preview Concept
          </span>
          <span className="font-semibold">{lead.businessName}</span>
          <span className="inline-flex items-center gap-1 opacity-80">
            <MapPin className="h-3 w-3" />
            {lead.location}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden opacity-75 lg:inline">{lead.specialtyFocus}</span>
          {dashboardPath ? (
            <Link
              href={withLeadQuery(dashboardPath, lead.slug)}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 font-semibold transition hover:bg-white/25"
            >
              Open Software <ArrowRight className="h-3 w-3" />
            </Link>
          ) : (
            <Link
              href={`/contact?industry=${lead.industry}&lead=${encodeURIComponent(lead.slug)}`}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 font-semibold transition hover:bg-white/25"
            >
              Request Custom Version <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
