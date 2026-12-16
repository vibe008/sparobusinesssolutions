"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  FolderKanban,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  INDUSTRY_CATEGORY_GROUPS,
  INDUSTRY_LIST,
  INDUSTRY_REGISTRY,
  type IndustryCategoryGroup,
  type IndustryId,
} from "@/config/industries";
import { SPARO_CONTACT } from "@/config/contact";
import { SPARO_OFFICIAL_URLS } from "@/config/sparo-product";
import { trackDemoEvent } from "@/lib/analytics";
import {
  buildDirectEmailUrl,
  getContextualWhatsAppUrl,
} from "@/lib/customization-request";
import { WhatsAppIcon } from "@/components/shared/SparoContactElements";

const FEATURED_SLUGS: IndustryId[] = [
  "architecture",
  "interior-design",
  "yoga",
  "clinic",
  "gym",
  "salon",
];

const SIMULATOR_PRESETS: Record<
  "architecture" | "yoga" | "clinic" | "pet-shop",
  {
    label: string;
    actionLabel: string;
    sampleRecordTitle: string;
    sampleInput: string;
    resultStatus: string;
    resultDetail: string;
    whatsappPreview: string;
    targetPath: string;
  }
> = {
  architecture: {
    label: "Architecture Studio",
    actionLabel: "Simulate Project Enquiry →",
    sampleRecordTitle: "Narmada Residence Briefing",
    sampleInput: "4,200 sq.ft Concrete & Timber Villa • Bhopal",
    resultStatus: "Lead → Proposal → Client Portal Ready",
    resultDetail: "Created lead entry, scheduled concept consult, and linked drawing approval portal.",
    whatsappPreview:
      "Namaste! Your architectural briefing has been logged. Our principal architect has scheduled your consultation & opened your Client Portal preview.",
    targetPath: "/architecture",
  },
  yoga: {
    label: "Yoga Sanctuary",
    actionLabel: "Simulate Trial Mat Booking →",
    sampleRecordTitle: "Prenatal & Hatha Trial Mat",
    sampleInput: "Rashi D. • Morning Prenatal Yoga (10:00 AM)",
    resultStatus: "Trial Enquiry Queued in Studio OS",
    resultDetail: "Added to /yoga/dashboard Trial Queue with 1-click plan conversion & batch seat sync.",
    whatsappPreview:
      "Namaste Rashi! Your complimentary Prenatal Yoga trial mat for 10:00 AM is reserved. Organic cushions & props are ready.",
    targetPath: "/yoga",
  },
  clinic: {
    label: "Healthcare Clinic",
    actionLabel: "Simulate Slot Booking →",
    sampleRecordTitle: "Dermatology Consultation Slot",
    sampleInput: "Demo Patient • Dr. Nidhi Deshpande • 11:15 AM",
    resultStatus: "Confirmed → Digital Rx → Invoice",
    resultDetail: "Synced to MP Nagar branch calendar; ready for digital Rx & follow-up reminder.",
    whatsappPreview:
      "Hello! Your slot at 11:15 AM with Dr. Nidhi Deshpande is confirmed. Digital Rx & follow-up alerts activate post visit.",
    targetPath: "/clinic",
  },
  "pet-shop": {
    label: "Pet Shop Retail",
    actionLabel: "Simulate Boutique Order →",
    sampleRecordTitle: "Grain-Free Kibble & Ceramic Bowl",
    sampleInput: "Order #PS-402 • ₹2,480 (Simulated Checkout)",
    resultStatus: "Placed → Inventory Deducted",
    resultDetail: "Updated SKU stock in /pet-shop/dashboard & queued repeat food refill WhatsApp nudge.",
    whatsappPreview:
      "Thank you for shopping at Paws & Pantry! Order #PS-402 is packed. We'll remind you before your next food refill.",
    targetPath: "/pet-shop",
  },
};

