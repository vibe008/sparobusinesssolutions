"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Dumbbell,
  Flame,
  HeartPulse,
  ShoppingBag,
  Sparkles,
  Wifi,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview, futureIsoDays, nextDemoId} from "@/lib/demo-store";
import { trackDemoEvent } from "@/lib/analytics";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { GymPublicShell } from "@/components/gym/GymChrome";

const ZONES = [
  {
    badge: "Power Zone",
    title: "Calibrated Eleiko racks & deadlift platforms built for serious progression.",
    image: "/images/gym/power-zone.jpg",
  },
  {
    badge: "Cardio Engine",
    title: "Curved runners, SkiErgs, and assault bikes facing the sunlit glass bay.",
    image: "/images/gym/cardio-zone.jpg",
  },
  {
    badge: "Coaching Floor",
    title: "Small-group strength & barbell mechanics supervised by certified coaches.",
    image: "/images/gym/trainer-coaching.jpg",
  },
  {
    badge: "Mobility & Yoga",
    title: "Acoustic recovery studio for thoracic decompression and guided mobility.",
    image: "/images/yoga/hero-yoga.jpg",
  },
];

const TRANSFORMATIONS = [
  {
    name: "Kunal M.",
    duration: "16 Weeks • Strength + Nutrition",
    stat: "-11 kg Fat | +4.2 kg Lean Mass",
    quote: "Weekly check-ins and morning barbell classes kept me consistent despite shift work.",
  },
  {
    name: "Divya S.",
    duration: "12 Weeks • Turf Conditioning",
    stat: "First 5km under 27 min",
    quote: "No intimidating floor vibe — coaches scaled every workout cleanly around my knee.",
  },
  {
    name: "Prateek R.",
    duration: "24 Weeks • Powerlifting Block",
    stat: "Deadlift 90kg → 165kg",
    quote: "Having recovery physio on site stopped small niggles from derailing my streak.",
  },
];

