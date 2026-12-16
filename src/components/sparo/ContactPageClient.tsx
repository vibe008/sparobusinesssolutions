"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  LayoutDashboard,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";
import { SPARO_CONTACT } from "@/config/contact";
import { INDUSTRY_REGISTRY, type IndustryId } from "@/config/industries";
import {
  buildDirectEmailUrl,
  buildWhatsAppClickUrl,
  getContextualWhatsAppUrl,
} from "@/lib/customization-request";
import { trackDemoEvent } from "@/lib/analytics";
import { ConsultationWidget } from "@/components/shared/ConsultationWidget";
import { WhatsAppIcon } from "@/components/shared/SparoContactElements";

const ENQUIRY_PATHWAYS = [
  {
    id: "website-dev",
    title: "Website Development Enquiries",
    solutionValue: "Website only",
    badge: "Public Website",
    icon: Globe,
    description:
      "Bespoke editorial websites, mobile booking flows, service galleries, and fast WhatsApp lead capture.",
    waMessage:
      "Hello Sparo Team, I want to enquire about building a premium business website tailored for my brand.",
  },
  {
    id: "software-mgmt",
    title: "Business Management Software Enquiries",
    solutionValue: "Management software only",
    badge: "Operations SaaS",
    icon: LayoutDashboard,
    description:
      "Appointment scheduling, customer records, invoicing, attendance, staff payroll, and inventory dashboards.",
    waMessage:
      "Hello Sparo Team, I want to enquire about business management software for our daily operations.",
  },
  {
    id: "custom-dev",
    title: "Custom Software Development Enquiries",
    solutionValue: "Fully customized solution",
    badge: "Custom Engineering",
    icon: Wrench,
    description:
      "White-label client portals, multi-branch workflows, custom e-commerce, and third-party API integrations.",
    waMessage:
      "Hello Sparo Team, I want to discuss a custom-engineered software solution and client portal for my business.",
  },
  {
    id: "existing-sparo",
    title: "Existing Sparo Product Enquiries",
    solutionValue: "Existing Sparo product",
    badge: "Live Platform",
    icon: Layers,
    description:
      "Get listed on Sparo Marketplace (sparoconnects.com) or onboard onto Sparo Business OS for beauty & wellness.",
    waMessage:
      "Hello Sparo Team, I want to enquire about onboarding onto the existing Sparo Marketplace and Sparo Business OS.",
  },
] as const;

