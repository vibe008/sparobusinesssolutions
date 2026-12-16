"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Search, RotateCcw, Sparkles, ShieldAlert } from "lucide-react";
import type { IndustryId } from "@/config/industries";
import type { LeadCustomization } from "@/lib/lead-types";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";

export interface DashboardTab {
  id: string;
  label: string;
  badge?: string | number;
  icon: React.ReactNode;
}

export function DashboardShell({
  industry,
  brandName,
  subtitle,
  lead,
  tabs,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search records...",
  accentColor,
  onResetDemo,
  topRightExtra,
  noticeBanner,
  children,
}: {
  industry: IndustryId;
  brandName: string;
  subtitle: string;
  lead?: LeadCustomization | null;
  tabs: DashboardTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  searchPlaceholder?: string;
  accentColor: string;
  onResetDemo: () => void;
  topRightExtra?: React.ReactNode;
  noticeBanner?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F6F8] pb-24 text-zinc-900">
      {/* Top Operator Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm"
              style={{ backgroundColor: accentColor }}
            >
              {lead?.monogram || brandName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-zinc-950 sm:text-base">{brandName}</h1>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                  Sparo OS Demo
                </span>
              </div>
              <p className="text-xs text-zinc-500">{subtitle}</p>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-xl">
            <div className="relative flex-1 max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-1.5 pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
              />
            </div>

            {topRightExtra}

            <Link
              href={withLeadQuery(`/${industry}`, lead?.slug)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Website</span>
            </Link>

            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
              title="Reset Demo Data"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet horizontal tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-zinc-100 px-4 py-2 lg:hidden no-scrollbar">
          {tabs.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? "bg-white/20 text-white" : "bg-white text-zinc-700"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-[240px_1fr]">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block">
          <nav className="sticky top-20 space-y-1 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs">
            <p className="px-3 pb-1.5 pt-1 font-mono-code text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Operations Modules
            </p>
            {tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                  {tab.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-[11px] leading-relaxed text-zinc-600">
              <div className="flex items-center gap-1.5 font-semibold text-zinc-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Isolated Session
              </div>
              <p className="mt-1">
                Changes made on the public website sync immediately here inside your browser only.
              </p>
            </div>
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 space-y-5">
          {noticeBanner && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{noticeBanner}</span>
            </div>
          )}
          {children}
          <SparoStudioFooterStrip industryId={industry} leadSlug={lead?.slug} tone="light" />
        </main>
      </div>
    </div>
  );
}