// ======================== GYM HOME PAGE ========================
export function GymHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("gym", lead?.slug);
  const zoneRailRef = useRef<HTMLDivElement>(null);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [trialForm, setTrialForm] = useState({ name: "", phone: "", goal: "Strength & Conditioning" });
  const [trialBookedName, setTrialBookedName] = useState<string | null>(null);

  const brandName = lead?.businessName || "Forge Performance Club";
  const accent = lead?.brandColors.accent || "#C8FF3D";
  const accentText = lead?.brandColors.accentText || "#0C0D0F";

  const handleBookTrial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialForm.name.trim() || !trialForm.phone.trim()) return;
    const expiry = futureIsoDays(14);
    const id = nextDemoId("mem");

    store.setState((prev) => ({
      ...prev,
      members: [
        {
          id,
          name: trialForm.name.trim(),
          phone: trialForm.phone.trim(),
          planId: prev.plans[0]?.id || "plan-flex",
          status: "trial",
          joinDate: todayIso(),
          expiryDate: expiry,
          checkInsThisMonth: 0,
          pendingDueInr: 0,
          goal: `14-Day Trial (${trialForm.goal})`,
        },
        ...prev.members,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${trialForm.name.trim()} (${trialForm.phone.trim()})`,
          templateName: "14-Day Free Trial Pass",
          message: `Welcome to ${brandName}! Your 14-day trial pass (${trialForm.goal}) is active. Walk in anytime 6 AM–10 PM at ${lead?.location || "Bhopal"}.`,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, trialBooked: true },
    }));

    trackDemoEvent({
      event: "appointment_completed",
      industry: "gym",
      leadSlug: lead?.slug,
      feature: "gym_free_trial",
    });

    setTrialBookedName(trialForm.name.trim());
    setTrialForm({ name: "", phone: "", goal: "Strength & Conditioning" });
  };

  return (
    <GymPublicShell lead={lead} store={store}>
      {/* Asymmetric Full-Bleed Hero with 3-Card Telemetry Deck */}
      <section className="relative overflow-hidden rounded-[28px] bg-[#0C0D0F] p-6 text-white sm:p-10">
        <Image
          src="/images/gym/hero-gym.jpg"
          alt="Athletic gym floor"
          fill
          priority
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0D0F] via-[#0C0D0F]/80 to-transparent" />

        <div className="relative z-10 flex min-h-[540px] flex-col justify-between gap-10">
          <div className="max-w-2xl pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold backdrop-blur">
              <Flame className="h-3.5 w-3.5" style={{ color: accent }} />
              {lead?.location || "Arera Colony, Bhopal"} • {lead?.specialtyFocus || "Strength, Turf & Recovery"}
            </span>
            <h1 className="mt-5 font-gym-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Be healthier.
              <br />
              Be stronger.
              <br />
              <span style={{ color: accent }}>Be consistent.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
              {lead?.welcomeMessage ||
                "Calibrated barbell zones, small-group turf conditioning, and coaches who track your progression every week."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#trial-form"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition hover:scale-[1.02]"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Claim 14-Day Free Trial
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href={withLeadQuery("/gym/membership", lead?.slug)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Explore Memberships
              </Link>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-5 text-[#0C0D0F]">
              <p className="font-gym-display text-3xl font-extrabold">{store.state.members.length + 840}+</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                Active members training across Strength, Cardio, and PT cohorts in this session.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-300">
                Recovery Protocol
              </p>
              <p className="mt-2 text-sm font-semibold">
                Muscles adapt during deep sleep. Track check-ins, protein intake, and rest windows.
              </p>
            </div>
            <a
              href="#trial-form"
              className="flex flex-col justify-between rounded-2xl p-5 transition hover:brightness-95"
              style={{ backgroundColor: accent, color: accentText }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Instant Pass</span>
                <ArrowUpRight className="h-5 w-5" />
              </div>
              <div>
                <p className="font-gym-display text-xl font-extrabold">Get 14 days free</p>
                <p className="text-xs opacity-80">No card needed • Syncs to Gym Desk live</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Horizontal Zone Carousel */}
      <section className="grid items-center gap-6 py-6 lg:grid-cols-[0.85fr_1.45fr]">
        <div className="space-y-4 px-2">
          <span className="inline-block rounded-full border border-zinc-900 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
            Training Zones
          </span>
          <h2 className="font-gym-display text-3xl font-extrabold leading-tight tracking-tight">
            Built for heavy lifts, lung capacity, and zero wait times.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Four acoustically separated training zones allow beginners, athletes, and personal
            training clients to move smoothly even at 7 PM peak hours.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => zoneRailRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
              aria-label="Scroll zones left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => zoneRailRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
              aria-label="Scroll zones right"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 text-white hover:bg-zinc-800"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={zoneRailRef} className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {ZONES.map((zone) => (
            <div
              key={zone.badge}
              className="relative h-80 w-72 shrink-0 overflow-hidden rounded-3xl bg-zinc-900 text-white sm:w-80"
            >
              <Image src={zone.image} alt={zone.badge} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-zinc-950">
                {zone.badge}
              </span>
              <p className="absolute bottom-5 left-5 right-5 text-base font-semibold leading-snug">
                {zone.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Architectural Bento Facilities Grid */}
      <section className="grid gap-3 rounded-[28px] bg-[#14161A] p-4 text-white sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between rounded-2xl bg-[#1F2228] p-6">
          <Dumbbell className="h-8 w-8" style={{ color: accent }} />
          <p className="mt-6 text-sm font-medium leading-relaxed">
            Coaches with 5+ years of competitive & clinical strength experience.
          </p>
        </div>

        <div className="flex items-center justify-center rounded-2xl bg-gradient-to-b from-[#2B2E36] to-[#1A1C21] p-6 sm:row-span-2">
          <span className="font-gym-display text-8xl font-extrabold leading-none" style={{ color: accent }}>
            {lead?.monogram || "F"}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[#1F2228] p-6 text-center">
          <Wifi className="h-7 w-7 text-zinc-200" />
          <p className="text-sm font-semibold">High-Speed Club Wi-Fi & App Check-In</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[#1F2228] p-6 text-center">
          <Sparkles className="h-7 w-7" style={{ color: accent }} />
          <p className="text-sm font-semibold">Cedar Steam, Ice Recovery & Lockers</p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#1F2228] p-6">
          <HeartPulse className="h-8 w-8 text-emerald-400" />
          <p className="mt-6 text-sm font-medium leading-relaxed">
            InBody body-composition scans & sports physiotherapy desk on site.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#1F2228] p-6 sm:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Supplement & Gear Counter
            </span>
            <Link
              href={withLeadQuery("/gym/booking#store", lead?.slug)}
              className="inline-flex items-center gap-1 text-xs font-bold"
              style={{ color: accent }}
            >
              Visit Club Store <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-zinc-300">
            Lab-tested whey isolate, electrolytes, and club apparel — order online or bill straight
            to your member account.
          </p>
        </div>
      </section>

      {/* Trainers & Transformations */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-gym-display text-2xl font-extrabold">Coaching Roster</h2>
            <Link
              href={withLeadQuery("/gym/classes", lead?.slug)}
              className="text-xs font-bold underline"
            >
              See Class Timetable
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {store.state.trainers.map((tr) => (
              <div
                key={tr.id}
                className="flex items-center gap-4 rounded-2xl border border-zinc-100 bg-[#F7F6F2] p-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image src={tr.image} alt={tr.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold">{tr.name}</h3>
                    <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {tr.experienceYears} yrs • {tr.rating}★
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-zinc-700">{tr.specialty}</p>
                  <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">{tr.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <h2 className="font-gym-display text-2xl font-extrabold">Member Transformations</h2>
          <div className="mt-4 space-y-3">
            {TRANSFORMATIONS.map((item) => (
              <div key={item.name} className="rounded-2xl border border-zinc-100 bg-[#F7F6F2] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold">{item.name}</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                    {item.stat}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-500">{item.duration}</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-700">“{item.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volt Lime 14-Day Free Trial Booking (Live Synced to Dashboard) */}
      <section
        id="trial-form"
        className="grid gap-8 rounded-[28px] p-6 sm:p-10 lg:grid-cols-2"
        style={{ backgroundColor: accent, color: accentText }}
      >
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full border border-current/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              Live Public → Dashboard Sync
            </span>
            <h2 className="mt-4 font-gym-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Get 14 days free on the floor.
            </h2>
            <p className="mt-3 max-w-md text-sm opacity-85">
              Submitting this form creates an active 14-day trial pass inside{" "}
              <strong>{brandName}’s Management Dashboard</strong> and prepares your WhatsApp pass.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href={withLeadQuery("/gym/dashboard", lead?.slug)}
              className="rounded-full bg-[#0C0D0F] px-5 py-2.5 text-xs font-bold text-white"
            >
              Inspect Trial in Owner Software →
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 text-[#0C0D0F] shadow-lg sm:p-6">
          {trialBookedName ? (
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-extrabold">
                14-Day Trial Activated for {trialBookedName}!
              </h3>
              <p className="text-xs leading-relaxed text-zinc-600">
                Your trial profile is now queued inside <strong>/gym/dashboard → Members & Trials</strong>{" "}
                ready to be converted into a full membership.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  href={withLeadQuery("/gym/dashboard", lead?.slug)}
                  className="rounded-full bg-[#0C0D0F] px-4 py-2 text-xs font-bold text-white"
                >
                  Convert in Dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: trialBookedName,
                      templateName: "14-Day Free Trial Pass",
                      message: `Welcome to ${brandName}! Your 14-day pass is live. Walk in anytime 6 AM–10 PM at ${lead?.location || "Bhopal"}.`,
                    })
                  }
                  className="rounded-full border border-zinc-300 px-4 py-2 text-xs font-bold"
                >
                  Preview WhatsApp Pass
                </button>
                <button
                  type="button"
                  onClick={() => setTrialBookedName(null)}
                  className="text-xs font-semibold text-zinc-500 underline"
                >
                  Add Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookTrial} className="space-y-3">
              <h3 className="text-lg font-extrabold">Claim Your Free Trial Pass</h3>
              <input
                required
                value={trialForm.name}
                onChange={(e) => setTrialForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Full name"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-zinc-950 focus:outline-none"
              />
              <input
                required
                type="tel"
                value={trialForm.phone}
                onChange={(e) => setTrialForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="WhatsApp phone number"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-zinc-950 focus:outline-none"
              />
              <select
                value={trialForm.goal}
                onChange={(e) => setTrialForm((p) => ({ ...p, goal: e.target.value }))}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-zinc-950 focus:outline-none"
              >
                <option>Strength & Conditioning</option>
                <option>Fat Loss & Cardio Turf</option>
                <option>Personal Training Consultation</option>
                <option>Mobility & Group Classes</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0C0D0F] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-zinc-800"
              >
                Activate 14-Day Pass
              </button>
            </form>
          )}
        </div>
      </section>
    </GymPublicShell>
  );
}

// ======================== /gym/membership ========================
export function GymMembershipClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("gym", lead?.slug);
  const [selectedPlanId, setSelectedPlanId] = useState(store.state.plans[1]?.id || "plan-quarter");
  const [memberForm, setMemberForm] = useState({ name: "", phone: "", mode: "UPI" as "UPI" | "Card" | "Cash" });
  const [enrolledReceipt, setEnrolledReceipt] = useState<string | null>(null);
  const accent = lead?.brandColors.accent || "#C8FF3D";
  const accentText = lead?.brandColors.accentText || "#0C0D0F";

  const activeOffers = store.state.offers.filter((o) => o.active);
  const chosenPlan = store.state.plans.find((p) => p.id === selectedPlanId) || store.state.plans[0];

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosenPlan || !memberForm.name.trim() || !memberForm.phone.trim()) return;
    const expiry = futureIsoDays(chosenPlan.durationMonths * 30);
    const memberId = nextDemoId("mem");
    const invId = nextDemoId("INV-G");

    store.setState((prev) => ({
      ...prev,
      members: [
        {
          id: memberId,
          name: memberForm.name.trim(),
          phone: memberForm.phone.trim(),
          planId: chosenPlan.id,
          status: "active",
          joinDate: todayIso(),
          expiryDate: expiry,
          checkInsThisMonth: 1,
          pendingDueInr: 0,
          goal: `${chosenPlan.name} Online Registration`,
        },
        ...prev.members,
      ],
      invoices: [
        {
          id: invId,
          memberId,
          memberName: memberForm.name.trim(),
          item: chosenPlan.name,
          amountInr: chosenPlan.priceInr,
          paidInr: chosenPlan.priceInr,
          mode: memberForm.mode,
          status: "paid",
          date: todayIso(),
        },
        ...prev.invoices,
      ],
      journeyFlags: { ...prev.journeyFlags, memberConverted: true },
    }));

    trackDemoEvent({
      event: "membership_completed",
      industry: "gym",
      leadSlug: lead?.slug,
      feature: chosenPlan.name,
    });

    setEnrolledReceipt(`${invId} • ${memberForm.name.trim()} enrolled in ${chosenPlan.name}`);
    setMemberForm({ name: "", phone: "", mode: "UPI" });
  };

  return (
    <GymPublicShell lead={lead} store={store}>
      <section className="rounded-3xl bg-[#0C0D0F] p-7 text-white sm:p-10">
        <span className="font-mono-code text-xs uppercase tracking-widest" style={{ color: accent }}>
          Transparent Memberships
        </span>
        <h1 className="mt-2 font-gym-display text-3xl font-extrabold sm:text-5xl">
          Choose your cadence. Join online in 30 seconds.
        </h1>
        {activeOffers.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {activeOffers.map((offer) => (
              <span
                key={offer.id}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold"
              >
                Active Offer: <strong style={{ color: accent }}>{offer.code}</strong> — {offer.title} (
                {offer.discountLabel})
              </span>
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-5 md:grid-cols-3">
        {store.state.plans.map((plan) => {
          const selected = plan.id === selectedPlanId;
          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                selected ? "border-[#0C0D0F] bg-[#0C0D0F] text-white" : "border-zinc-200 bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs uppercase tracking-wider opacity-75">
                    {plan.durationMonths} Month{plan.durationMonths > 1 ? "s" : ""}
                  </span>
                  {plan.badge && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{ backgroundColor: accent, color: accentText }}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-gym-display text-2xl font-extrabold">{plan.name}</h2>
                <p className="mt-2 text-3xl font-extrabold">{formatInr(plan.priceInr)}</p>
                <ul className="mt-5 space-y-2 text-xs">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: selected ? accent : "#059669" }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className="mt-6 w-full rounded-full py-2.5 text-xs font-extrabold transition"
                style={
                  selected
                    ? { backgroundColor: accent, color: accentText }
                    : { backgroundColor: "#0C0D0F", color: "#FFFFFF" }
                }
              >
                {selected ? "Selected Plan" : "Select This Plan"}
              </button>
            </div>
          );
        })}
      </div>

      <section className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
        <h2 className="font-gym-display text-2xl font-extrabold">
          Instant Membership Registration (Demo Checkout)
        </h2>
        <p className="mt-1 text-xs text-zinc-600">
          Registers the member immediately and logs a simulated payment receipt in the Owner Dashboard.
        </p>

        {enrolledReceipt ? (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm font-bold text-emerald-900">{enrolledReceipt}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link
                href={withLeadQuery("/gym/dashboard", lead?.slug)}
                className="rounded-full bg-[#0C0D0F] px-4 py-2 text-xs font-bold text-white"
              >
                View Member & Invoice in Dashboard →
              </Link>
              <button
                type="button"
                onClick={() => setEnrolledReceipt(null)}
                className="text-xs font-semibold underline"
              >
                Register Another Member
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleJoin} className="mt-5 grid gap-3 sm:grid-cols-4">
            <input
              required
              value={memberForm.name}
              onChange={(e) => setMemberForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Member full name"
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm"
            />
            <input
              required
              type="tel"
              value={memberForm.phone}
              onChange={(e) => setMemberForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="WhatsApp number"
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm"
            />
            <select
              value={memberForm.mode}
              onChange={(e) => setMemberForm((p) => ({ ...p, mode: e.target.value as "UPI" | "Card" | "Cash" }))}
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm"
            >
              <option value="UPI">Demo UPI Payment</option>
              <option value="Card">Demo Card Payment</option>
              <option value="Cash">Pay Cash at Desk</option>
            </select>
            <button
              type="submit"
              className="rounded-full px-5 py-3 text-xs font-extrabold"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Join ({chosenPlan ? formatInr(chosenPlan.priceInr) : ""})
            </button>
          </form>
        )}
      </section>
    </GymPublicShell>
  );
}

// ======================== /gym/classes ========================
export function GymClassesClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("gym", lead?.slug);
  const [zoneFilter, setZoneFilter] = useState<string>("All");
  const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);
  const accent = lead?.brandColors.accent || "#C8FF3D";
  const accentText = lead?.brandColors.accentText || "#0C0D0F";

  const zones = ["All", "Power Zone", "Cardio Zone", "Combat & HIIT", "Mobility & Yoga"];
  const visibleClasses =
    zoneFilter === "All"
      ? store.state.classes
      : store.state.classes.filter((c) => c.zone === zoneFilter);

  const reserveSpot = (classId: string) => {
    if (bookedClassIds.includes(classId)) return;
    store.setState((prev) => ({
      ...prev,
      classes: prev.classes.map((c) =>
        c.id === classId && c.enrolledCount < c.capacity
          ? { ...c, enrolledCount: c.enrolledCount + 1 }
          : c
      ),
      journeyFlags: { ...prev.journeyFlags, trialBooked: true },
    }));
    setBookedClassIds((prev) => [...prev, classId]);
    trackDemoEvent({
      event: "appointment_completed",
      industry: "gym",
      leadSlug: lead?.slug,
      feature: `class_spot_${classId}`,
    });
  };

  return (
    <GymPublicShell lead={lead} store={store}>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-[#0C0D0F] p-7 text-white sm:p-10">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest" style={{ color: accent }}>
            Group Conditioning & Mechanics
          </span>
          <h1 className="mt-2 font-gym-display text-3xl font-extrabold sm:text-4xl">
            Weekly Workout Schedule
          </h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {zones.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZoneFilter(z)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                zoneFilter === z ? "bg-white text-[#0C0D0F]" : "bg-white/10 text-zinc-300 hover:bg-white/20"
              }`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleClasses.map((cls) => {
          const trainer = store.state.trainers.find((t) => t.id === cls.trainerId);
          const spotsLeft = Math.max(0, cls.capacity - cls.enrolledCount);
          const booked = bookedClassIds.includes(cls.id);
          return (
            <div
              key={cls.id}
              className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold text-zinc-700">
                    {cls.zone}
                  </span>
                  <span className="font-mono-code text-xs font-semibold text-zinc-500">
                    {cls.days} • {cls.scheduleTime}
                  </span>
                </div>
                <h2 className="mt-3 font-gym-display text-xl font-extrabold">{cls.title}</h2>
                <p className="mt-1 text-xs text-zinc-600">
                  Led by <strong>{trainer?.name || "Head Coach"}</strong> • {cls.durationMin} mins
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] font-semibold text-zinc-500">
                    <span>Spot Capacity</span>
                    <span>
                      {cls.enrolledCount}/{cls.capacity} booked ({spotsLeft} left)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className="h-full rounded-full bg-[#0C0D0F] transition-all"
                      style={{ width: `${Math.min(100, Math.round((cls.enrolledCount / cls.capacity) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={booked || spotsLeft === 0}
                onClick={() => reserveSpot(cls.id)}
                className="mt-5 rounded-full py-2.5 text-xs font-extrabold transition disabled:opacity-60"
                style={
                  booked
                    ? { backgroundColor: "#10B981", color: "#FFFFFF" }
                    : { backgroundColor: accent, color: accentText }
                }
              >
                {booked ? "Spot Reserved (Synced to Dashboard)" : spotsLeft === 0 ? "Batch Full" : "Reserve Free Class Spot"}
              </button>
            </div>
          );
        })}
      </div>
    </GymPublicShell>
  );
}

// ======================== /gym/booking (Trial + Supplements Store) ========================
export function GymBookingClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("gym", lead?.slug);
  const [ptForm, setPtForm] = useState({ name: "", phone: "", trainerId: store.state.trainers[0]?.id || "tr-arjun" });
  const [ptSuccess, setPtSuccess] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderCustomer, setOrderCustomer] = useState({ name: "", phone: "" });
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const accent = lead?.brandColors.accent || "#C8FF3D";
  const accentText = lead?.brandColors.accentText || "#0C0D0F";

  const addToCart = (id: string) => setCart((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const cartItems = store.state.products
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({ product: p, qty: cart[p.id] }));
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.priceInr * item.qty, 0);

  const submitPtBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ptForm.name.trim() || !ptForm.phone.trim()) return;
    const trainer = store.state.trainers.find((t) => t.id === ptForm.trainerId);
    store.setState((prev) => ({
      ...prev,
      members: [
        {
          id: nextDemoId("mem"),
          name: ptForm.name.trim(),
          phone: ptForm.phone.trim(),
          planId: prev.plans[0]?.id || "plan-flex",
          status: "trial",
          joinDate: todayIso(),
          expiryDate: futureIsoDays(14),
          checkInsThisMonth: 0,
          trainerId: ptForm.trainerId,
          pendingDueInr: 0,
          goal: `PT Intro with ${trainer?.name || "Coach"}`,
        },
        ...prev.members,
      ],
      journeyFlags: { ...prev.journeyFlags, trialBooked: true },
    }));
    setPtSuccess(true);
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || !orderCustomer.name.trim() || !orderCustomer.phone.trim()) return;
    const orderId = nextDemoId("ORD-G");
    store.setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        const qty = cart[p.id] || 0;
        return qty > 0 ? { ...p, stock: Math.max(0, p.stock - qty), soldCount: p.soldCount + qty } : p;
      }),
      orders: [
        {
          id: orderId,
          customerName: orderCustomer.name.trim(),
          phone: orderCustomer.phone.trim(),
          items: cartItems.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            qty: i.qty,
            priceInr: i.product.priceInr,
          })),
          totalInr: cartTotal,
          status: "placed",
          date: todayIso(),
        },
        ...prev.orders,
      ],
    }));
    setCart({});
    setOrderCustomer({ name: "", phone: "" });
    setOrderSuccess(`${orderId} placed (${formatInr(cartTotal)}) — stock & order synced to dashboard.`);
  };

  return (
    <GymPublicShell lead={lead} store={store}>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-[#0C0D0F] p-7 text-white">
          <span className="font-mono-code text-xs uppercase tracking-widest" style={{ color: accent }}>
            Personal Training & Trial
          </span>
          <h1 className="mt-2 font-gym-display text-3xl font-extrabold">
            Book a 1-on-1 Strength Assessment
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-300">
            Meet your assigned coach for posture mobility screening, InBody scan, and 14 days of
            unrestricted floor access.
          </p>

          {ptSuccess ? (
            <div className="mt-6 rounded-2xl bg-white/10 p-5">
              <p className="font-bold text-emerald-300">Trial & Trainer Slot Queued!</p>
              <p className="mt-1 text-xs text-zinc-200">
                Open the Management Dashboard to convert this prospect into a paying PT or annual member.
              </p>
              <Link
                href={withLeadQuery("/gym/dashboard", lead?.slug)}
                className="mt-4 inline-block rounded-full px-4 py-2 text-xs font-bold"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Open Gym Dashboard →
              </Link>
            </div>
          ) : (
            <form onSubmit={submitPtBooking} className="mt-6 space-y-3">
              <input
                required
                value={ptForm.name}
                onChange={(e) => setPtForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400"
              />
              <input
                required
                type="tel"
                value={ptForm.phone}
                onChange={(e) => setPtForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="Phone / WhatsApp number"
                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400"
              />
              <select
                value={ptForm.trainerId}
                onChange={(e) => setPtForm((p) => ({ ...p, trainerId: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-4 py-3 text-sm text-white"
              >
                {store.state.trainers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {t.specialty}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full rounded-full py-3 text-xs font-extrabold"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Confirm Assessment & 14-Day Trial
              </button>
            </form>
          )}
        </div>

        <div id="store" className="rounded-3xl border border-zinc-200 bg-white p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-gym-display text-2xl font-extrabold">Supplements & Merch</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold">
              <ShoppingBag className="h-3.5 w-3.5" />
              {cartItems.reduce((s, i) => s + i.qty, 0)} in bag
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {store.state.products.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center gap-4 rounded-2xl border border-zinc-100 bg-[#F7F6F2] p-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-zinc-900">
                  <Image src={prod.image} alt={prod.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold">{prod.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {formatInr(prod.priceInr)} • {prod.stock} left in desk stock
                  </p>
                </div>
                <button
                  type="button"
                  disabled={prod.stock <= 0}
                  onClick={() => addToCart(prod.id)}
                  className="rounded-full bg-[#0C0D0F] px-3.5 py-2 text-xs font-bold text-white hover:bg-zinc-800 disabled:opacity-40"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          {orderSuccess && (
            <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
              {orderSuccess}
            </div>
          )}

          {cartItems.length > 0 && (
            <form onSubmit={placeOrder} className="mt-5 space-y-2.5 border-t border-zinc-200 pt-4">
              <div className="flex justify-between text-sm font-bold">
                <span>Order Total</span>
                <span>{formatInr(cartTotal)}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  required
                  value={orderCustomer.name}
                  onChange={(e) => setOrderCustomer((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Pickup member name"
                  className="rounded-xl border border-zinc-200 px-3 py-2 text-xs"
                />
                <input
                  required
                  type="tel"
                  value={orderCustomer.phone}
                  onChange={(e) => setOrderCustomer((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone number"
                  className="rounded-xl border border-zinc-200 px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full py-2.5 text-xs font-extrabold"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Place Demo Club Pickup Order
              </button>
            </form>
          )}
        </div>
      </section>
    </GymPublicShell>
  );
}
