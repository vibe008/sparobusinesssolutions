"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Scissors, Sparkles } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { useWhatsAppPreview } from "@/lib/demo-store";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoEcosystemBand } from "@/components/shared/SparoEcosystemBand";

// ==================== 1. /salon — HAIR SALON & STYLING (CONTEMPORARY FASHION EDITORIAL) ====================
export function SalonExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [tier, setTier] = useState<"Senior Stylist" | "Creative Director">("Creative Director");
  const brand = lead?.businessName || "Maison Atelier Hair";

  const services = [
    { name: "Precision Architectural Cut & Blowout", senior: 1400, director: 2200, dur: "60 min" },
    { name: "Lived-In Dimensional Balayage + Gloss", senior: 5800, director: 8200, dur: "150 min" },
    { name: "Botanical Keratin & Bond Repair Ritual", senior: 4500, director: 6200, dur: "120 min" },
    { name: "Root Touch-Up + Ammonia-Free Shine", senior: 2400, director: 3400, dur: "75 min" },
  ];

  return (
    <div className="min-h-screen bg-white pb-24 text-[#121212]">
      <LeadBanner lead={lead} variant="dark" />
      <header className="border-b border-zinc-200 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Scissors className="h-5 w-5" />
            <span className="font-sparo-serif text-2xl tracking-tight">{brand}</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <a href="#sparo-options" className="hidden font-semibold underline sm:inline">
              Sparo Integration
            </a>
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brand} Reception`,
                  templateName: "Hair Appointment Enquiry",
                  message: `Hello ${brand}, I'd like to book a ${tier} haircut & consultation slot.`,
                })
              }
              className="rounded-full bg-[#121212] px-5 py-2 font-bold text-white"
            >
              Book Chair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-16 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              Contemporary Hair Editorial • {lead?.location || "Bhopal"}
            </span>
            <h1 className="mt-4 font-sparo-serif text-5xl leading-[0.98] tracking-tight sm:text-7xl">
              Sculpted cuts, <span className="italic text-zinc-500">luminous</span> color.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-600">
              {lead?.welcomeMessage ||
                "An unhurried hair studio balancing low-maintenance architectural cuts, custom glosses, and bond-building care — powered cleanly by Sparo Marketplace & POS."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#salon-menu" className="rounded-full bg-[#121212] px-6 py-3 text-xs font-bold text-white">
                Explore Service Menu
              </a>
              <Link href={`/contact?industry=salon${lead ? `&lead=${lead.slug}` : ""}`} className="rounded-full border border-zinc-900 px-6 py-3 text-xs font-bold">
                Customize for Your Salon
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE4DC]">
              <Image src="/images/beauty/salon.jpg" alt="Hair salon editorial styling" fill priority className="object-cover" />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden bg-[#EAE4DC]">
              <Image src="/images/beauty/beauty.jpg" alt="Glossy hair texture finish" fill className="object-cover" />
            </div>
          </div>
        </section>

        {/* Stylist Tier Menu */}
        <section id="salon-menu" className="rounded-3xl bg-[#F4F1EC] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-sparo-serif text-3xl">Curated Hair Menu (Sample Pricing)</h2>
              <p className="text-xs text-zinc-600">Switch stylist tier to preview customized rates.</p>
            </div>
            <div className="inline-flex rounded-full bg-white p-1 text-xs font-bold shadow-2xs">
              {(["Senior Stylist", "Creative Director"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  className={`rounded-full px-4 py-2 transition ${tier === t ? "bg-[#121212] text-white" : "text-zinc-600"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 divide-y divide-zinc-300/70">
            {services.map((s) => (
              <div key={s.name} className="flex flex-wrap items-center justify-between gap-2 py-4">
                <div>
                  <h3 className="text-base font-bold">{s.name}</h3>
                  <p className="text-xs text-zinc-500">{s.dur} • Consultation included</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono-code text-base font-bold">
                    ₹{(tier === "Creative Director" ? s.director : s.senior).toLocaleString("en-IN")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsAppPreview({
                        recipient: `${brand} Booking`,
                        templateName: "Salon Chair Request",
                        message: `Hi ${brand}, requesting ${s.name} with ${tier}.`,
                      })
                    }
                    className="rounded-full border border-zinc-900 px-4 py-1.5 text-xs font-bold hover:bg-zinc-900 hover:text-white"
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SparoEcosystemBand industryId="salon" industryName="Hair Salon" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="salon" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 2. /beauty — BEAUTY SALON & MAKEUP (LUXURY COSMETIC EDITORIAL) ====================
export function BeautyExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [occasion, setOccasion] = useState<"Bridal Couture" | "HD Reception" | "Editorial Glam">("Bridal Couture");
  const brand = lead?.businessName || "Noor Bridal & Beauty Studio";

  const packs = {
    "Bridal Couture": { price: "₹24,000 (Sample)", items: ["Pre-bridal glass skin prep", "Airbrush couture base + lash fitting", "Dupatta draping & touch-up kit"] },
    "HD Reception": { price: "₹14,500 (Sample)", items: ["Hydrating barrier primer", "Soft-focus HD makeup", "Sculpted waves or sleek bun styling"] },
    "Editorial Glam": { price: "₹7,500 (Sample)", items: ["Dewy luminous complexion", "Monochrome eye artistry", "Studio-lit hair finish"] },
  };
  const activePack = packs[occasion];

  return (
    <div className="min-h-screen bg-[#FCF9F5] pb-24 text-[#2D1B22]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#2D1B22]/10 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-clinic-serif text-2xl font-medium italic">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Bridal Desk`,
                templateName: "Makeup Trial Booking",
                message: `Hello ${brand}, I'd love to check availability for ${occasion} makeup.`,
              })
            }
            className="rounded-full bg-[#C07A6B] px-5 py-2 text-xs font-bold text-white"
          >
            Book Makeup Trial
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 rounded-[36px] bg-[#F5ECE8] p-7 sm:p-12 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C07A6B]">
              Bridal & Editorial Artistry
            </span>
            <h1 className="mt-4 font-clinic-serif text-4xl font-medium leading-[1.04] sm:text-6xl">
              Skin-first radiance, <span className="italic text-[#C07A6B]">timeless</span> portraiture.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5C444D]">
              {lead?.welcomeMessage ||
                "Thoughtful bridal beauty, soft-focus HD artistry, and pre-event skin preparation tailored for natural photography."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#bridal-builder" className="rounded-full bg-[#2D1B22] px-6 py-3 text-xs font-bold text-white">
                Explore Bridal Packages
              </a>
              <Link href={`/contact?industry=beauty${lead ? `&lead=${lead.slug}` : ""}`} className="rounded-full border border-[#2D1B22]/30 px-6 py-3 text-xs font-bold">
                Request Studio Website
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/4.3] overflow-hidden rounded-t-full rounded-b-3xl">
            <Image src="/images/beauty/beauty.jpg" alt="Editorial beauty portrait" fill priority className="object-cover" />
          </div>
        </section>

        <section id="bridal-builder" className="grid gap-8 rounded-3xl border border-[#2D1B22]/10 bg-white p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <h2 className="font-clinic-serif text-3xl">Occasion Package Selector (Sample)</h2>
            {(Object.keys(packs) as Array<keyof typeof packs>).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setOccasion(k)}
                className={`block w-full rounded-2xl border p-4 text-left text-xs transition ${
                  occasion === k ? "border-[#2D1B22] bg-[#2D1B22] text-white" : "border-zinc-200 bg-[#FCF9F5]"
                }`}
              >
                <span className="font-bold text-sm">{k}</span>
                <span className="mt-0.5 block opacity-80">{packs[k].price}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#F5ECE8] p-6">
            <div>
              <p className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#8B5246]">
                Included In {occasion}
              </p>
              <h3 className="mt-2 font-clinic-serif text-2xl">{activePack.price}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {activePack.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C07A6B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brand} Bridal Coordinator`,
                  templateName: `${occasion} Date Check`,
                  message: `Hello ${brand}, checking date availability for ${occasion} (${activePack.price}).`,
                })
              }
              className="mt-6 rounded-full bg-[#2D1B22] py-3 text-xs font-bold text-white"
            >
              Check Date Availability via WhatsApp
            </button>
          </div>
        </section>

        <SparoEcosystemBand industryId="beauty" industryName="Beauty Salon" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="beauty" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 3. /nails — NAIL STUDIO (EXPRESSIVE SWATCH STUDIO) ====================
export function NailsExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const shades = [
    { name: "Bordeaux Berry", finish: "High-Gloss Gel", hex: "#7B233C" },
    { name: "Milky Rosewater", finish: "Sheer BIAB Builder", hex: "#EBD5D8" },
    { name: "Espresso Tortoise", finish: "Chic Autumn Glaze", hex: "#4A2C23" },
    { name: "Champagne Chrome", finish: "Glazed Pearl Top", hex: "#DFCBB5" },
  ];
  const [selectedShade, setSelectedShade] = useState(shades[0]);
  const brand = lead?.businessName || "Vernis Nail Lounge";

  return (
    <div className="min-h-screen bg-[#FAF6F4] pb-24 text-[#2B181E]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#7B233C]/12 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-yoga-serif text-2xl font-medium">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Bar`,
                templateName: "Nail Appointment Request",
                message: `Hi ${brand}, I'd like to book ${selectedShade.name} (${selectedShade.finish}).`,
              })
            }
            className="rounded-full bg-[#7B233C] px-5 py-2 text-xs font-bold text-white"
          >
            Reserve Nail Bar
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F0D9DC] px-3 py-1 text-[11px] font-bold text-[#7B233C]">
              <Sparkles className="h-3.5 w-3.5" />
              BIAB • Gel Extensions • Botanical Pedicures
            </span>
            <h1 className="mt-4 font-yoga-serif text-5xl font-medium leading-[1.03] sm:text-6xl">
              Refined finishes, <span className="italic text-[#7B233C]">expressive</span> detail.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5C3D46]">
              {lead?.welcomeMessage ||
                "Hospital-autoclave tool sterilization, breathable Japanese gel systems, and custom nail artistry connected cleanly to Sparo booking & refill reminders."}
            </p>

            {/* Interactive Shade Selector */}
            <div className="mt-6 rounded-3xl border border-[#7B233C]/15 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B233C]">
                Preview Seasonal Shades (Interactive)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {shades.map((sh) => (
                  <button
                    key={sh.name}
                    type="button"
                    onClick={() => setSelectedShade(sh)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      selectedShade.name === sh.name ? "border-[#7B233C] bg-[#FAF6F4]" : "border-zinc-200"
                    }`}
                  >
                    <span className="h-4 w-4 rounded-full border border-black/15" style={{ backgroundColor: sh.hex }} />
                    <span>{sh.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FAF6F4] p-3 text-xs">
                <span>
                  Selected: <strong>{selectedShade.name}</strong> ({selectedShade.finish})
                </span>
                <span className="h-6 w-16 rounded-full border border-black/15" style={{ backgroundColor: selectedShade.hex }} />
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[36px]">
            <Image src="/images/beauty/nails.jpg" alt="Nail lounge studio" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="nails" industryName="Nail Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="nails" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 4. /lashes — EYEBROWS & LASHES (MINIMAL PRECISION) ====================
export function LashesExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [curl, setCurl] = useState<"C-Curl Natural" | "CC-Curl Lift" | "D-Curl Drama">("CC-Curl Lift");
  const [setType, setSetType] = useState<"Classic 1:1" | "Hybrid Wispy" | "Russian Volume">("Hybrid Wispy");
  const brand = lead?.businessName || "Arch & Flutter Studio";

  return (
    <div className="min-h-screen bg-white pb-24 text-[#1E1D1B]">
      <LeadBanner lead={lead} variant="dark" />
      <header className="border-b border-zinc-200 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-sparo-serif text-2xl">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Mapping Desk`,
                templateName: "Lash & Brow Consultation",
                message: `Hi ${brand}, I'd love to book ${setType} (${curl}) or Brow Lamination.`,
              })
            }
            className="rounded-full bg-[#1E1D1B] px-5 py-2 text-xs font-bold text-white"
          >
            Book Lash Mapping
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Precision Lash Extensions & Brow Architecture
            </p>
            <h1 className="mt-4 font-sparo-serif text-5xl leading-none sm:text-6xl">
              Featherlight symmetry, tailored to your eye shape.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {lead?.welcomeMessage ||
                "Custom eye-mapping, ultra-fine PBT fibers, and gentle brow lamination paired with automated 18-day infill scheduling on Sparo."}
            </p>

            {/* Lash Mapping Selector */}
            <div className="mt-6 space-y-4 border-t border-zinc-200 pt-6 text-xs">
              <div>
                <p className="mb-2 font-bold uppercase tracking-wider text-zinc-500">1. Choose Density</p>
                <div className="flex flex-wrap gap-2">
                  {(["Classic 1:1", "Hybrid Wispy", "Russian Volume"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSetType(s)}
                      className={`rounded-full px-4 py-2 font-semibold ${
                        setType === s ? "bg-[#1E1D1B] text-white" : "bg-[#F5F2ED]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-bold uppercase tracking-wider text-zinc-500">2. Choose Curl Profile</p>
                <div className="flex flex-wrap gap-2">
                  {(["C-Curl Natural", "CC-Curl Lift", "D-Curl Drama"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurl(c)}
                      className={`rounded-full px-4 py-2 font-semibold ${
                        curl === c ? "bg-[#1E1D1B] text-white" : "bg-[#F5F2ED]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F5F2ED] p-4">
                <span>
                  Custom Preview: <strong>{setType}</strong> in <strong>{curl}</strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: `${brand} Stylist`,
                      templateName: "Lash Specification",
                      message: `Hello ${brand}, please reserve a ${setType} (${curl}) appointment.`,
                    })
                  }
                  className="inline-flex items-center gap-1 font-bold underline"
                >
                  Book This Look <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/4.5] overflow-hidden bg-[#F5F2ED]">
            <Image src="/images/beauty/salon.jpg" alt="Precision lash and brow beauty" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="lashes" industryName="Lash & Brow Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="lashes" leadSlug={lead?.slug} />
    </div>
  );
}
