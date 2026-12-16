"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Layers, Ruler } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  nextDemoId,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview,
} from "@/lib/demo-store";
import { trackDemoEvent } from "@/lib/analytics";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { ArchPublicShell } from "@/components/architecture/ArchChrome";
import type { ArchTypology } from "@/lib/phase2-seed-data";

const TEAM_STUDIO = [
  { name: "Ar. Siddharth Rao (Sample)", role: "Principal Architect • Urban Form & Timber", exp: "14 yrs" },
  { name: "Ar. Nandini Verma (Sample)", role: "Partner • Sustainable Material Systems", exp: "11 yrs" },
  { name: "Kabir Sen (Sample)", role: "Head of Structural Coordination & BIM", exp: "9 yrs" },
];

const SAMPLE_PUBLICATIONS = [
  { year: "2026", title: "Sample Feature: Passive Courtyard Cooling in Central India", pub: "Architectural Journal Mockup" },
  { year: "2025", title: "Sample Shortlist: Emerging Concrete Craft Residence", pub: "Regional Design Index Demo" },
];

// ======================== /architecture STUDIO HOME ========================
export function ArchHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("architecture", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [typologyFilter, setTypologyFilter] = useState<"All" | ArchTypology>("All");

  const [enquiry, setEnquiry] = useState({
    clientName: "",
    phone: "",
    email: "",
    typology: "Residential" as ArchTypology,
    location: "",
    areaSqFt: "",
    budgetInr: "₹2.5 Cr – ₹5 Cr",
    notes: "",
  });
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const typologies: Array<"All" | ArchTypology> = [
    "All",
    "Residential",
    "Commercial",
    "Hospitality",
    "Landscape",
    "Interior Architecture",
  ];

  const visibleProjects =
    typologyFilter === "All"
      ? store.state.portfolio
      : store.state.portfolio.filter((p) => p.typology === typologyFilter);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.clientName.trim() || !enquiry.phone.trim()) return;
    const leadId = nextDemoId("arch-lead");
    const waMsg = `Namaste ${enquiry.clientName.trim()}, your architectural briefing (${leadId}) for ${enquiry.typology} in ${enquiry.location || "Bhopal"} has been received by ${lead?.businessName || "Aakar Atelier"}.`;

    store.setState((prev) => ({
      ...prev,
      leads: [
        {
          id: leadId,
          clientName: enquiry.clientName.trim(),
          phone: enquiry.phone.trim(),
          email: enquiry.email.trim() || "client@example.com",
          typology: enquiry.typology,
          location: enquiry.location.trim() || "Bhopal",
          areaSqFt: enquiry.areaSqFt.trim() || "3,800 sq.ft",
          budgetInr: enquiry.budgetInr,
          stage: "New Enquiry",
          notes: enquiry.notes.trim() || "Submitted from Architecture Studio homepage.",
          date: todayIso(),
        },
        ...prev.leads,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa-arc"),
          recipient: `${enquiry.clientName.trim()} (${enquiry.phone.trim()})`,
          templateName: "Architectural Consultation Received",
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, enquirySubmitted: true },
    }));

    trackDemoEvent({
      event: "appointment_completed",
      industry: "architecture",
      leadSlug: lead?.slug,
      feature: "arch_project_enquiry",
    });

    setSubmittedLeadId(leadId);
    setEnquiry({
      clientName: "",
      phone: "",
      email: "",
      typology: "Residential",
      location: "",
      areaSqFt: "",
      budgetInr: "₹2.5 Cr – ₹5 Cr",
      notes: "",
    });
  };

  return (
    <ArchPublicShell lead={lead} store={store}>
      {/* SWISS ASYMMETRIC HERO */}
      <section className="border-b border-[#141413]/15 py-10 sm:py-16">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#6E6D68]">
              {lead?.location || "23.2599° N, 77.4126° E • BHOPAL"} — DEMONSTRATION PORTFOLIO
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Architecture shaped by climate, honest stone, and proportion.
            </h1>
          </div>
          <div className="space-y-4 border-l border-[#141413]/15 pl-5">
            <p className="text-sm leading-relaxed text-[#4A4945]">
              {lead?.welcomeMessage ||
                "A quiet practice working across residences, cultural pavilions, and calm workplaces. Explore individual architectural monographs below, or inspect how client approvals and site execution flow live inside our Studio OS & Client Portal."}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#works"
                className="inline-flex items-center gap-1.5 bg-[#141413] px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-white"
              >
                Selected Works
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href={withLeadQuery("/architecture/portal", lead?.slug)}
                className="border border-[#141413]/30 px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider hover:bg-white"
              >
                Open Client Portal
              </Link>
              <Link
                href={withLeadQuery("/architecture/dashboard", lead?.slug)}
                className="border border-[#141413]/30 px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider hover:bg-white"
              >
                Studio SaaS
              </Link>
            </div>
          </div>
        </div>

        <div className="relative mt-10 aspect-[16/8.2] w-full overflow-hidden border border-[#141413]/15 bg-zinc-900">
          <Image
            src="/images/architecture/pavilion-hero.jpg"
            alt="Modern concrete and timber architectural pavilion"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-[#F5F4F0]/95 px-4 py-2 font-mono-code text-[10px] uppercase tracking-widest text-[#141413]">
            01 / Narmada Courtyard Residence — Sample Architectural Concept
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS PORTFOLIO WITH TYPOLOGY FILTER */}
      <section id="works" className="border-b border-[#141413]/15 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
              Monographs & Selected Works (Fictional Sample Projects)
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Spatial Index
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {typologies.map((typ) => (
              <button
                key={typ}
                type="button"
                onClick={() => setTypologyFilter(typ)}
                className={`border px-3 py-1.5 font-mono-code text-[10px] uppercase tracking-wider transition ${
                  typologyFilter === typ
                    ? "border-[#141413] bg-[#141413] text-white"
                    : "border-[#141413]/20 bg-transparent text-[#6E6D68] hover:border-[#141413]"
                }`}
              >
                {typ}
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-8 border border-[#141413]/15 bg-white p-8 text-xs text-[#6E6D68]">
            Demo spotlight projects are currently categorized under Residential, Commercial, and
            Hospitality — switch to <strong>All</strong> or explore our Landscape & Interior scopes
            below.
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {visibleProjects.map((proj, idx) => (
              <Link
                key={proj.slug}
                href={withLeadQuery(`/architecture/projects/${proj.slug}`, lead?.slug)}
                className="group block border-t border-[#141413]/20 pt-4"
              >
                <div className="flex items-center justify-between font-mono-code text-[10px] uppercase text-[#6E6D68]">
                  <span>0{idx + 1} / {proj.typology}</span>
                  <span>{proj.year}</span>
                </div>
                <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden bg-zinc-200">
                  <Image
                    src={proj.heroImage}
                    alt={proj.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight group-hover:underline">
                  {proj.title}
                </h3>
                <p className="mt-1 font-mono-code text-[11px] text-[#6E6D68]">
                  {proj.location} • {proj.areaSqFt}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4945]">{proj.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
                  Inspect Drawings & Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* STUDIO PHILOSOPHY, SUSTAINABILITY & MATERIALS */}
      <section id="ethos" className="grid gap-10 border-b border-[#141413]/15 py-14 lg:grid-cols-2">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
            Materiality & Climate Discipline
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Passive light, raw stone, and long-horizon craft.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A4945]">
            Every commission begins with solar orientation, prevailing wind corridors, and regional
            masonry skills — reducing mechanical cooling loads while letting timber, concrete, and
            lime plaster age gracefully.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#141413]/15 pt-6 text-xs">
            {[
              { code: "MAT-A", label: "Exposed Board-Formed Concrete", hex: "#8C8A84" },
              { code: "MAT-B", label: "Honed Kota & Basalt Masonry", hex: "#5A625B" },
              { code: "MAT-C", label: "Reclaimed Central India Teak", hex: "#8B5E3C" },
              { code: "MAT-D", label: "Breathable Slaked Lime Plaster", hex: "#EAE4D8" },
            ].map((m) => (
              <div key={m.code} className="flex items-center gap-3">
                <span className="h-8 w-8 shrink-0 border border-black/20" style={{ backgroundColor: m.hex }} />
                <div>
                  <p className="font-mono-code text-[10px] text-[#6E6D68]">{m.code}</p>
                  <p className="font-semibold">{m.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[1.3] overflow-hidden border border-[#141413]/15">
          <Image
            src="/images/architecture/blueprint-materials.jpg"
            alt="Architectural drawings and material palette"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* PRACTICE, TEAM, AWARDS (SAMPLE) & JOURNAL */}
      <section id="process" className="grid gap-10 border-b border-[#141413]/15 py-14 lg:grid-cols-3">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
            01 / Design Process
          </p>
          <div className="mt-4 divide-y divide-[#141413]/15 text-xs">
            {[
              "01. Site Survey & Solar Briefing",
              "02. Schematic Massing & 3D Studies",
              "03. GFC Working Drawings & Structural BIM",
              "04. Contractor Tender & Material Sign-Off",
              "05. Weekly Site Supervision & Portal Logs",
            ].map((step) => (
              <p key={step} className="py-3 font-medium">
                {step}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
            02 / Studio Team (Sample)
          </p>
          <div className="mt-4 divide-y divide-[#141413]/15 text-xs">
            {TEAM_STUDIO.map((member) => (
              <div key={member.name} className="py-3">
                <div className="flex justify-between font-semibold">
                  <span>{member.name}</span>
                  <span className="font-mono-code text-[#6E6D68]">{member.exp}</span>
                </div>
                <p className="mt-0.5 text-[#6E6D68]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
            03 / Sample Press & Journal
          </p>
          <div className="mt-4 divide-y divide-[#141413]/15 text-xs">
            {SAMPLE_PUBLICATIONS.map((pub) => (
              <div key={pub.title} className="py-3">
                <span className="font-mono-code text-[10px] text-[#6E6D68]">
                  {pub.year} • {pub.pub}
                </span>
                <p className="mt-1 font-semibold">{pub.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT ENQUIRY & CONSULTATION (CONNECTED TO /architecture/dashboard) */}
      <section id="enquiry" className="grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
            Connected Demonstration Workflow
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Initiate a Project Enquiry
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4945]">
            Submitting this site brief creates a live lead inside{" "}
            <strong>/architecture/dashboard</strong>. From there, schedule a consultation, issue a
            fee proposal, convert it into an active project, upload a drawing, approve it inside{" "}
            <strong>/architecture/portal</strong>, and generate a milestone invoice.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={withLeadQuery("/architecture/dashboard", lead?.slug)}
              className="border border-[#141413] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase"
            >
              Open Practice Dashboard →
            </Link>
            <Link
              href={withLeadQuery("/architecture/portal", lead?.slug)}
              className="border border-[#141413]/30 px-4 py-2 font-mono-code text-[11px] font-semibold uppercase"
            >
              Open Client Portal →
            </Link>
          </div>
        </div>

        <div className="border border-[#141413]/15 bg-white p-6 sm:p-8">
          {submittedLeadId ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <Check className="h-5 w-5" />
                <span className="font-mono-code text-xs font-bold uppercase">
                  Lead {submittedLeadId} Created
                </span>
              </div>
              <h3 className="text-xl font-semibold">Enquiry Logged in Studio Management OS</h3>
              <p className="text-xs leading-relaxed text-[#4A4945]">
                Open the Architecture Management Dashboard to convert this enquiry into a proposal,
                project, drawing upload, and Client Portal milestone.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={withLeadQuery("/architecture/dashboard", lead?.slug)}
                  className="bg-[#141413] px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase text-white"
                >
                  Open Studio Dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: "Demo Architecture Prospect",
                      templateName: "Consultation Brief Confirmation",
                      message: `Your project enquiry (${submittedLeadId}) has been logged with ${lead?.businessName || "Aakar Atelier"}.`,
                    })
                  }
                  className="border border-[#141413]/30 px-4 py-2.5 font-mono-code text-[11px] font-semibold uppercase"
                >
                  Preview WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitEnquiry} className="space-y-3.5 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={enquiry.clientName}
                  onChange={(e) => setEnquiry((p) => ({ ...p, clientName: e.target.value }))}
                  placeholder="Client / Representative Name *"
                  className="border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
                />
                <input
                  required
                  type="tel"
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="WhatsApp / Phone Number *"
                  className="border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={enquiry.typology}
                  onChange={(e) => setEnquiry((p) => ({ ...p, typology: e.target.value as ArchTypology }))}
                  className="border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Landscape">Landscape</option>
                  <option value="Interior Architecture">Interior Architecture</option>
                </select>
                <input
                  value={enquiry.location}
                  onChange={(e) => setEnquiry((p) => ({ ...p, location: e.target.value }))}
                  placeholder="Site Location (e.g. Arera Colony)"
                  className="border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
                />
                <input
                  value={enquiry.areaSqFt}
                  onChange={(e) => setEnquiry((p) => ({ ...p, areaSqFt: e.target.value }))}
                  placeholder="Plot / Built-up Area (sq.ft)"
                  className="border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
                />
              </div>
              <textarea
                rows={2}
                value={enquiry.notes}
                onChange={(e) => setEnquiry((p) => ({ ...p, notes: e.target.value }))}
                placeholder="Brief spatial requirements, orientation, or target timeline..."
                className="w-full border border-[#141413]/20 bg-[#F5F4F0] px-3.5 py-2.5"
              />
              <button
                type="submit"
                className="w-full bg-[#141413] py-3 font-mono-code text-xs font-semibold uppercase tracking-widest text-white hover:bg-zinc-800"
              >
                Submit Project Briefing & Sync to Studio OS
              </button>
            </form>
          )}
        </div>
      </section>
    </ArchPublicShell>
  );
}

// ======================== /architecture/projects/[slug] CASE STUDY DETAIL ========================
export function ArchProjectDetailClient({
  slug,
  lead,
}: {
  slug: string;
  lead: LeadCustomization | null;
}) {
  const store = useIndustryDemoStore("architecture", lead?.slug);
  const project =
    store.state.portfolio.find((p) => p.slug === slug) || store.state.portfolio[0];

  const [beforeAfterPct, setBeforeAfterPct] = useState(58);
  const [drawingTab, setDrawingTab] = useState<"plan" | "section">("plan");
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  const selectedSwatch = project.materials[activeSwatchIdx] || project.materials[0];
  const related = store.state.portfolio.filter((p) => p.slug !== project.slug);

  return (
    <ArchPublicShell lead={lead} store={store}>
      <div className="py-8">
        <Link
          href={withLeadQuery("/architecture#works", lead?.slug)}
          className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase text-[#6E6D68] hover:text-[#141413]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Architectural Index
        </Link>

        {/* Hero & Metadata Strip */}
        <div className="mt-6 grid gap-8 border-b border-[#141413]/15 pb-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#6E6D68]">
              {project.typology} • Sample Architectural Monograph
            </span>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4945]">
              {project.conceptNarrative}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border border-[#141413]/15 bg-white p-5 font-mono-code text-xs">
            <div>
              <span className="block text-[10px] text-[#6E6D68]">LOCATION</span>
              <span className="font-bold">{project.location}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68]">BUILT-UP AREA</span>
              <span className="font-bold">{project.areaSqFt}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68]">TYPOLOGY</span>
              <span className="font-bold">{project.typology}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68]">COMPLETION YEAR</span>
              <span className="font-bold">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Full-Width Hero Plate */}
        <div className="relative mt-8 aspect-[16/8.5] w-full overflow-hidden border border-[#141413]/15">
          <Image src={project.heroImage} alt={project.title} fill className="object-cover" />
        </div>

        {/* Interactive Before-After Construction vs Completion Slider */}
        <section className="mt-14 border-t border-[#141413]/15 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-code text-[11px] uppercase text-[#6E6D68]">
                Concept-to-Completion Comparison
              </span>
              <h2 className="mt-1 text-2xl font-semibold">
                Structural Site Frame vs. Completed Architecture
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-mono-code">Site Progress</span>
              <input
                type="range"
                min={10}
                max={90}
                value={beforeAfterPct}
                onChange={(e) => setBeforeAfterPct(Number(e.target.value))}
                aria-label="Compare construction vs finished view"
                className="w-40 accent-[#141413]"
              />
              <span className="font-mono-code">Completed</span>
            </div>
          </div>

          <div className="relative mt-5 aspect-[16/8] w-full overflow-hidden border border-[#141413]/15 bg-zinc-900">
            <Image
              src={project.heroImage}
              alt="Completed architectural space"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white"
              style={{ width: `${beforeAfterPct}%` }}
            >
              <div className="relative h-full w-[100vw] max-w-[1316px]">
                <Image
                  src={project.constructionImage}
                  alt="Site construction progress"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute left-4 top-4 bg-[#141413]/85 px-3 py-1 font-mono-code text-[10px] uppercase text-white">
              Site Frame
            </span>
            <span className="absolute right-4 top-4 bg-white/90 px-3 py-1 font-mono-code text-[10px] uppercase text-[#141413]">
              Completed Volume
            </span>
          </div>
        </section>

        {/* Interactive Architectural Drawings & Material Palette */}
        <section className="mt-14 grid gap-8 border-t border-[#141413]/15 pt-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border border-[#141413]/15 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/10 pb-3">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4" />
                <h2 className="text-lg font-semibold">Interactive Floor Plan & Section</h2>
              </div>
              <div className="flex gap-1.5 font-mono-code text-[10px]">
                <button
                  type="button"
                  onClick={() => setDrawingTab("plan")}
                  className={`border px-3 py-1 uppercase ${
                    drawingTab === "plan" ? "border-[#141413] bg-[#141413] text-white" : "border-[#141413]/25"
                  }`}
                >
                  Ground Floor Plan
                </button>
                <button
                  type="button"
                  onClick={() => setDrawingTab("section")}
                  className={`border px-3 py-1 uppercase ${
                    drawingTab === "section" ? "border-[#141413] bg-[#141413] text-white" : "border-[#141413]/25"
                  }`}
                >
                  Section AA
                </button>
              </div>
            </div>

            <div className="mt-4 bg-[#F5F4F0] p-4">
              {drawingTab === "plan" ? (
                <svg viewBox="0 0 600 320" className="w-full" aria-label="Sample architectural floor plan schematic">
                  <rect x="20" y="20" width="560" height="280" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
                  <rect x="20" y="20" width="210" height="160" fill="#EFECE4" stroke="#141413" strokeWidth="1.5" />
                  <rect x="230" y="80" width="140" height="130" fill="#DDE6DF" stroke="#141413" strokeWidth="1" strokeDasharray="4 4" />
                  <rect x="370" y="20" width="210" height="280" fill="#FAF9F6" stroke="#141413" strokeWidth="1.5" />
                  <line x1="20" y1="220" x2="370" y2="220" stroke="#141413" strokeWidth="1.5" />
                  <text x="55" y="100" fontSize="11" fontFamily="monospace" fill="#141413">LIVING PAVILION</text>
                  <text x="255" y="148" fontSize="10" fontFamily="monospace" fill="#2A4D3E">WATER COURT</text>
                  <text x="415" y="150" fontSize="11" fontFamily="monospace" fill="#141413">PRIVATE SUITES</text>
                  <text x="65" y="265" fontSize="10" fontFamily="monospace" fill="#6E6D68">SHADED VERANDA • NORTH AXIS ↑</text>
                </svg>
              ) : (
                <svg viewBox="0 0 600 320" className="w-full" aria-label="Sample architectural section elevation">
                  <line x1="20" y1="270" x2="580" y2="270" stroke="#141413" strokeWidth="2" />
                  <rect x="60" y="140" width="180" height="130" fill="#EFECE4" stroke="#141413" strokeWidth="1.8" />
                  <rect x="240" y="80" width="130" height="190" fill="#FAF9F6" stroke="#141413" strokeWidth="1.8" />
                  <polygon points="45,140 250,140 250,128 45,128" fill="#141413" />
                  <polygon points="225,80 395,80 395,68 225,68" fill="#141413" />
                  <rect x="370" y="160" width="160" height="110" fill="#EFECE4" stroke="#141413" strokeWidth="1.8" />
                  <text x="248" y="115" fontSize="10" fontFamily="monospace" fill="#141413">CLERESTORY ATRIUM</text>
                  <text x="90" y="210" fontSize="10" fontFamily="monospace" fill="#141413">VERANDA OVERHANG</text>
                </svg>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <div className="border border-[#141413]/15 bg-white p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <h2 className="text-lg font-semibold">Interactive Material Swatches</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.materials.map((mat, i) => (
                  <button
                    key={mat.code}
                    type="button"
                    onClick={() => setActiveSwatchIdx(i)}
                    className={`flex items-center gap-2 border px-3 py-2 text-xs ${
                      activeSwatchIdx === i ? "border-[#141413] bg-[#F5F4F0] font-bold" : "border-[#141413]/15"
                    }`}
                  >
                    <span className="h-4 w-4 border border-black/20" style={{ backgroundColor: mat.colorHex }} />
                    <span>{mat.name}</span>
                  </button>
                ))}
              </div>
              {selectedSwatch && (
                <div className="mt-4 border-t border-[#141413]/10 pt-3 text-xs">
                  <p className="font-mono-code text-[10px] text-[#6E6D68]">
                    {selectedSwatch.code} • {selectedSwatch.origin}
                  </p>
                  <p className="mt-1 font-semibold">
                    {selectedSwatch.name} — {selectedSwatch.finish}
                  </p>
                </div>
              )}
            </div>

            <div className="border border-[#141413]/15 bg-white p-6 text-xs">
              <h3 className="font-mono-code text-[11px] font-bold uppercase text-[#6E6D68]">
                Sustainability & Evolution
              </h3>
              <ul className="mt-3 space-y-2 text-[#4A4945]">
                {project.sustainabilityNotes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Interior & Construction Galleries + Related Projects */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#141413]/15">
            <Image src={project.interiorImage} alt="Interior space" fill className="object-cover" />
            <span className="absolute bottom-3 left-3 bg-white/90 px-3 py-1 font-mono-code text-[10px] uppercase">
              Interior Architecture Plate
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-[#141413]/15">
            <Image src={project.blueprintImage} alt="Drafting plate" fill className="object-cover" />
            <span className="absolute bottom-3 left-3 bg-white/90 px-3 py-1 font-mono-code text-[10px] uppercase">
              Material & Drafting Plate
            </span>
          </div>
        </section>

        <section className="mt-14 border-t border-[#141413]/15 pt-10">
          <h2 className="text-xl font-semibold">Related Sample Commissions</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={withLeadQuery(`/architecture/projects/${rel.slug}`, lead?.slug)}
                className="flex items-center gap-4 border border-[#141413]/15 bg-white p-4 hover:border-[#141413]"
              >
                <div className="relative h-20 w-28 shrink-0">
                  <Image src={rel.heroImage} alt={rel.title} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase text-[#6E6D68]">{rel.typology}</p>
                  <p className="font-semibold">{rel.title}</p>
                  <p className="text-xs text-[#6E6D68]">{rel.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </ArchPublicShell>
  );
}