export function SparoHomeClient() {
  const [heroMode, setHeroMode] = useState<"website" | "software">("website");
  const [heroIndustry, setHeroIndustry] = useState<IndustryId>("architecture");
  const [activeGroup, setActiveGroup] = useState<"All" | IndustryCategoryGroup>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [simKey, setSimKey] = useState<"architecture" | "yoga" | "clinic" | "pet-shop">(
    "architecture"
  );
  const [simTriggered, setSimTriggered] = useState<Record<string, boolean>>({});

  useEffect(() => {
    trackDemoEvent({ event: "demo_opened", industry: "sparo", path: "/" });
  }, []);

  const heroDef = INDUSTRY_REGISTRY[heroIndustry];

  const filteredIndustries = useMemo(() => {
    return INDUSTRY_LIST.filter((item) => {
      const matchGroup = activeGroup === "All" || item.categoryGroup === activeGroup;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.categoryGroup.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [activeGroup, searchQuery]);

  const sim = SIMULATOR_PRESETS[simKey];
  const isSimDone = Boolean(simTriggered[simKey]);

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#0D0F12]">
      {/* Studio Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3E0D8] bg-[#F6F5F1]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D0F12] text-sm font-bold text-[#F6F5F1]">
              S
            </span>
            <div>
              <span className="block text-base font-extrabold tracking-tight leading-none">
                SPARO STUDIO
              </span>
              <span className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500">
                Websites • SaaS • Custom Systems
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-semibold text-zinc-700 lg:flex">
            <a href="#featured" className="hover:text-[#0D0F12]">
              Featured Demos
            </a>
            <a href="#explore-industries" className="hover:text-[#0D0F12]">
              Explore 21 Industries
            </a>
            <a href="#solutions" className="hover:text-[#0D0F12]">
              Solutions
            </a>
            <a href="#sparo-ecosystem" className="hover:text-[#0D0F12]">
              Sparo Platform
            </a>
            <a href="#process" className="hover:text-[#0D0F12]">
              How We Work
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#explore-industries"
              className="hidden rounded-full border border-[#0D0F12]/25 px-4 py-2 text-xs font-bold text-[#0D0F12] hover:bg-white sm:inline-block"
            >
              Explore Demos
            </a>
            <Link
              href="/contact"
              onClick={() =>
                trackDemoEvent({ event: "contact_cta_clicked", industry: "sparo", feature: "header_discuss" })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0F12] px-4 py-2 text-xs font-bold text-[#F6F5F1] transition hover:bg-zinc-800"
            >
              Discuss Your Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1. EDITORIAL PRODUCT STUDIO HERO */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCD8CF] bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              21 Live Industry Experiences • Interactive Demo Platform
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Websites,{" "}
              <span className="font-sparo-serif font-normal italic text-amber-700">
                operating software
              </span>{" "}
              & custom digital systems.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              We partner with ambitious clinics, architecture practices, interior studios, fitness
              clubs, academies, retailers, and beauty brands to launch bespoke public websites
              connected directly to bookings, client portals, e-commerce, and Sparo operations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#explore-industries"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D0F12] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-zinc-800"
              >
                Explore Live Demos
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                onClick={() =>
                  trackDemoEvent({ event: "contact_cta_clicked", industry: "sparo", feature: "hero_discuss" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#0D0F12] px-6 py-3.5 text-sm font-bold text-[#0D0F12] transition hover:bg-white"
              >
                Discuss Your Project
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E3E0D8] pt-6">
              <div>
                <p className="font-mono-code text-[11px] uppercase text-zinc-500">Flagship Builds</p>
                <p className="mt-1 text-sm font-bold sm:text-base">Custom Portals & SaaS</p>
              </div>
              <div>
                <p className="font-mono-code text-[11px] uppercase text-zinc-500">Sparo Ecosystem</p>
                <p className="mt-1 text-sm font-bold sm:text-base">Marketplace + POS</p>
              </div>
              <div>
                <p className="font-mono-code text-[11px] uppercase text-zinc-500">Zero Friction</p>
                <p className="mt-1 text-sm font-bold sm:text-base">Test Without Sign-Up</p>
              </div>
            </div>
          </div>

          {/* Interactive Dual-Mode Preview Deck */}
          <div className="rounded-3xl border border-[#DFDDD6] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3">
              <div className="flex flex-wrap gap-1.5">
                {(["architecture", "interior-design", "yoga", "clinic", "pet-shop"] as IndustryId[]).map(
                  (id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setHeroIndustry(id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        heroIndustry === id
                          ? "bg-[#0D0F12] text-white"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {INDUSTRY_REGISTRY[id].name.split(" ")[0]}
                    </button>
                  )
                )}
              </div>

              <div className="inline-flex rounded-full bg-zinc-100 p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setHeroMode("website")}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                    heroMode === "website" ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-500"
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  Website
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode("software")}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                    heroMode === "software" ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-500"
                  }`}
                >
                  <LayoutDashboard className="h-3 w-3" />
                  Software
                </button>
              </div>
            </div>

            <div className="relative mt-4 h-60 w-full overflow-hidden rounded-2xl bg-zinc-950">
              <Image
                src={heroDef.heroImage}
                alt={heroDef.brandDefault}
                fill
                priority
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="font-mono-code text-[10px] uppercase tracking-widest text-amber-300">
                  {heroMode === "website" ? "Public Brand Experience" : "Connected Operations Workspace"}
                </span>
                <h2 className="mt-1 text-xl font-bold">{heroDef.brandDefault}</h2>
                <p className="mt-0.5 text-xs text-zinc-300">{heroDef.tagline}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {(heroMode === "website" ? heroDef.customerFeatures : heroDef.ownerFeatures)
                .slice(0, 4)
                .map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 rounded-xl bg-[#F6F5F1] px-3 py-2 text-xs text-zinc-700"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{feat}</span>
                  </div>
                ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-100 pt-4">
              <Link
                href={heroDef.basePath}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0D0F12] px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
              >
                Open Public Site <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {heroDef.dashboardPath && (
                <Link
                  href={heroDef.dashboardPath}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2.5 text-xs font-bold text-zinc-900 hover:bg-zinc-50"
                >
                  Open Dashboard
                </Link>
              )}
              {heroDef.portalPath && (
                <Link
                  href={heroDef.portalPath}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-amber-100 px-3.5 py-2.5 text-xs font-bold text-amber-950 hover:bg-amber-200"
                >
                  <FolderKanban className="h-3.5 w-3.5" />
                  Client Portal
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED EXPERIENCES */}
      <section id="featured" className="border-y border-[#E3E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
                01 / Featured Flagship Experiences
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Independent Visual Identities Across Key Verticals
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600">
              Each industry features custom typography, domain-authentic UI workflows, and connected
              dashboards or Sparo ecosystem integrations.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SLUGS.map((id) => {
              const def = INDUSTRY_REGISTRY[id];
              return (
                <div
                  key={def.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E3E0D8] bg-[#F6F5F1] transition hover:border-zinc-400"
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden">
                      <Image
                        src={def.heroImage}
                        alt={def.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono-code text-[10px] font-bold uppercase text-zinc-950">
                        {def.name}
                      </span>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-lg font-bold">{def.brandDefault}</h3>
                        <p className="text-[11px] text-zinc-200">{def.tagline}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-xs leading-relaxed text-zinc-700">{def.shortDesc}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-[#E3E0D8] bg-white px-5 py-3.5">
                    <Link
                      href={def.basePath}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#0D0F12] px-3 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                    >
                      Website <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {def.dashboardPath && (
                      <Link
                        href={def.dashboardPath}
                        className="inline-flex flex-1 items-center justify-center rounded-full border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-900 hover:bg-zinc-50"
                      >
                        Software
                      </Link>
                    )}
                    {def.portalPath && (
                      <Link
                        href={def.portalPath}
                        className="inline-flex items-center justify-center rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-950"
                      >
                        Portal
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE ALL 21 INDUSTRIES (GROUPED + SEARCH + FILTER) */}
      <section id="explore-industries" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
              02 / Industry Directory (21 Routes)
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Explore by Industry Group
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search salon, architecture, pet..."
              aria-label="Search industries"
              className="w-full rounded-full border border-zinc-300 bg-white py-2.5 pl-10 pr-4 text-xs text-zinc-900 focus:border-zinc-950 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Group Filter */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveGroup("All")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              activeGroup === "All"
                ? "bg-[#0D0F12] text-white"
                : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
            }`}
          >
            All Categories ({INDUSTRY_LIST.length})
          </button>
          {INDUSTRY_CATEGORY_GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroup(grp)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeGroup === grp
                  ? "bg-[#0D0F12] text-white"
                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Clean Architectural Row/Grid List */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredIndustries.map((ind) => (
            <div
              key={ind.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DFDDD6] bg-white p-5 transition hover:border-zinc-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    {ind.categoryGroup}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      ind.sparoIntegrated
                        ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                        : "bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    {ind.sparoIntegrated ? "Website + Sparo OS" : "Website + Custom SaaS"}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                    style={{ backgroundColor: ind.palettePreview.accent }}
                  />
                  <h3 className="text-base font-bold text-zinc-950">{ind.name}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{ind.tagline}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 text-xs">
                <Link
                  href={ind.basePath}
                  className="inline-flex items-center gap-1 font-bold text-[#0D0F12] hover:underline"
                >
                  Open Website <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <div className="flex items-center gap-2">
                  {ind.dashboardPath && (
                    <Link
                      href={ind.dashboardPath}
                      className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200"
                    >
                      Dashboard
                    </Link>
                  )}
                  {ind.portalPath && (
                    <Link
                      href={ind.portalPath}
                      className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-950 hover:bg-amber-200"
                    >
                      Portal
                    </Link>
                  )}
                  {ind.sparoIntegrated && (
                    <a
                      href={SPARO_OFFICIAL_URLS.business}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      Sparo <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE WORKFLOW SIMULATOR */}
      <section className="border-y border-[#E3E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
                03 / Live Website → Management Record Flow
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                See how one website action powers your back-office.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Pick an industry below and trigger a simulated customer action to preview how
                enquiries, slots, drawings, and orders become live software records.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(Object.keys(SIMULATOR_PRESETS) as Array<keyof typeof SIMULATOR_PRESETS>).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSimKey(key)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        simKey === key
                          ? "bg-[#0D0F12] text-white"
                          : "border border-zinc-300 bg-[#F6F5F1] text-zinc-700"
                      }`}
                    >
                      {SIMULATOR_PRESETS[key].label}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#DFDDD6] bg-[#F6F5F1] p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4">
                  <p className="font-mono-code text-[10px] font-bold uppercase text-zinc-500">
                    1. Public Website Action
                  </p>
                  <p className="mt-2 text-sm font-bold">{sim.sampleRecordTitle}</p>
                  <p className="mt-1 text-xs text-zinc-600">{sim.sampleInput}</p>
                  <button
                    type="button"
                    onClick={() => setSimTriggered((prev) => ({ ...prev, [simKey]: true }))}
                    className="mt-4 w-full rounded-full bg-[#0D0F12] px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
                  >
                    {isSimDone ? "Action Simulated ✓" : sim.actionLabel}
                  </button>
                </div>

                <div className="rounded-2xl bg-zinc-950 p-4 text-white">
                  <p className="font-mono-code text-[10px] font-bold uppercase text-emerald-400">
                    2. Management Software Record
                  </p>
                  {isSimDone ? (
                    <div className="mt-2 space-y-2">
                      <span className="inline-block rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                        {sim.resultStatus}
                      </span>
                      <p className="text-xs leading-relaxed text-zinc-300">{sim.resultDetail}</p>
                      <div className="rounded-xl bg-[#075E54]/40 p-2.5 text-[11px] text-emerald-100">
                        <strong>WhatsApp Preview:</strong> {sim.whatsappPreview}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-zinc-400">
                      Click the simulation button on the left to watch a website enquiry enter the
                      operations dashboard.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-zinc-600">Want to run the real multi-step workflow?</span>
                <Link
                  href={sim.targetPath}
                  className="inline-flex items-center gap-1 font-bold text-[#0D0F12] underline"
                >
                  Open Live {sim.label} Demo <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR SOLUTIONS + EXISTING SPARO ECOSYSTEM */}
      <section id="solutions" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
            04 / Solution Architecture
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything from bespoke websites to custom SaaS & Sparo integrations.
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Website Development",
              desc: "Editorial, conversion-focused websites built with custom typography and mobile speed.",
            },
            {
              title: "Business Management Software",
              desc: "Industry dashboards for bookings, projects, attendance, billing, and follow-ups.",
            },
            {
              title: "E-Commerce Solutions",
              desc: "Boutique storefronts with product catalogs, carts, inventory, and supplier tracking.",
            },
            {
              title: "Custom SaaS & Client Portals",
              desc: "Dedicated customer portals for drawing approvals, invoices, progress, and files.",
            },
          ].map((sol) => (
            <div key={sol.title} className="rounded-2xl border border-[#DFDDD6] bg-white p-5">
              <Workflow className="h-5 w-5 text-amber-700" />
              <h3 className="mt-3 text-base font-bold">{sol.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{sol.desc}</p>
            </div>
          ))}
        </div>

        {/* Official Sparo Ecosystem Callout */}
        <div
          id="sparo-ecosystem"
          className="mt-8 grid items-center gap-8 rounded-3xl bg-[#0D0F12] p-7 text-white sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-emerald-400">
              Existing Live Beauty & Wellness Platform
            </span>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Sparo Marketplace & Business OS
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
              Already running a salon, barber shop, nail lounge, spa, medspa, tattoo studio, or
              pet grooming center? Connect directly to Sparo’s official consumer marketplace and
              operations platform — or request customized development beyond the core platform.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SPARO_OFFICIAL_URLS.marketplace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0D0F12] hover:bg-zinc-200"
              >
                Explore Sparo Marketplace <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SPARO_OFFICIAL_URLS.business}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-extrabold text-[#0D0F12] hover:bg-emerald-300"
              >
                Explore Sparo Business <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SPARO_OFFICIAL_URLS.marketplaceListing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                List Your Business <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid gap-2.5 rounded-2xl border border-white/15 bg-white/5 p-5 text-xs text-zinc-200">
            <p className="font-mono-code text-[10px] font-bold uppercase text-amber-300">
              Official Platform Coverage
            </p>
            <p>• Discovery listing on sparoconnects.com</p>
            <p>• Appointment calendar, staff payroll & commissions</p>
            <p>• POS billing, UPI settlement, packages & loyalty</p>
            <p>• WhatsApp reminders, feedback & multi-branch analytics</p>
            <Link href="/contact" className="mt-2 font-bold text-amber-300 underline">
              Need custom features beyond Sparo? Discuss scope →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK & CONSULTATION */}
      <section id="process" className="border-t border-[#E3E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
              05 / Delivery Process
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">How We Work</h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-5">
            {[
              { step: "01", title: "Discovery", desc: "Audit your customer journey, tools, and operational gaps." },
              { step: "02", title: "Design", desc: "Craft an independent editorial aesthetic & workflow map." },
              { step: "03", title: "Development", desc: "Build responsive public pages, portals, and dashboards." },
              { step: "04", title: "Deployment", desc: "Launch on your domain with SEO, analytics & training." },
              { step: "05", title: "Support", desc: "Ongoing refinements, automation tweaks, and scaling." },
            ].map((p) => (
              <div key={p.step} className="rounded-2xl border border-[#E3E0D8] bg-[#F6F5F1] p-5">
                <span className="font-mono-code text-xs font-bold text-amber-700">{p.step}</span>
                <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#E3E0D8] bg-[#F6F5F1] p-6 sm:p-8">
            <div className="max-w-xl">
              <h3 className="text-xl font-extrabold">Ready to see a custom concept for your business?</h3>
              <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
                Share your industry and workflow priorities directly on WhatsApp, submit a scoped
                custom brief, or call founder {SPARO_CONTACT.founder} at{" "}
                <a
                  href={SPARO_CONTACT.telHref}
                  onClick={() =>
                    trackDemoEvent({
                      event: "phone_cta_clicked",
                      industry: "sparo",
                      feature: "home_consultation_phone",
                    })
                  }
                  className="font-bold text-zinc-950 underline"
                >
                  {SPARO_CONTACT.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getContextualWhatsAppUrl("sparo")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackDemoEvent({
                    event: "whatsapp_cta_clicked",
                    industry: "sparo",
                    feature: "home_cta_whatsapp",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#075E54] px-6 py-3 text-xs font-bold text-white hover:bg-[#064e46]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                onClick={() =>
                  trackDemoEvent({
                    event: "contact_cta_clicked",
                    industry: "sparo",
                    feature: "home_start_enquiry",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#0D0F12] px-6 py-3 text-xs font-bold text-white hover:bg-zinc-800"
              >
                <MessageCircle className="h-4 w-4" />
                Start Project Enquiry
              </Link>
              <Link
                href="/analytics"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3 text-xs font-bold text-zinc-800 hover:bg-zinc-50"
              >
                Engagement Analytics
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E3E0D8] bg-[#F6F5F1] pb-20 pt-10 text-xs text-zinc-600">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="text-sm font-extrabold text-zinc-950">
                {SPARO_CONTACT.brand} — Digital Studio & Business Software
              </p>
              <p className="mt-1">
                Founder: <strong className="text-zinc-900">{SPARO_CONTACT.founder}</strong> •{" "}
                Websites, Industry SaaS, Sparo Ecosystem & Custom Engineering.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-semibold text-zinc-900">
              <a
                href={SPARO_CONTACT.telHref}
                onClick={() =>
                  trackDemoEvent({
                    event: "phone_cta_clicked",
                    industry: "sparo",
                    feature: "home_footer_phone",
                  })
                }
                className="hover:underline"
              >
                Phone: {SPARO_CONTACT.phoneDisplay}
              </a>
              <a
                href={getContextualWhatsAppUrl("sparo")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackDemoEvent({
                    event: "whatsapp_cta_clicked",
                    industry: "sparo",
                    feature: "home_footer_whatsapp",
                  })
                }
                className="inline-flex items-center gap-1 text-[#075E54] hover:underline"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp {SPARO_CONTACT.whatsappDisplay}
              </a>
              <a
                href={buildDirectEmailUrl("Business Enquiry — Sparo")}
                onClick={() =>
                  trackDemoEvent({
                    event: "email_cta_clicked",
                    industry: "sparo",
                    feature: "home_footer_email",
                  })
                }
                className="hover:underline"
              >
                {SPARO_CONTACT.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E0D8] pt-4 text-[11px]">
            <p>All sample business profiles, metrics, and demo data are fictional demonstration records.</p>
            <div className="flex flex-wrap gap-4">
              <a href={SPARO_OFFICIAL_URLS.marketplace} target="_blank" rel="noopener noreferrer" className="hover:underline">
                sparoconnects.com
              </a>
              <a href={SPARO_OFFICIAL_URLS.business} target="_blank" rel="noopener noreferrer" className="hover:underline">
                business.sparoconnects.com
              </a>
              <Link href="/contact" className="font-bold text-zinc-950">
                Contact & Custom Brief →
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
