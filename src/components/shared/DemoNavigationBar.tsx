"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckCircle2,
  Circle,
  Globe,
  LayoutDashboard,
  Layers,
  MessageSquarePlus,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  X,
  Home,
  ExternalLink,
  FolderKanban,
} from "lucide-react";
import { INDUSTRY_REGISTRY, type IndustryId } from "@/config/industries";
import { SPARO_CONTACT } from "@/config/contact";
import { SPARO_OFFICIAL_URLS } from "@/config/sparo-product";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { trackDemoEvent } from "@/lib/analytics";
import { getContextualWhatsAppUrl } from "@/lib/customization-request";
import { WhatsAppIcon } from "@/components/shared/SparoContactElements";

export function DemoNavigationBar({
  industry,
  leadSlug,
  onResetDemo,
  completedStepIds = [],
}: {
  industry: IndustryId;
  leadSlug?: string | null;
  onResetDemo?: () => void;
  completedStepIds?: string[];
}) {
  const pathname = usePathname();
  const def = INDUSTRY_REGISTRY[industry];
  const isDashboard = pathname?.includes("/dashboard");
  const isPortal = pathname?.includes("/portal");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  useEffect(() => {
    trackDemoEvent({
      event: isDashboard ? "dashboard_explored" : "industry_visited",
      industry,
      leadSlug,
      path: pathname || def.basePath,
    });
  }, [def.basePath, industry, isDashboard, leadSlug, pathname]);

  const handleReset = () => {
    if (!onResetDemo) return;
    onResetDemo();
    setResetNotice(true);
    trackDemoEvent({
      event: "feature_interacted",
      industry,
      leadSlug,
      feature: "reset_demo",
    });
    setTimeout(() => setResetNotice(false), 2400);
  };

  return (
    <>
      <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2">
        {collapsed ? (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-950/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition hover:bg-zinc-900"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Sparo Demo Controls • {def.name}
              <ChevronUp className="h-3.5 w-3.5 opacity-80" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-950/94 px-2.5 py-2 text-[11px] text-zinc-100 shadow-2xl backdrop-blur-xl sm:px-4 sm:text-xs">
            <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 p-1.5 font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white sm:px-2.5"
                title="Back to Sparo Demo Hub"
              >
                <Home className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Sparo</span>
              </Link>

              <Link
                href={withLeadQuery(def.basePath, leadSlug)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-semibold transition sm:px-3 ${
                  !isDashboard && !isPortal
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Website</span>
              </Link>

              {def.dashboardPath ? (
                <Link
                  href={withLeadQuery(def.dashboardPath, leadSlug)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-semibold transition sm:px-3 ${
                    isDashboard
                      ? "bg-emerald-400 text-zinc-950 shadow-sm"
                      : "bg-white/12 text-white hover:bg-white/20"
                  }`}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span className="sm:hidden">Software</span>
                  <span className="hidden sm:inline">Management Software</span>
                </Link>
              ) : (
                <a
                  href={SPARO_OFFICIAL_URLS.business}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/12 px-2.5 py-1.5 font-semibold text-white transition hover:bg-white/20 sm:px-3"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="sm:hidden">Sparo OS</span>
                  <span className="hidden sm:inline">Sparo Business OS</span>
                </a>
              )}

              {def.portalPath && (
                <Link
                  href={withLeadQuery(def.portalPath, leadSlug)}
                  className={`hidden shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-semibold transition sm:inline-flex sm:px-3 ${
                    isPortal
                      ? "bg-amber-300 text-zinc-950 shadow-sm"
                      : "border border-white/15 text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  <FolderKanban className="h-3.5 w-3.5" />
                  <span>Client Portal</span>
                </Link>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(true);
                  trackDemoEvent({
                    event: "feature_interacted",
                    industry,
                    leadSlug,
                    feature: "view_available_features",
                  });
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1.5 font-medium text-zinc-200 transition hover:bg-white/10 sm:px-3"
              >
                <Layers className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Features</span>
                <span className="sm:hidden">Info</span>
              </button>

              {onResetDemo && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 p-1.5 font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white sm:px-2.5"
                  title="Reset this demo session back to initial sample data"
                  aria-label="Reset Demo"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">{resetNotice ? "Reset!" : "Reset"}</span>
                </button>
              )}

              <Link
                href={`/contact?industry=${industry}${leadSlug ? `&lead=${encodeURIComponent(leadSlug)}` : ""}`}
                onClick={() =>
                  trackDemoEvent({
                    event: "contact_cta_clicked",
                    industry,
                    leadSlug,
                    feature: "demo_bar_request_custom",
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1.5 font-bold text-zinc-950 transition hover:bg-amber-300 sm:px-3"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Customize Solution</span>
              </Link>

              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="Minimize demo controls"
                className="rounded-full p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white sm:p-1.5"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Available Industry Features"
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  Sparo {def.name} Platform
                </p>
                <h2 className="mt-1 text-xl font-bold text-zinc-950">
                  What This Solution Includes & Demo Journey
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-100"
                aria-label="Close features panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Interactive Journey Checklist
              </p>
              <div className="mt-3 grid gap-2.5">
                {def.journeySteps.map((step, idx) => {
                  const done = completedStepIds.includes(step.id);
                  return (
                    <div
                      key={step.id}
                      className="flex items-start gap-3 rounded-xl border border-emerald-900/10 bg-white p-3"
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      )}
                      <div className="flex-1 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-zinc-900">
                            {idx + 1}. {step.label}
                          </span>
                          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-zinc-600">
                            {step.side === "website" ? "Public Website" : "Operations / Portal"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-zinc-600">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Public Website Experience
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-700">
                  {def.customerFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {def.sparoIntegrated ? "Sparo OS & Custom Scope" : "Management Software"}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-700">
                  {def.ownerFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
              <div className="flex flex-wrap gap-2">
                {def.subRoutes.map((route) => (
                  <Link
                    key={route.path}
                    href={withLeadQuery(route.path, leadSlug)}
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
              {def.dashboardPath ? (
                <Link
                  href={withLeadQuery(def.dashboardPath, leadSlug)}
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  Open Live Dashboard →
                </Link>
              ) : (
                <a
                  href={SPARO_OFFICIAL_URLS.business}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  Explore Sparo Business <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
              <span>
                <strong>{SPARO_CONTACT.brand}</strong> • {SPARO_CONTACT.founder}
              </span>
              <div className="flex flex-wrap items-center gap-3 font-semibold text-zinc-900">
                <a
                  href={getContextualWhatsAppUrl(industry, leadSlug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackDemoEvent({
                      event: "whatsapp_cta_clicked",
                      industry,
                      leadSlug,
                      feature: "drawer_whatsapp",
                    })
                  }
                  className="inline-flex items-center gap-1 text-[#075E54] hover:underline"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={SPARO_CONTACT.telHref}
                  onClick={() =>
                    trackDemoEvent({
                      event: "phone_cta_clicked",
                      industry,
                      leadSlug,
                      feature: "drawer_phone",
                    })
                  }
                  className="hover:underline"
                >
                  {SPARO_CONTACT.phoneDisplay}
                </a>
                <a
                  href={SPARO_CONTACT.mailtoHref}
                  onClick={() =>
                    trackDemoEvent({
                      event: "email_cta_clicked",
                      industry,
                      leadSlug,
                      feature: "drawer_email",
                    })
                  }
                  className="hover:underline"
                >
                  {SPARO_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
