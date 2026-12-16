"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink, Layers, Sparkles, Wrench } from "lucide-react";
import { SPARO_CONTACT } from "@/config/contact";
import { SPARO_OFFICIAL_URLS, SPARO_PLATFORM_CAPABILITIES } from "@/config/sparo-product";
import type { IndustryId } from "@/config/industries";
import { trackDemoEvent } from "@/lib/analytics";
import { getContextualWhatsAppUrl } from "@/lib/customization-request";
import {
  SparoStudioFooterStrip,
  WhatsAppIcon,
} from "@/components/shared/SparoContactElements";

export function SparoEcosystemBand({
  industryId,
  industryName,
  leadSlug,
}: {
  industryId: IndustryId;
  industryName: string;
  leadSlug?: string | null;
}) {
  const contactHref = `/contact?industry=${industryId}${leadSlug ? `&lead=${encodeURIComponent(leadSlug)}` : ""}`;

  return (
    <section
      id="sparo-options"
      className="rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-xs sm:p-10"
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-widest text-zinc-700">
          <Layers className="h-3.5 w-3.5" />
          Three Ways to Launch Your {industryName} Stack
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Start with a custom website, connect Sparo Marketplace & POS, or commission tailored
          software.
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          Instead of duplicating an existing SaaS inside a static template, Sparo connects you
          directly to our live Beauty & Wellness ecosystem alongside optional custom builds.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {/* Option A: Custom Business Website */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FAF9F6] p-6">
          <div>
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Option A • Public Presence
            </span>
            <h3 className="mt-2 text-lg font-bold text-zinc-950">Premium Business Website</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              An editorial website tailored specifically for your {industryName.toLowerCase()} —
              featuring your brand palette, treatment menus, stylist/practitioner gallery, and
              direct enquiries.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-zinc-700">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>Independent visual identity & domain</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>Mobile-first WhatsApp conversion flow</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>Interactive service estimators & booking links</span>
              </li>
            </ul>
          </div>
          <Link
            href={contactHref}
            onClick={() =>
              trackDemoEvent({
                event: "contact_cta_clicked",
                industry: industryId,
                leadSlug,
                feature: "option_a_website",
              })
            }
            className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full border border-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
          >
            Request Website Like This <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Option B: Existing Official Sparo Marketplace & Business Platform */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-950 bg-zinc-950 p-6 text-white">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3 w-3" />
              Option B • Existing Live Platform
            </span>
            <h3 className="mt-2.5 text-lg font-bold">
              Sparo Marketplace & Business Management OS
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Ready-to-use live platform for {industryName.toLowerCase()} operations — hosted
              officially at <code className="text-emerald-300">sparoconnects.com</code> and{" "}
              <code className="text-emerald-300">business.sparoconnects.com</code>.
            </p>
            <ul className="mt-4 space-y-1.5 text-[11px] text-zinc-200">
              {SPARO_PLATFORM_CAPABILITIES.map((cap) => (
                <li key={cap.title} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{cap.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-2">
            <a
              href={SPARO_OFFICIAL_URLS.business}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackDemoEvent({
                  event: "contact_cta_clicked",
                  industry: industryId,
                  leadSlug,
                  feature: "explore_sparo_business",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-emerald-300"
            >
              Explore Sparo Business <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={SPARO_OFFICIAL_URLS.marketplace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-full border border-white/25 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white/10"
              >
                Marketplace <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SPARO_OFFICIAL_URLS.marketplaceListing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-full border border-white/25 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white/10"
              >
                List Business <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Option C: Customized Solution */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FAF9F6] p-6">
          <div>
            <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-widest text-amber-800">
              <Wrench className="h-3 w-3" />
              Option C • Tailored Engineering
            </span>
            <h3 className="mt-2 text-lg font-bold text-zinc-950">Customized Business Solution</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              Need independent workflows beyond the standard Sparo OS? We scope, design, and build
              bespoke modules separately based on your exact requirements.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-zinc-700">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>White-label portal & custom workflows</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>Custom e-commerce & third-party API sync</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>Dedicated automation & reporting</span>
              </li>
            </ul>
            <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-[11px] text-amber-950">
              Note: Custom capabilities are scoped and developed separately from the standard Sparo
              platform.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <a
              href={getContextualWhatsAppUrl(industryId, leadSlug)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackDemoEvent({
                  event: "whatsapp_cta_clicked",
                  industry: industryId,
                  solutionType: "Fully customized solution",
                  leadSlug,
                  feature: "ecosystem_custom_whatsapp",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#075E54] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#064e46]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp {SPARO_CONTACT.founder}
            </a>
            <Link
              href={contactHref}
              onClick={() =>
                trackDemoEvent({
                  event: "contact_cta_clicked",
                  industry: industryId,
                  leadSlug,
                  feature: "option_c_custom_enquiry",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-amber-300"
            >
              Discuss Your Requirements <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <SparoStudioFooterStrip industryId={industryId} leadSlug={leadSlug} tone="light" />
    </section>
  );
}
