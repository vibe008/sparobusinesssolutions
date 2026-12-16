"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Activity, Check, ShieldCheck, Sparkles } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { useWhatsAppPreview } from "@/lib/demo-store";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoEcosystemBand } from "@/components/shared/SparoEcosystemBand";

// ==================== 5. /barber — BARBER SHOP (VINTAGE-MODERN BRASS & SLATE) ====================
export function BarberExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [ritual, setRitual] = useState("Executive Cut + Hot Towel Shave (₹1,100 Sample)");
  const brand = lead?.businessName || "Brass & Blade Barbers";

  return (
    <div className="min-h-screen bg-[#141816] pb-24 text-[#F5F1E8]">
      <LeadBanner lead={lead} variant="dark" />
      <header className="border-b border-[#C69749]/25 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-gym-display text-xl font-extrabold tracking-wider uppercase text-[#C69749]">
            {brand}
          </span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Chair Desk`,
                templateName: "Barber Chair Reservation",
                message: `Hi ${brand}, looking to reserve chair for: ${ritual}.`,
              })
            }
            className="rounded-full bg-[#C69749] px-5 py-2 text-xs font-extrabold text-[#141816]"
          >
            Claim Chair
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#C69749]">
              Master Cuts • Straight Razor • Beard Craft
            </span>
            <h1 className="mt-4 font-gym-display text-5xl font-extrabold leading-none sm:text-6xl">
              Sharp fades. <span className="text-[#C69749]">Hot towel</span> craft.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {lead?.welcomeMessage ||
                "Precision clippers, eucalyptus hot-towel straight-razor shaves, and effortless chair booking powered by Sparo Business."}
            </p>
            <div className="mt-6 space-y-2">
              {[
                "Signature Taper / Skin Fade (₹650 Sample)",
                "Executive Cut + Hot Towel Shave (₹1,100 Sample)",
                "Beard Sculpt + Charcoal Detox Mask (₹750 Sample)",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRitual(item)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold ${
                    ritual === item ? "border-[#C69749] bg-[#C69749]/15 text-[#F5F1E8]" : "border-white/10 bg-[#1D2320] text-zinc-300"
                  }`}
                >
                  <span>{item}</span>
                  {ritual === item && <Check className="h-4 w-4 text-[#C69749]" />}
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-[#C69749]/30">
            <Image src="/images/beauty/barber.jpg" alt="Master barber chair" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="barber" industryName="Barber Shop" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="barber" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 6. /tattoo — TATTOO & PIERCING (DARK ART GALLERY) ====================
export function TattooExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [style, setStyle] = useState<"Fine Line" | "Blackwork" | "Custom Realism">("Fine Line");
  const [placement, setPlacement] = useState("Forearm / Wrist (4–6 cm)");
  const brand = lead?.businessName || "Obsidian Ink Collective";

  return (
    <div className="min-h-screen bg-[#0A0A0C] pb-24 text-[#EAE6DF]">
      <LeadBanner lead={lead} variant="dark" />
      <header className="border-b border-white/10 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-gym-display text-lg font-extrabold tracking-widest uppercase">{brand}</span>
          <a href="#tattoo-brief" className="border border-white/30 px-4 py-2 font-mono-code text-[11px] uppercase hover:bg-white hover:text-black">
            Consult Artist
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[#D9534F]">
              Single-Use Needles • Autoclave Sterile Studio
            </span>
            <h1 className="mt-4 font-gym-display text-5xl font-extrabold leading-[0.98] sm:text-6xl">
              Bespoke ink & gallery-grade precision.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {lead?.welcomeMessage ||
                "Independent artists crafting fine-line botanicals, bold blackwork, and custom healed pieces — paired with deposit scheduling on Sparo."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(["Fine Line", "Blackwork", "Custom Realism"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStyle(s)}
                  className={`border px-4 py-2 font-mono-code text-xs uppercase ${
                    style === s ? "border-[#9E2A2B] bg-[#9E2A2B] text-white" : "border-white/20 text-zinc-300"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/4.2] overflow-hidden border border-white/15">
            <Image src="/images/beauty/tattoo.jpg" alt="Tattoo artist studio" fill priority className="object-cover" />
          </div>
        </section>

        <section id="tattoo-brief" className="grid gap-8 border border-white/15 bg-[#151519] p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="font-gym-display text-3xl font-bold">Submit Custom Piece Brief</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Selected Discipline: <strong className="text-white">{style}</strong> • Sterile piercing & healed touch-up included.
            </p>
          </div>
          <div className="space-y-3 text-xs">
            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value)}
              className="w-full border border-white/20 bg-[#0A0A0C] px-4 py-3 text-white"
            >
              <option>Forearm / Wrist (4–6 cm)</option>
              <option>Upper Arm / Half Sleeve</option>
              <option>Shoulder Blade / Spine</option>
              <option>Curated Ear / Nose Piercing</option>
            </select>
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brand} Studio Manager`,
                  templateName: "Tattoo Consultation Brief",
                  message: `Hello ${brand}, interested in a ${style} tattoo piece on ${placement}.`,
                })
              }
              className="w-full bg-[#9E2A2B] py-3 font-mono-code text-xs font-bold uppercase text-white"
            >
              Send Concept Brief on WhatsApp
            </button>
          </div>
        </section>

        <SparoEcosystemBand industryId="tattoo" industryName="Tattoo & Piercing Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="tattoo" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 7. /medspa — MEDSPA & CLINICAL AESTHETICS ====================
export function MedspaExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [concern, setConcern] = useState<"Glow & Hydration" | "Pigmentation & Laser" | "Skin Tightening">("Glow & Hydration");
  const protocols = {
    "Glow & Hydration": { title: "Medical HydraFacial MD + LED", sessions: "Monthly • Zero downtime" },
    "Pigmentation & Laser": { title: "Q-Switched Laser Toning Protocol", sessions: "4–6 sessions • MD supervised" },
    "Skin Tightening": { title: "Microneedling RF Collagen Lift", sessions: "3 sessions • Clinical grade" },
  };
  const brand = lead?.businessName || "Lumiere Clinical Aesthetics";

  return (
    <div className="min-h-screen bg-[#F7F9FB] pb-24 text-[#16222F]">
      <LeadBanner lead={lead} variant="light" />
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-clinic-serif text-2xl font-medium">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Aesthetics Desk`,
                templateName: "Medspa Skin Assessment",
                message: `Hello ${brand}, I'd like to schedule a clinical consultation for ${concern}.`,
              })
            }
            className="rounded-full bg-[#16222F] px-5 py-2 text-xs font-bold text-white"
          >
            Book Skin Consult
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#A98754] ring-1 ring-slate-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              MD-Led Aesthetic Science & Protocols
            </span>
            <h1 className="mt-4 font-clinic-serif text-5xl font-medium leading-[1.03]">
              Clinical precision for luminous, resilient skin.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lead?.welcomeMessage ||
                "FDA-cleared aesthetic protocols, transparent package milestones, and seamless appointment booking powered by Sparo."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(Object.keys(protocols) as Array<keyof typeof protocols>).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setConcern(c)}
                  className={`rounded-full px-4 py-2 text-xs font-bold ${
                    concern === c ? "bg-[#16222F] text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs">
              <p className="font-bold text-[#A98754]">Recommended Demo Protocol</p>
              <p className="mt-1 text-base font-semibold">{protocols[concern].title}</p>
              <p className="text-slate-500">{protocols[concern].sessions}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3.4] overflow-hidden rounded-3xl">
            <Image src="/images/beauty/medspa.jpg" alt="Medspa clinic treatment" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="medspa" industryName="Medspa" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="medspa" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 8. /physiotherapy — SPORTS REHAB & PHYSIO ====================
export function PhysiotherapyExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const zones = {
    "Spine & Posture": { focus: "Cervical decompression & lumbar core stabilization", plan: "6–10 Session Rehab (Sample)" },
    "Knee & ACL": { focus: "Patellar tracking, quad strength & return-to-run drills", plan: "8–12 Session Sports Plan (Sample)" },
    "Shoulder & Rotator": { focus: "Scapular mobility & dry-needling myofascial release", plan: "6 Session Recovery (Sample)" },
  };
  const [zone, setZone] = useState<keyof typeof zones>("Spine & Posture");
  const brand = lead?.businessName || "Kinetic Spine & Sports Rehab";

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-24 text-[#0F1E36]">
      <LeadBanner lead={lead} variant="light" />
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#0E8F7B]" />
            <span className="text-lg font-extrabold tracking-tight">{brand}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Assessment Desk`,
                templateName: "Physio Mobility Evaluation",
                message: `Hello ${brand}, booking a biomechanical evaluation for ${zone}.`,
              })
            }
            className="rounded-full bg-[#0E8F7B] px-5 py-2 text-xs font-bold text-white"
          >
            Book Mobility Screen
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0E8F7B] ring-1 ring-slate-200">
              <Sparkles className="h-3.5 w-3.5" />
              Evidence-Based Manual Therapy & Sports Rehab
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Restore pain-free movement. Return stronger.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lead?.welcomeMessage ||
                "Targeted manual therapy, ergonomic rehab, and measurable sports recovery tracking paired with Sparo session pack scheduling."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(Object.keys(zones) as Array<keyof typeof zones>).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZone(z)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${
                    zone === z ? "bg-[#0F1E36] text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 text-xs">
              <p className="font-bold text-[#0E8F7B]">{zones[zone].plan}</p>
              <p className="mt-1 text-sm font-semibold">{zones[zone].focus}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl">
            <Image src="/images/beauty/physio.jpg" alt="Physiotherapy sports assessment" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="physiotherapy" industryName="Physiotherapy Clinic" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="physiotherapy" leadSlug={lead?.slug} />
    </div>
  );
}