export function ContactPageClient({
  defaultIndustry,
  leadSlug,
  leadBusinessName,
}: {
  defaultIndustry: IndustryId;
  leadSlug?: string | null;
  leadBusinessName?: string;
}) {
  const [selectedSolution, setSelectedSolution] = useState("Website and software");
  const industryDef = INDUSTRY_REGISTRY[defaultIndustry];

  const handleSelectPathway = (solutionValue: string) => {
    setSelectedSolution(solutionValue);
    trackDemoEvent({
      event: "customization_form_started",
      industry: defaultIndustry,
      solutionType: solutionValue,
      leadSlug,
      feature: "contact_pathway_selected",
    });
    const el = document.getElementById("customization-form");
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] pb-20 text-[#0B0D11]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900">
            <ArrowLeft className="h-4 w-4" />
            Back to Sparo Demos
          </Link>
          <div className="flex items-center gap-4 text-xs">
            <a
              href={SPARO_CONTACT.telHref}
              onClick={() =>
                trackDemoEvent({
                  event: "phone_cta_clicked",
                  industry: defaultIndustry,
                  leadSlug,
                  feature: "contact_header_call",
                })
              }
              className="hidden items-center gap-1.5 font-semibold text-zinc-800 hover:underline sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              {SPARO_CONTACT.phoneDisplay}
            </a>
            <a
              href={getContextualWhatsAppUrl(defaultIndustry, leadSlug)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackDemoEvent({
                  event: "whatsapp_cta_clicked",
                  industry: defaultIndustry,
                  leadSlug,
                  feature: "contact_header_whatsapp",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#075E54] px-3.5 py-1.5 font-bold text-white hover:bg-[#064e46]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp Directly
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7D4CC] bg-white px-3 py-1 text-xs font-semibold text-zinc-700">
              {SPARO_CONTACT.brand} Digital Solutions • Founded by {SPARO_CONTACT.founder}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Let’s scope your{" "}
              <span className="font-sparo-serif font-normal italic text-amber-700">
                website, Sparo OS, or custom platform
              </span>
              .
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Review the {industryDef?.name || "business"} demo, choose your required solution, and
              send your structured brief directly on WhatsApp — or call/email us directly below.
            </p>
          </div>

          {/* Direct Official Contact Cards */}
          <div className="grid gap-3 sm:grid-cols-3">
            <a
              href={getContextualWhatsAppUrl(defaultIndustry, leadSlug)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackDemoEvent({
                  event: "whatsapp_cta_clicked",
                  industry: defaultIndustry,
                  solutionType: selectedSolution,
                  leadSlug,
                  feature: "contact_direct_whatsapp",
                })
              }
              className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:border-emerald-400"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#075E54]" />
              <p className="mt-2 text-xs font-bold text-zinc-950">WhatsApp Enquiry</p>
              <p className="mt-0.5 font-mono-code text-[11px] font-semibold text-[#075E54]">
                {SPARO_CONTACT.whatsappDisplay}
              </p>
            </a>

            <a
              href={SPARO_CONTACT.telHref}
              onClick={() =>
                trackDemoEvent({
                  event: "phone_cta_clicked",
                  industry: defaultIndustry,
                  solutionType: selectedSolution,
                  leadSlug,
                  feature: "contact_direct_phone",
                })
              }
              className="rounded-2xl border border-[#E4E2DC] bg-white p-4 transition hover:border-zinc-400"
            >
              <Phone className="h-5 w-5 text-zinc-800" />
              <p className="mt-2 text-xs font-bold text-zinc-950">Direct Phone</p>
              <p className="mt-0.5 font-mono-code text-[11px] font-semibold text-zinc-700">
                {SPARO_CONTACT.phoneDisplay}
              </p>
            </a>

            <a
              href={buildDirectEmailUrl(`Business Enquiry — ${industryDef?.name || "Sparo"}`)}
              onClick={() =>
                trackDemoEvent({
                  event: "email_cta_clicked",
                  industry: defaultIndustry,
                  solutionType: selectedSolution,
                  leadSlug,
                  feature: "contact_direct_email",
                })
              }
              className="rounded-2xl border border-[#E4E2DC] bg-white p-4 transition hover:border-zinc-400"
            >
              <Mail className="h-5 w-5 text-zinc-800" />
              <p className="mt-2 text-xs font-bold text-zinc-950">Official Email</p>
              <p className="mt-0.5 truncate text-[11px] font-semibold text-zinc-700">
                {SPARO_CONTACT.email}
              </p>
            </a>
          </div>

          {/* Four Dedicated Enquiry Pathways */}
          <div className="space-y-2.5">
            <h2 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Select an Enquiry Scope
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {ENQUIRY_PATHWAYS.map((path) => {
                const Icon = path.icon;
                const active = selectedSolution === path.solutionValue;
                return (
                  <div
                    key={path.id}
                    className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                      active
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-[#E4E2DC] bg-white text-zinc-900"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Icon className={`h-4 w-4 ${active ? "text-amber-400" : "text-zinc-700"}`} />
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold uppercase ${
                            active ? "bg-white/15 text-amber-300" : "bg-zinc-100 text-zinc-600"
                          }`}
                        >
                          {path.badge}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-sm font-bold">{path.title}</h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          active ? "text-zinc-300" : "text-zinc-600"
                        }`}
                      >
                        {path.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectPathway(path.solutionValue)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                          active
                            ? "bg-amber-400 text-zinc-950"
                            : "bg-zinc-950 text-white hover:bg-zinc-800"
                        }`}
                      >
                        {active ? "Selected in Form ↓" : "Select & Fill Brief"}
                      </button>
                      <a
                        href={buildWhatsAppClickUrl(path.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackDemoEvent({
                            event: "whatsapp_cta_clicked",
                            industry: defaultIndustry,
                            solutionType: path.solutionValue,
                            leadSlug,
                            feature: `pathway_${path.id}`,
                          })
                        }
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold underline ${
                          active ? "text-emerald-300" : "text-[#075E54]"
                        }`}
                      >
                        <WhatsAppIcon className="h-3 w-3" />
                        Quick WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Founder & Official Ecosystem References */}
          <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5 text-xs text-zinc-600">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-bold text-zinc-950">
                <UserCheck className="h-4 w-4 text-amber-700" />
                {SPARO_CONTACT.brand} — Founded by {SPARO_CONTACT.founder}
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Direct Consultation Desk
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 border-t border-zinc-100 pt-3 font-medium">
              <a
                href={SPARO_CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-900 underline"
              >
                Marketplace: sparoconnects.com <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SPARO_CONTACT.businessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-900 underline"
              >
                Business OS: business.sparoconnects.com <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <ConsultationWidget
          defaultIndustry={defaultIndustry}
          selectedSolution={selectedSolution}
          onSolutionChange={setSelectedSolution}
          leadSlug={leadSlug}
          leadBusinessName={leadBusinessName}
        />
      </main>

      <footer className="border-t border-[#E4E2DC] bg-white py-8 text-xs text-zinc-600">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>
            <strong className="text-zinc-950">{SPARO_CONTACT.brand}</strong> • Founder:{" "}
            <strong className="text-zinc-950">{SPARO_CONTACT.founder}</strong> •{" "}
            <a
              href={SPARO_CONTACT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              sparoconnects.com
            </a>{" "}
            •{" "}
            <a
              href={SPARO_CONTACT.businessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              business.sparoconnects.com
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-4 font-semibold text-zinc-900">
            <a
              href={SPARO_CONTACT.telHref}
              onClick={() =>
                trackDemoEvent({
                  event: "phone_cta_clicked",
                  industry: defaultIndustry,
                  leadSlug,
                  feature: "contact_footer_call",
                })
              }
              className="hover:underline"
            >
              Phone: {SPARO_CONTACT.phoneDisplay}
            </a>
            <a
              href={SPARO_CONTACT.mailtoHref}
              onClick={() =>
                trackDemoEvent({
                  event: "email_cta_clicked",
                  industry: defaultIndustry,
                  leadSlug,
                  feature: "contact_footer_email",
                })
              }
              className="hover:underline"
            >
              {SPARO_CONTACT.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
