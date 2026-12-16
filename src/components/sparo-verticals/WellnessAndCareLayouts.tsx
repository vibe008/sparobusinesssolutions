"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Droplets, Flame, Leaf, PawPrint, Sun } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import { useWhatsAppPreview } from "@/lib/demo-store";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoEcosystemBand } from "@/components/shared/SparoEcosystemBand";

// ==================== 9. /spa — DAY SPA & SAUNA (THERMAL HOSPITALITY) ====================
export function SpaExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [step, setStep] = useState(0);
  const circuit = [
    { title: "01. Nordic Cedar Sauna (80°C)", detail: "20 min dry heat opening peripheral circulation." },
    { title: "02. Cold Vitality Plunge (10°C)", detail: "90 sec contrast immersion resetting nervous tone." },
    { title: "03. Eucalyptus Steam Hammam", detail: "15 min mineral vapor clearing respiratory pathways." },
    { title: "04. Warm Tea & Stone Lounge", detail: "30 min unhurried rehydration in quiet linen robes." },
  ];
  const brand = lead?.businessName || "Vana Thermal Spa & Sauna";

  return (
    <div className="min-h-screen bg-[#F3ECE2] pb-24 text-[#3D2E25]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#3D2E25]/12 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-clinic-serif text-2xl font-medium">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Spa Concierge`,
                templateName: "Thermal Spa Pass",
                message: `Hello ${brand}, reserving a Thermal Sauna Circuit & Couple Ritual session.`,
              })
            }
            className="rounded-full bg-[#3D2E25] px-5 py-2 text-xs font-bold text-[#FAF7F2]"
          >
            Reserve Thermal Pass
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#7E917F]">
              <Flame className="h-3.5 w-3.5" />
              Sauna • Cold Plunge • Hydrotherapy
            </span>
            <h1 className="mt-4 font-clinic-serif text-5xl font-medium leading-[1.03]">
              Warm cedar, cold water, unhurried recovery.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5F4C40]">
              {lead?.welcomeMessage ||
                "Hospitality-grade thermal circuits, couple spa suites, and botanical body rituals synced cleanly with Sparo booking & memberships."}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {circuit.map((c, idx) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`rounded-2xl p-3 text-left text-xs transition ${
                    step === idx ? "bg-[#3D2E25] text-[#FAF7F2]" : "bg-white text-[#3D2E25]"
                  }`}
                >
                  <p className="font-bold">{c.title}</p>
                  <p className="mt-1 opacity-80">{c.detail}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl">
            <Image src="/images/beauty/spa.jpg" alt="Cedar sauna spa sanctuary" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="spa" industryName="Day Spa & Sauna" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="spa" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 10. /massage — MASSAGE & BODY THERAPY ====================
export function MassageExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [pressure, setPressure] = useState<"Light Relaxing" | "Medium Swedish" | "Deep Myofascial">("Medium Swedish");
  const [oil, setOil] = useState("Warm Vetiver & Cedar");
  const brand = lead?.businessName || "Bhoomi Bodywork & Therapy";

  return (
    <div className="min-h-screen bg-[#EFE7DC] pb-24 text-[#2E2219]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#2E2219]/12 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-yoga-serif text-2xl font-medium">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Therapy Desk`,
                templateName: "Bodywork Session Calibration",
                message: `Namaste ${brand}, requesting a 75-min session calibrated to ${pressure} pressure with ${oil}.`,
              })
            }
            className="rounded-full bg-[#677355] px-5 py-2 text-xs font-bold text-white"
          >
            Book Bodywork
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-[#FAF6F0] px-3 py-1 text-[11px] font-bold text-[#677355]">
              Deep Tissue • Balinese • Lymphatic
            </span>
            <h1 className="mt-4 font-yoga-serif text-5xl font-medium leading-[1.03]">
              Grounded touch calibrated to how your body feels today.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#544437]">
              {lead?.welcomeMessage ||
                "Warm river stones, natural botanical oils, and pressure-calibrated therapy rooms paired with Sparo pack management."}
            </p>
            <div className="mt-6 space-y-3 rounded-3xl bg-[#FAF6F0] p-5 text-xs">
              <div>
                <p className="mb-2 font-bold">Pressure Calibration</p>
                <div className="flex flex-wrap gap-1.5">
                  {(["Light Relaxing", "Medium Swedish", "Deep Myofascial"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPressure(p)}
                      className={`rounded-full px-3.5 py-1.5 font-bold ${
                        pressure === p ? "bg-[#2E2219] text-white" : "bg-white text-[#2E2219]"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-bold">Botanical Oil Blend</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Warm Vetiver & Cedar", "Lavender Chamomile", "Unscented Cold-Pressed Sesame"].map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setOil(o)}
                      className={`rounded-full px-3.5 py-1.5 font-semibold ${
                        oil === o ? "bg-[#677355] text-white" : "bg-white text-[#2E2219]"
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[32px]">
            <Image src="/images/beauty/massage.jpg" alt="Massage therapy studio" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="massage" industryName="Massage Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="massage" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 11. /wellness — HOLISTIC WELLNESS ====================
export function WellnessExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [modality, setModality] = useState("Integrative Breathwork & Nervous Reset");
  const brand = lead?.businessName || "Prakriti Integrative House";

  return (
    <div className="min-h-screen bg-[#F6F5F0] pb-24 text-[#1B3B2B]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#1B3B2B]/10 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-[#C97B36]" />
            <span className="font-yoga-serif text-2xl font-medium">{brand}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Intake Desk`,
                templateName: "Holistic Discovery Call",
                message: `Namaste ${brand}, interested in ${modality}.`,
              })
            }
            className="rounded-full bg-[#1B3B2B] px-5 py-2 text-xs font-bold text-white"
          >
            Book Discovery Session
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#C97B36]">
              Breathwork • Sound Healing • Lifestyle Nutrition
            </span>
            <h1 className="mt-4 font-yoga-serif text-5xl font-medium leading-[1.03]">
              Integrative care for energy, sleep, and mental clarity.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#4E6155]">
              {lead?.welcomeMessage ||
                "A calm multi-modality house blending Tibetan sound baths, breath coaching, and restorative lifestyle programs powered by Sparo."}
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2 text-xs">
              {[
                "Integrative Breathwork & Nervous Reset",
                "Singing Bowl Sound Therapy",
                "Ayurvedic Prakriti & Diet Consult",
                "Guided Somatic Stress Release",
              ].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModality(m)}
                  className={`rounded-2xl p-3.5 text-left font-bold ${
                    modality === m ? "bg-[#1B3B2B] text-white" : "bg-white text-[#1B3B2B]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl">
            <Image src="/images/yoga/wellness-props.jpg" alt="Holistic wellness sanctuary" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="wellness" industryName="Holistic Wellness Center" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="wellness" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 12. /waxing — WAXING & HAIR REMOVAL ====================
export function WaxingExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [areas, setAreas] = useState<string[]>(["Full Arms", "Underarms"]);
  const prices: Record<string, number> = {
    "Full Arms": 550,
    "Full Legs": 850,
    "Underarms": 250,
    "Upper Lip & Brow": 200,
    "Bikini Botanical": 1200,
  };
  const toggle = (a: string) => setAreas((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));
  const total = areas.reduce((s, a) => s + (prices[a] || 0), 0);
  const brand = lead?.businessName || "Silken Botanica Studio";

  return (
    <div className="min-h-screen bg-[#FDF8F5] pb-24 text-[#231F1E]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#B85A3A]/15 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-xl font-extrabold tracking-tight">{brand}</span>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Suite Desk`,
                templateName: "Waxing Session Request",
                message: `Hi ${brand}, booking ${areas.join(", ")} (Sample est: ₹${total}).`,
              })
            }
            className="rounded-full bg-[#B85A3A] px-5 py-2 text-xs font-bold text-white"
          >
            Reserve Smooth Suite
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7EAE2] px-3 py-1 text-[11px] font-bold text-[#B85A3A]">
              <Droplets className="h-3.5 w-3.5" />
              Zero Double-Dipping • Botanical Chamomile Wax
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Clean, gentle, <span className="text-[#B85A3A]">comfort-first</span> hair removal.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {lead?.welcomeMessage ||
                "Low-temperature stripless hard wax infused with chamomile and aloe for sensitive skin — backed by 4-week Sparo repeat scheduling."}
            </p>
            <div className="mt-6 rounded-3xl border border-[#B85A3A]/15 bg-white p-5 text-xs">
              <p className="font-bold">Select Areas for Instant Sample Estimate:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.keys(prices).map((a) => {
                  const on = areas.includes(a);
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => toggle(a)}
                      className={`rounded-full px-3.5 py-2 font-semibold ${
                        on ? "bg-[#B85A3A] text-white" : "bg-[#FDF8F5] ring-1 ring-[#B85A3A]/20"
                      }`}
                    >
                      {a} (₹{prices[a]})
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 font-bold text-sm">Sample Combo Total: ₹{total.toLocaleString("en-IN")}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl">
            <Image src="/images/beauty/medspa.jpg" alt="Clean waxing treatment suite" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="waxing" industryName="Waxing Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="waxing" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 13. /tanning — TANNING STUDIO ====================
export function TanningExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [depth, setDepth] = useState(2);
  const shades = [
    { label: "Light Sun-Kissed", tone: "#E8C39E", desc: "Subtle golden luminosity for everyday warmth." },
    { label: "Golden Coastal", tone: "#D39D6A", desc: "Balanced caramel radiance ideal for photoshoots." },
    { label: "Mediterranean Bronze", tone: "#B5733D", desc: "Rich sun-drenched olive bronze finish." },
    { label: "Deep Espresso Glow", tone: "#8C4E22", desc: "High-intensity custom airbrush finish." },
  ];
  const current = shades[depth];
  const brand = lead?.businessName || "Solis Bronze Bar";

  return (
    <div className="min-h-screen bg-[#FAF3E8] pb-24 text-[#221810]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#8C4E22]/15 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-[#8C4E22]" />
            <span className="font-yoga-serif text-2xl font-medium">{brand}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                recipient: `${brand} Booth Desk`,
                templateName: "Custom Airbrush Tan Booking",
                message: `Hello ${brand}, requesting a ${current.label} custom airbrush tan.`,
              })
            }
            className="rounded-full bg-[#8C4E22] px-5 py-2 text-xs font-bold text-white"
          >
            Book Glow Session
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-[#F2E5D2] px-3 py-1 text-[11px] font-bold text-[#8C4E22]">
              UV-Free Organic DHA • Zero Orange Undertones
            </span>
            <h1 className="mt-4 font-yoga-serif text-5xl font-medium leading-[1.03]">
              Sunlit radiance, custom blended for your undertone.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4533]">
              {lead?.welcomeMessage ||
                "2-hour express rinse formulas, botanical moisture sealants, and automated pre-tan exfoliation reminders on Sparo."}
            </p>
            <div className="mt-6 rounded-3xl bg-white p-5 text-xs shadow-2xs">
              <div className="flex justify-between font-bold">
                <span>Shade Depth Preview</span>
                <span className="text-[#8C4E22]">{current.label}</span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                aria-label="Tanning shade depth"
                className="mt-3 w-full accent-[#8C4E22]"
              />
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#FAF3E8] p-3">
                <span className="h-9 w-9 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: current.tone }} />
                <p>{current.desc}</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl">
            <Image src="/images/beauty/tanning.jpg" alt="Sun-kissed glow studio" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="tanning" industryName="Tanning Studio" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="tanning" leadSlug={lead?.slug} />
    </div>
  );
}

// ==================== 14. /pet-grooming — PET GROOMING SPA ====================
export function PetGroomingExperienceClient({ lead }: { lead: LeadCustomization | null }) {
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const sizes = {
    "Toy / Small (< 10 kg)": { bath: "₹950", full: "₹1,450", dur: "75 mins" },
    "Medium Coat (10–24 kg)": { bath: "₹1,250", full: "₹1,850", dur: "90 mins" },
    "Large / Double Coat (25+ kg)": { bath: "₹1,650", full: "₹2,450", dur: "120 mins" },
    "Calm Cat Spa": { bath: "₹1,100", full: "₹1,600", dur: "75 mins" },
  };
  const [coatSize, setCoatSize] = useState<keyof typeof sizes>("Medium Coat (10–24 kg)");
  const brand = lead?.businessName || "Velvet Coat Pet Spa";

  return (
    <div className="min-h-screen bg-[#FBF7F0] pb-24 font-yoga-sans text-[#204032]">
      <LeadBanner lead={lead} variant="warm" />
      <header className="border-b border-[#204032]/12 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <PawPrint className="h-5 w-5 text-[#D86E42]" />
            <span className="font-yoga-serif text-2xl font-medium">{brand}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href={withLeadQuery("/pet-shop", lead?.slug)} className="hidden text-xs font-bold underline sm:inline">
              Visit Pet Shop Demo →
            </Link>
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  recipient: `${brand} Spa Desk`,
                  templateName: "Grooming Appointment Request",
                  message: `Hi ${brand}, booking a Full Spa groom for ${coatSize}.`,
                })
              }
              className="rounded-full bg-[#204032] px-5 py-2 text-xs font-bold text-white"
            >
              Book Grooming
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#D86E42]">
              Cage-Free Suites • Oatmeal Botanical Shampoos
            </span>
            <h1 className="mt-4 font-yoga-serif text-5xl font-medium leading-[1.04]">
              Calm, <span className="italic text-[#D86E42]">fear-free</span> coat care for happy companions.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#4C5F4B]">
              {lead?.welcomeMessage ||
                "Quiet low-velocity dryers, gentle oatmeal baths, and vaccination-checked appointments managed seamlessly via Sparo."}
            </p>
            <div className="mt-6 rounded-3xl border border-[#204032]/12 bg-white p-5 text-xs">
              <p className="font-bold">Select Breed Size (Sample Packages):</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(Object.keys(sizes) as Array<keyof typeof sizes>).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setCoatSize(s)}
                    className={`rounded-xl px-3 py-2 text-left font-semibold ${
                      coatSize === s ? "bg-[#204032] text-white" : "bg-[#FBF7F0]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap justify-between gap-2 rounded-2xl bg-[#FBF7F0] p-3.5">
                <span>
                  Bath & Brush: <strong>{sizes[coatSize].bath}</strong> • Full Spa Cut: <strong>{sizes[coatSize].full}</strong>
                </span>
                <span className="text-[#D86E42] font-bold">{sizes[coatSize].dur}</span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-4 text-[11px] text-[#4C5F4B]">
                <li className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-[#D86E42]" /> Sanitized blades</li>
                <li className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-[#D86E42]" /> Warm paw balm</li>
              </ul>
            </div>
          </div>

          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[36px]">
            <Image src="/images/pets/grooming-hero.jpg" alt="Calm golden retriever grooming spa" fill priority className="object-cover" />
          </div>
        </section>

        <SparoEcosystemBand industryId="pet-grooming" industryName="Pet Grooming Salon" leadSlug={lead?.slug} />
      </main>
      <DemoNavigationBar industry="pet-grooming" leadSlug={lead?.slug} />
    </div>
  );
}
