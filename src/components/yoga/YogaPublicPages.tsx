"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  HeartHandshake,
  Moon,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  Sun,
  UserCheck,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  futureIsoDays,
  nextDemoId,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview,
} from "@/lib/demo-store";
import { trackDemoEvent } from "@/lib/analytics";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { YogaPublicShell } from "@/components/yoga/YogaChrome";
import type { YogaStyleName } from "@/lib/seed-data";

// ======================== /yoga HOME (HATHA, YIN, PRENATAL) ========================
export function YogaHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("yoga", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [inhale, setInhale] = useState(true);
  const [breathingActive, setBreathingActive] = useState(true);
  const [shiftTab, setShiftTab] = useState<"Morning" | "Evening">("Morning");
  const [styleFilter, setStyleFilter] = useState<"All" | YogaStyleName>("All");
  const [bookedBatchIds, setBookedBatchIds] = useState<string[]>([]);

  const [trialForm, setTrialForm] = useState({
    name: "",
    phone: "",
    preferredStyle: "Hatha Yoga" as YogaStyleName,
    preferredShift: "Morning" as "Morning" | "Evening",
    note: "",
  });
  const [trialSuccess, setTrialSuccess] = useState<{
    name: string;
    style: YogaStyleName;
    shift: string;
  } | null>(null);

  const brandName = lead?.businessName || "Prana Wellness Studio";
  const primary = lead?.brandColors.primary || "#1E3523";
  const accent = lead?.brandColors.accent || "#6B8E4E";

  useEffect(() => {
    if (!breathingActive) return;
    const timer = setInterval(() => setInhale((prev) => !prev), 4000);
    return () => clearInterval(timer);
  }, [breathingActive]);

  const selectStyleForTrial = (style: YogaStyleName) => {
    setTrialForm((prev) => ({
      ...prev,
      preferredStyle: style,
      preferredShift: style === "Yin Yoga" ? "Evening" : "Morning",
    }));
    const target = document.getElementById("trial-booking");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookTrial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialForm.name.trim() || !trialForm.phone.trim()) return;

    const stuId = nextDemoId("ystu");
    const defaultPlanId =
      trialForm.preferredStyle === "Prenatal Yoga" ? "yplan-prenatal" : "yplan-month";
    const waMsg = `Namaste ${trialForm.name.trim()}, your complimentary ${trialForm.preferredStyle} (${trialForm.preferredShift} batch) trial class at ${brandName} is confirmed! Sample studio mats & bolsters are ready for you.`;

    store.setState((prev) => ({
      ...prev,
      students: [
        {
          id: stuId,
          name: trialForm.name.trim(),
          phone: trialForm.phone.trim(),
          preferredStyle: trialForm.preferredStyle,
          preferredShift: trialForm.preferredShift,
          planId: defaultPlanId,
          status: "trial",
          joinDate: todayIso(),
          renewalDate: futureIsoDays(7),
          classesAttended: 0,
          focusGoal: `${trialForm.preferredStyle}${trialForm.note ? ` — ${trialForm.note}` : ""}`,
          progressNote: "Trial enquiry submitted from personalized studio website.",
          source: "Website Trial Form",
        },
        ...prev.students,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${trialForm.name.trim()} (${trialForm.phone.trim()})`,
          templateName: `${trialForm.preferredStyle} Trial Confirmation`,
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, trialOrBatchBooked: true },
    }));

    trackDemoEvent({
      event: "appointment_completed",
      industry: "yoga",
      leadSlug: lead?.slug,
      feature: `trial_${trialForm.preferredStyle}`,
    });

    setTrialSuccess({
      name: trialForm.name.trim(),
      style: trialForm.preferredStyle,
      shift: trialForm.preferredShift,
    });
    setTrialForm((prev) => ({ ...prev, name: "", phone: "", note: "" }));
  };

  const reserveTimetableBatch = (batchId: string) => {
    if (bookedBatchIds.includes(batchId)) return;
    const batch = store.state.batches.find((b) => b.id === batchId);
    if (!batch || batch.bookedCount >= batch.capacity) return;

    store.setState((prev) => ({
      ...prev,
      batches: prev.batches.map((b) =>
        b.id === batchId ? { ...b, bookedCount: b.bookedCount + 1 } : b
      ),
      students: [
        {
          id: nextDemoId("ystu"),
          name: "WhatsApp Preview Guest",
          phone: "+91 98XXX 00000",
          preferredStyle: batch.style,
          preferredShift: batch.shift,
          planId: batch.style === "Prenatal Yoga" ? "yplan-prenatal" : "yplan-month",
          status: "trial",
          joinDate: todayIso(),
          renewalDate: futureIsoDays(7),
          classesAttended: 0,
          focusGoal: `${batch.title} (${batch.time})`,
          progressNote: "Reserved mat straight from sample batch schedule.",
          source: "Timetable Booking",
        },
        ...prev.students,
      ],
      journeyFlags: { ...prev.journeyFlags, trialOrBatchBooked: true },
    }));
    setBookedBatchIds((prev) => [...prev, batchId]);
  };

  const visibleBatches = store.state.batches.filter(
    (b) => b.shift === shiftTab && (styleFilter === "All" || b.style === styleFilter)
  );

  return (
    <YogaPublicShell lead={lead} store={store}>
      {/* ==================== ORGANIC HERO (VITARA + SOLUN INSPIRED) ==================== */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1E3523]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3F5D2B] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
            Hatha Yoga • Yin Yoga • Prenatal Yoga
          </span>

          <h1 className="mt-5 font-yoga-serif text-4xl font-medium leading-[1.04] tracking-tight text-[#1E3523] sm:text-6xl">
            Find Balance.
            <br />
            Feel Grounded.
            <br />
            <span className="italic" style={{ color: accent }}>
              Live Mindfully.
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4C5F4B] sm:text-base">
            {lead?.welcomeMessage ||
              "Thoughtfully paced Hatha, Yin, and Prenatal Yoga classes designed to restore posture, soften nervous-system tension, and support expecting mothers in Bhopal."}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#yoga-styles"
              className="inline-flex items-center gap-1.5 rounded-full px-6 py-3.5 text-xs font-bold text-[#FAF8F2] shadow-sm transition hover:-translate-y-0.5 sm:text-sm"
              style={{ backgroundColor: primary }}
            >
              Explore Yoga Styles
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href="#trial-booking"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3523]/30 bg-white px-6 py-3.5 text-xs font-bold text-[#1E3523] transition hover:bg-[#F3EFE6] sm:text-sm"
            >
              Book Free Trial Class
            </a>
          </div>

          {/* 3 Clean Micro-Pillars matching Reference 1 */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#1E3523]/10 pt-6 sm:gap-5">
            {[
              {
                icon: <UserCheck className="h-4 w-4" />,
                title: "Guided Practice",
                sub: "Certified Hatha, Yin & Prenatal care",
              },
              {
                icon: <HeartHandshake className="h-4 w-4" />,
                title: "Holistic Approach",
                sub: "Breath, alignment & recovery",
              },
              {
                icon: <Calendar className="h-4 w-4" />,
                title: "Flexible Batches",
                sub: "Morning & evening sessions",
              },
            ].map((item) => (
              <div key={item.title} className="space-y-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAE3D5] text-[#1E3523]">
                  {item.icon}
                </div>
                <p className="text-xs font-bold text-[#1E3523]">{item.title}</p>
                <p className="text-[11px] leading-snug text-[#5A6E58]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Organic Fluid Masked Photography + Sample Metric Card */}
        <div className="relative mx-auto w-full max-w-lg pb-8 sm:pb-10">
          {/* Decorative Sage Dot Matrix */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-2 grid grid-cols-4 gap-2 opacity-40"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#6B8E4E]" />
            ))}
          </div>

          <div
            className="relative aspect-[1.05] w-full overflow-hidden bg-[#E8E2D4] shadow-xl"
            style={{
              borderRadius: "46% 54% 48% 52% / 55% 43% 57% 45%",
            }}
          >
            <Image
              src="/images/yoga/hatha-hero.jpg"
              alt="Hatha yoga practice in sunlit studio"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Floating Sample Studio Snapshot Bar */}
          <div className="relative z-10 mx-2 -mt-10 rounded-2xl border border-[#1E3523]/10 bg-white/95 p-4 shadow-lg backdrop-blur sm:mx-6">
            <div className="flex items-center justify-between border-b border-[#1E3523]/10 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#5A6E58]">
              <span>Studio Preview • Bhopal</span>
              <span className="rounded-full bg-[#F3EFE6] px-2 py-0.5 text-[#3F5D2B]">
                Sample Figures
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="font-yoga-serif text-lg font-semibold sm:text-xl">3 Styles</p>
                <p className="text-[10px] text-[#5A6E58]">Hatha • Yin • Prenatal</p>
              </div>
              <div>
                <p className="font-yoga-serif text-lg font-semibold sm:text-xl">8–14</p>
                <p className="text-[10px] text-[#5A6E58]">Mats Per Batch (Sample)</p>
              </div>
              <div>
                <p className="font-yoga-serif text-lg font-semibold sm:text-xl">AM / PM</p>
                <p className="text-[10px] text-[#5A6E58]">Studio & Online</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== DEDICATED 3 YOGA STYLES SHOWCASE ==================== */}
      <section id="yoga-styles" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#6B8E4E]">
              Confirmed Studio Offerings
            </span>
            <h2 className="mt-2 font-yoga-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Three specialized practices, each paced with care.
            </h2>
          </div>
          <Link
            href={withLeadQuery("/yoga/classes", lead?.slug)}
            className="text-xs font-bold text-[#1E3523] underline decoration-[#6B8E4E] underline-offset-4"
          >
            Compare All Class Details →
          </Link>
        </div>

        <div className="space-y-6">
          {store.state.styles.map((style, idx) => {
            const reverse = idx % 2 === 1;
            const styleBatches = store.state.batches.filter((b) => b.style === style.name);
            return (
              <article
                key={style.id}
                className="overflow-hidden rounded-[28px] border border-[#1E3523]/10 bg-white shadow-xs"
              >
                <div className={`grid items-stretch lg:grid-cols-2`}>
                  <div className={`relative min-h-[260px] sm:min-h-[340px] ${reverse ? "lg:order-2" : ""}`}>
                    <Image
                      src={style.image}
                      alt={style.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#FAF8F2]/95 px-3 py-1 text-[11px] font-bold text-[#1E3523] shadow-xs">
                        0{idx + 1} • {style.name}
                      </span>
                      <span className="rounded-full bg-[#1E3523]/85 px-3 py-1 text-[11px] font-semibold text-white">
                        {style.durationMin} Mins
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#6B8E4E]">
                        {style.sanskritOrSubtitle}
                      </p>
                      <h3 className="mt-1.5 font-yoga-serif text-2xl font-medium sm:text-3xl">
                        {style.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#5A6E58]">
                        {style.level} • {style.pace}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#4C5F4B]">{style.summary}</p>

                      <div className="mt-5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E3523]">
                          Key Benefits
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#4C5F4B]">
                          {style.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B8E4E]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 rounded-2xl bg-[#FAF8F2] p-3.5 text-xs">
                        <p className="font-semibold text-[#1E3523]">Best suited for: {style.idealFor}</p>
                        <p className="mt-1 text-[11px] text-[#5A6E58]">
                          {style.sampleScheduleNote} •{" "}
                          <span className="font-medium underline decoration-dotted">
                            Sample timings editable
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3523]/10 pt-4">
                      <span className="text-[11px] font-semibold text-[#5A6E58]">
                        {styleBatches.length} sample batches weekly
                      </span>
                      <button
                        type="button"
                        onClick={() => selectStyleForTrial(style.name)}
                        className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-[#FAF8F2] transition hover:opacity-95"
                        style={{ backgroundColor: primary }}
                      >
                        Book {style.name} Trial
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================== INTERACTIVE BREATH PACER ==================== */}
      <section className="relative overflow-hidden rounded-[32px] bg-[#1E3523] p-6 text-[#FAF8F2] sm:p-10">
        <Image
          src="/images/yoga/meditation.jpg"
          alt="Quiet breathwork setting"
          fill
          className="object-cover opacity-20"
        />
        <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#B9D49D]">
              Pranayama Pause
            </span>
            <h2 className="mt-2 font-yoga-serif text-3xl font-medium sm:text-4xl">
              Let your breath soften the body before stepping on the mat.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D8E2DA]">
              Follow this 4-second rhythm: inhale as the circle opens, exhale slowly as it settles.
              Every Hatha, Yin, and Prenatal session begins here.
            </p>
            <button
              type="button"
              onClick={() => setBreathingActive((p) => !p)}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              {breathingActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {breathingActive ? "Pause Pacer" : "Resume Pacer"}
            </button>
          </div>

          <div className="flex justify-center">
            <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <div
                className={`absolute inset-0 rounded-full transition-transform duration-[4000ms] ease-in-out ${
                  breathingActive ? "animate-breathe-orb" : ""
                }`}
                style={{
                  background: "radial-gradient(circle, #D8E6C3, #6B8E4E 65%, #3F5D2B)",
                  boxShadow: "0 0 65px rgba(107,142,78,0.45)",
                }}
              />
              <div className="absolute -inset-4 rounded-full border border-white/25" />
              <span className="relative z-10 font-yoga-serif text-2xl italic text-white">
                {breathingActive ? (inhale ? "Breathe in" : "Breathe out") : "Paused"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MORNING & EVENING SAMPLE TIMETABLE ==================== */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EAE3D5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#3F5D2B]">
                Sample Batch Schedule
              </span>
              <span className="text-[11px] text-[#5A6E58]">Editable in Dashboard</span>
            </div>
            <h2 className="mt-2 font-yoga-serif text-3xl font-medium sm:text-4xl">
              Morning & Evening Batches
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-[#1E3523]/15 bg-white p-1">
              {(["Morning", "Evening"] as const).map((shift) => (
                <button
                  key={shift}
                  type="button"
                  onClick={() => setShiftTab(shift)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    shiftTab === shift ? "bg-[#1E3523] text-[#FAF8F2]" : "text-[#5A6E58]"
                  }`}
                >
                  {shift === "Morning" ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                  {shift}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Style Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Hatha Yoga", "Yin Yoga", "Prenatal Yoga"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStyleFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                styleFilter === st
                  ? "bg-[#6B8E4E] text-white"
                  : "bg-white text-[#5A6E58] ring-1 ring-[#1E3523]/10"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleBatches.map((batch) => {
            const teacher = store.state.instructors.find((i) => i.id === batch.instructorId);
            const left = Math.max(0, batch.capacity - batch.bookedCount);
            const booked = bookedBatchIds.includes(batch.id);
            return (
              <div
                key={batch.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1E3523]/10 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                  <div className="min-w-[92px]">
                    <span className="font-yoga-serif text-xl font-medium text-[#1E3523]">
                      {batch.time}
                    </span>
                    <span className="block text-[11px] font-medium text-[#5A6E58]">{batch.days}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[10px] font-bold text-[#3F5D2B]">
                        {batch.style}
                      </span>
                      <span className="text-[11px] font-semibold text-[#5A6E58]">
                        {batch.mode} • {left} mats open
                      </span>
                    </div>
                    <h3 className="mt-1 font-yoga-serif text-lg font-medium">{batch.title}</h3>
                    <p className="text-xs text-[#5A6E58]">
                      {batch.description} • {teacher?.name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={booked || left === 0}
                  onClick={() => reserveTimetableBatch(batch.id)}
                  className="shrink-0 rounded-full px-5 py-2.5 text-xs font-bold text-white transition disabled:bg-emerald-700"
                  style={{ backgroundColor: booked ? "#15803D" : primary }}
                >
                  {booked ? "Mat Reserved ✓" : left === 0 ? "Full" : "Reserve Mat"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== INSTRUCTORS (SAMPLE PROFILES) & PLANS PREVIEW ==================== */}
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-[#1E3523]/10 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="rounded-full bg-[#EAE3D5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#3F5D2B]">
                Sample Instructor Profiles
              </span>
              <h2 className="mt-1.5 font-yoga-serif text-2xl font-medium">
                Dedicated Teachers by Discipline
              </h2>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {store.state.instructors.map((ins) => (
              <div key={ins.id} className="rounded-2xl bg-[#FAF8F2] p-3.5">
                <div className="relative h-40 w-full overflow-hidden rounded-xl">
                  <Image src={ins.image} alt={ins.name} fill className="object-cover" />
                </div>
                <span className="mt-3 inline-block rounded-full bg-[#EAE3D5] px-2.5 py-0.5 text-[10px] font-bold text-[#3F5D2B]">
                  {ins.specialty}
                </span>
                <h3 className="mt-1.5 font-yoga-serif text-base font-semibold">{ins.name}</h3>
                <p className="text-[11px] font-medium text-[#6B8E4E]">{ins.lineage}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5A6E58]">{ins.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[28px] bg-[#EAE3D5] p-6">
          <div>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#3F5D2B]">
              Sample Plans & Offers
            </span>
            <h2 className="mt-2 font-yoga-serif text-2xl font-medium">
              Flexible Plans & Studio Props
            </h2>
            <p className="mt-1 text-xs text-[#4C5F4B]">
              Sample monthly, pack, and prenatal memberships shown below — customizable to your
              studio pricing.
            </p>
            <div className="mt-4 space-y-2.5">
              {store.state.plans.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl bg-white p-3 text-xs">
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="text-[11px] text-[#5A6E58]">{p.classesIncluded}</p>
                  </div>
                  <span className="font-bold text-[#1E3523]">{formatInr(p.priceInr)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={withLeadQuery("/yoga/membership", lead?.slug)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1E3523] px-4 py-3 text-xs font-bold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Plans & Props
            </Link>
            <Link
              href={withLeadQuery("/yoga/dashboard", lead?.slug)}
              className="inline-flex flex-1 items-center justify-center rounded-full border border-[#1E3523]/30 bg-white px-4 py-3 text-xs font-bold text-[#1E3523]"
            >
              Owner Software →
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CONNECTED TRIAL BOOKING FORM ==================== */}
      <section
        id="trial-booking"
        className="rounded-[32px] border border-[#1E3523]/12 bg-[#EAE3D5] p-6 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3F5D2B]">
                Live Website → Dashboard Sync
              </span>
              <h2 className="mt-3 font-yoga-serif text-3xl font-medium sm:text-4xl">
                Book a complimentary trial class.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4C5F4B]">
                Choose Hatha, Yin, or Prenatal Yoga below. Submitting immediately logs your trial
                enquiry inside the <strong>Studio Management Dashboard</strong> and prepares a
                WhatsApp confirmation preview.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-[#4C5F4B]">
              <Clock className="h-4 w-4 text-[#3F5D2B]" />
              <span>Mats, cork blocks & organic bolsters provided at studio (Sample Policy)</span>
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-5 shadow-md sm:p-7">
            {trialSuccess ? (
              <div className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-yoga-serif text-2xl font-medium">
                  Namaste {trialSuccess.name}, your {trialSuccess.style} trial is logged!
                </h3>
                <p className="text-xs leading-relaxed text-[#4C5F4B]">
                  Preferred shift: <strong>{trialSuccess.shift}</strong>. Now open the Management
                  Software to view this enquiry, convert it to a paid plan, mark attendance, and
                  send automated WhatsApp reminders.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href={withLeadQuery("/yoga/dashboard", lead?.slug)}
                    className="rounded-full bg-[#1E3523] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Open Management Software →
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsAppPreview({
                        recipient: trialSuccess.name,
                        templateName: `${trialSuccess.style} Trial Confirmation`,
                        message: `Namaste ${trialSuccess.name}, your complimentary ${trialSuccess.style} (${trialSuccess.shift}) session at ${brandName} is reserved!`,
                      })
                    }
                    className="rounded-full border border-[#1E3523]/25 px-4 py-2.5 text-xs font-bold"
                  >
                    Preview WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrialSuccess(null)}
                    className="text-xs font-semibold text-[#5A6E58] underline"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookTrial} className="space-y-3.5">
                <h3 className="font-yoga-serif text-xl font-medium">
                  Select Your Practice & Reserve a Mat
                </h3>

                {/* Quick Style Pills */}
                <div className="grid grid-cols-3 gap-1.5">
                  {(["Hatha Yoga", "Yin Yoga", "Prenatal Yoga"] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setTrialForm((p) => ({ ...p, preferredStyle: style }))}
                      className={`rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                        trialForm.preferredStyle === style
                          ? "bg-[#1E3523] text-white"
                          : "bg-[#FAF8F2] text-[#4C5F4B] ring-1 ring-[#1E3523]/10"
                      }`}
                    >
                      {style.replace(" Yoga", "")}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    value={trialForm.name}
                    onChange={(e) => setTrialForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm focus:border-[#1E3523] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={trialForm.phone}
                    onChange={(e) => setTrialForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="WhatsApp number"
                    className="w-full rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm focus:border-[#1E3523] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={trialForm.preferredShift}
                    onChange={(e) =>
                      setTrialForm((p) => ({
                        ...p,
                        preferredShift: e.target.value as "Morning" | "Evening",
                      }))
                    }
                    className="w-full rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm"
                  >
                    <option value="Morning">Morning Batch (Sample)</option>
                    <option value="Evening">Evening Batch (Sample)</option>
                  </select>
                  <input
                    value={trialForm.note}
                    onChange={(e) => setTrialForm((p) => ({ ...p, note: e.target.value }))}
                    placeholder="Trimester / goal / injuries (optional)"
                    className="w-full rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full py-3.5 text-sm font-bold text-[#FAF8F2] transition hover:opacity-95"
                  style={{ backgroundColor: primary }}
                >
                  Confirm {trialForm.preferredStyle} Free Trial
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </YogaPublicShell>
  );
}

// ======================== /yoga/classes (3 Styles + Workshops + Corporate) ========================
export function YogaClassesClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("yoga", lead?.slug);
  const [retreatJoined, setRetreatJoined] = useState<string[]>([]);
  const [corpForm, setCorpForm] = useState({ company: "", contact: "", phone: "", size: "15–30 employees" });
  const [corpDone, setCorpDone] = useState(false);

  const registerRetreat = (id: string) => {
    if (retreatJoined.includes(id)) return;
    store.setState((prev) => ({
      ...prev,
      retreats: prev.retreats.map((r) =>
        r.id === id && r.seatsLeft > 0
          ? { ...r, seatsLeft: r.seatsLeft - 1, registeredNames: [...r.registeredNames, "Demo Guest"] }
          : r
      ),
    }));
    setRetreatJoined((p) => [...p, id]);
  };

  const submitCorp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpForm.company.trim() || !corpForm.phone.trim()) return;
    store.setState((prev) => ({
      ...prev,
      corporateEnquiries: [
        {
          id: nextDemoId("corp"),
          companyName: corpForm.company.trim(),
          contactName: corpForm.contact.trim() || "HR Desk",
          phone: corpForm.phone.trim(),
          teamSize: corpForm.size,
          preference: "Weekly workplace Hatha & Yin session",
          status: "new",
          date: todayIso(),
        },
        ...prev.corporateEnquiries,
      ],
    }));
    setCorpDone(true);
    setCorpForm({ company: "", contact: "", phone: "", size: "15–30 employees" });
  };

  return (
    <YogaPublicShell lead={lead} store={store}>
      <div className="border-b border-[#1E3523]/12 pb-6">
        <p className="font-mono-code text-xs uppercase tracking-widest text-[#6B8E4E]">
          Hatha • Yin • Prenatal Programs
        </p>
        <h1 className="mt-2 font-yoga-serif text-4xl font-medium">Yoga Styles, Workshops & Corporate Wellness</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {store.state.styles.map((st) => (
          <div key={st.id} className="flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#1E3523]/10 bg-white">
            <div>
              <div className="relative h-48 w-full">
                <Image src={st.image} alt={st.name} fill className="object-cover" />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase text-[#6B8E4E]">
                  {st.durationMin} mins • {st.pace}
                </span>
                <h2 className="mt-1 font-yoga-serif text-2xl font-medium">{st.name}</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4C5F4B]">{st.summary}</p>
                <ul className="mt-3 space-y-1 text-xs text-[#4C5F4B]">
                  {st.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B8E4E]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="border-t border-[#1E3523]/10 p-4">
              <Link
                href={withLeadQuery("/yoga#trial-booking", lead?.slug)}
                className="block rounded-full bg-[#1E3523] py-2.5 text-center text-xs font-bold text-white"
              >
                Book {st.name} Trial →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {store.state.retreats.map((ret) => {
          const joined = retreatJoined.includes(ret.id);
          return (
            <div key={ret.id} className="flex flex-col justify-between rounded-[28px] border border-[#1E3523]/10 bg-white p-6">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#6B8E4E]">
                  <span>{ret.dateRange}</span>
                  <span>{ret.seatsLeft} spots left</span>
                </div>
                <h2 className="mt-2 font-yoga-serif text-2xl font-medium">{ret.title}</h2>
                <p className="mt-1 text-xs text-[#5A6E58]">{ret.location}</p>
                <p className="mt-4 text-xl font-bold">{formatInr(ret.priceInr)} <span className="text-xs font-normal text-[#5A6E58]">(Sample fee)</span></p>
              </div>
              <button
                type="button"
                disabled={joined || ret.seatsLeft === 0}
                onClick={() => registerRetreat(ret.id)}
                className="mt-5 rounded-full bg-[#1E3523] py-2.5 text-xs font-bold text-[#FAF8F2] disabled:opacity-50"
              >
                {joined ? "Spot Reserved (Synced to Dashboard)" : "Reserve Workshop Spot"}
              </button>
            </div>
          );
        })}
      </div>

      <section className="rounded-[32px] border border-[#1E3523]/10 bg-white p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#6B8E4E]">
              <Building2 className="h-4 w-4" />
              Corporate & Group Wellness
            </span>
            <h2 className="mt-2 font-yoga-serif text-3xl font-medium">
              Bring guided Hatha & Yin sessions to your organization.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5A6E58]">
              Enquiries sync straight into the studio management dashboard.
            </p>
          </div>

          {corpDone ? (
            <div className="rounded-2xl bg-[#FAF8F2] p-5 text-xs">
              <p className="font-bold text-emerald-900">Corporate Enquiry Logged!</p>
              <Link href={withLeadQuery("/yoga/dashboard", lead?.slug)} className="mt-3 inline-block font-bold underline">
                View in Studio Dashboard →
              </Link>
            </div>
          ) : (
            <form onSubmit={submitCorp} className="grid gap-3">
              <input
                required
                value={corpForm.company}
                onChange={(e) => setCorpForm((p) => ({ ...p, company: e.target.value }))}
                placeholder="Company name"
                className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-2.5 text-sm"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={corpForm.contact}
                  onChange={(e) => setCorpForm((p) => ({ ...p, contact: e.target.value }))}
                  placeholder="Contact person"
                  className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-2.5 text-sm"
                />
                <input
                  required
                  type="tel"
                  value={corpForm.phone}
                  onChange={(e) => setCorpForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone number"
                  className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-2.5 text-sm"
                />
              </div>
              <button type="submit" className="rounded-full bg-[#1E3523] py-3 text-xs font-bold text-[#FAF8F2]">
                Request Corporate Proposal
              </button>
            </form>
          )}
        </div>
      </section>
    </YogaPublicShell>
  );
}

// ======================== /yoga/schedule ========================
export function YogaScheduleClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("yoga", lead?.slug);
  const [styleFilter, setStyleFilter] = useState<"All" | YogaStyleName>("All");
  const [shiftFilter, setShiftFilter] = useState<"All" | "Morning" | "Evening">("All");
  const [studentName, setStudentName] = useState("");
  const [bookedBatchIds, setBookedBatchIds] = useState<string[]>([]);

  const visible = store.state.batches.filter(
    (b) =>
      (styleFilter === "All" || b.style === styleFilter) &&
      (shiftFilter === "All" || b.shift === shiftFilter)
  );

  const bookBatchSeat = (batchId: string) => {
    if (bookedBatchIds.includes(batchId)) return;
    const batch = store.state.batches.find((b) => b.id === batchId);
    if (!batch || batch.bookedCount >= batch.capacity) return;

    const guestName = studentName.trim() || "Walk-In Practitioner";
    store.setState((prev) => ({
      ...prev,
      batches: prev.batches.map((b) =>
        b.id === batchId ? { ...b, bookedCount: b.bookedCount + 1 } : b
      ),
      students: [
        {
          id: nextDemoId("ystu"),
          name: guestName,
          phone: "+91 98XXX 00000",
          preferredStyle: batch.style,
          preferredShift: batch.shift,
          planId: batch.style === "Prenatal Yoga" ? "yplan-prenatal" : "yplan-month",
          status: "trial",
          joinDate: todayIso(),
          renewalDate: futureIsoDays(7),
          classesAttended: 0,
          focusGoal: `${batch.title} (${batch.mode})`,
          progressNote: "Reserved mat via live timetable.",
          source: "Timetable Booking",
        },
        ...prev.students,
      ],
      journeyFlags: { ...prev.journeyFlags, trialOrBatchBooked: true },
    }));
    setBookedBatchIds((p) => [...p, batchId]);
    trackDemoEvent({ event: "appointment_completed", industry: "yoga", leadSlug: lead?.slug, feature: batch.title });
  };

  return (
    <YogaPublicShell lead={lead} store={store}>
      <div className="space-y-4 border-b border-[#1E3523]/12 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-[#EAE3D5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#3F5D2B]">
              Sample Weekly Schedule
            </span>
            <h1 className="mt-2 font-yoga-serif text-4xl font-medium">
              Morning & Evening Batch Timetable
            </h1>
          </div>
          <input
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Your name for trial seat (optional)"
            className="w-full rounded-full border border-[#1E3523]/15 bg-white px-4 py-2 text-xs sm:w-64"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Hatha Yoga", "Yin Yoga", "Prenatal Yoga"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStyleFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                styleFilter === st ? "bg-[#1E3523] text-white" : "bg-white text-[#5A6E58] ring-1 ring-[#1E3523]/10"
              }`}
            >
              {st}
            </button>
          ))}
          {(["All", "Morning", "Evening"] as const).map((sh) => (
            <button
              key={sh}
              type="button"
              onClick={() => setShiftFilter(sh)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                shiftFilter === sh ? "bg-[#6B8E4E] text-white" : "bg-white text-[#5A6E58] ring-1 ring-[#1E3523]/10"
              }`}
            >
              {sh === "All" ? "All Shifts" : sh}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visible.map((b) => {
          const ins = store.state.instructors.find((i) => i.id === b.instructorId);
          const left = Math.max(0, b.capacity - b.bookedCount);
          const booked = bookedBatchIds.includes(b.id);
          return (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#1E3523]/10 bg-white p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#6B8E4E]">
                  <span>{b.style}</span> • <span>{b.shift}</span> • <span>{b.time}</span> • <span>{b.days}</span>
                </div>
                <h2 className="mt-1 font-yoga-serif text-2xl font-medium">{b.title}</h2>
                <p className="text-xs text-[#5A6E58]">
                  {ins?.name} • {b.mode} • {b.bookedCount}/{b.capacity} mats filled ({left} available)
                </p>
              </div>
              <button
                type="button"
                disabled={booked || left === 0}
                onClick={() => bookBatchSeat(b.id)}
                className="rounded-full bg-[#1E3523] px-5 py-2.5 text-xs font-bold text-[#FAF8F2] disabled:bg-emerald-700"
              >
                {booked ? "Mat Reserved ✓" : left === 0 ? "Waitlist Full" : "Reserve Trial Mat"}
              </button>
            </div>
          );
        })}
      </div>
    </YogaPublicShell>
  );
}

// ======================== /yoga/membership (Sample Plans + Offers + Props Store) ========================
export function YogaMembershipClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("yoga", lead?.slug);
  const [selectedPlanId, setSelectedPlanId] = useState(store.state.plans[1]?.id || "yplan-month");
  const [joinForm, setJoinForm] = useState({ name: "", phone: "", preferredStyle: "Hatha Yoga" as YogaStyleName });
  const [joinedMsg, setJoinedMsg] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderDone, setOrderDone] = useState<string | null>(null);

  const selectedPlan = store.state.plans.find((p) => p.id === selectedPlanId) || store.state.plans[0];
  const activeOffers = store.state.offers.filter((o) => o.active);
  const cartItems = store.state.products
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({ product: p, qty: cart[p.id] }));
  const cartTotal = cartItems.reduce((s, i) => s + i.product.priceInr * i.qty, 0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !joinForm.name.trim() || !joinForm.phone.trim()) return;
    const stuId = nextDemoId("ystu");
    store.setState((prev) => ({
      ...prev,
      students: [
        {
          id: stuId,
          name: joinForm.name.trim(),
          phone: joinForm.phone.trim(),
          preferredStyle: joinForm.preferredStyle,
          preferredShift: joinForm.preferredStyle === "Yin Yoga" ? "Evening" : "Morning",
          planId: selectedPlan.id,
          status: "active",
          joinDate: todayIso(),
          renewalDate: futureIsoDays(30),
          classesAttended: 0,
          focusGoal: `${joinForm.preferredStyle} — ${selectedPlan.name}`,
          progressNote: "Activated sample membership online.",
          source: "Website Trial Form",
        },
        ...prev.students,
      ],
      payments: [
        {
          id: nextDemoId("YPAY"),
          studentId: stuId,
          studentName: joinForm.name.trim(),
          planName: selectedPlan.name,
          amountInr: selectedPlan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.payments,
      ],
      journeyFlags: { ...prev.journeyFlags, planActivated: true },
    }));
    trackDemoEvent({ event: "membership_completed", industry: "yoga", leadSlug: lead?.slug, feature: selectedPlan.name });
    setJoinedMsg(`${joinForm.name.trim()} enrolled in ${selectedPlan.name}!`);
    setJoinForm({ name: "", phone: "", preferredStyle: "Hatha Yoga" });
  };

  return (
    <YogaPublicShell lead={lead} store={store}>
      <div className="border-b border-[#1E3523]/12 pb-6">
        <span className="rounded-full bg-[#EAE3D5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#3F5D2B]">
          Sample Membership Pricing & Offers
        </span>
        <h1 className="mt-2 font-yoga-serif text-4xl font-medium">Studio Plans & Wellness Props</h1>
        {activeOffers.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {activeOffers.map((off) => (
              <span key={off.id} className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold ring-1 ring-[#1E3523]/15">
                Promo: <strong className="text-[#3F5D2B]">{off.code}</strong> — {off.title} ({off.discountLabel})
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {store.state.plans.map((plan) => {
          const active = plan.id === selectedPlanId;
          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-[28px] border p-6 transition ${
                active
                  ? "border-[#1E3523] bg-[#1E3523] text-[#FAF8F2]"
                  : "border-[#1E3523]/10 bg-white text-[#1E3523]"
              }`}
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                  {plan.cadence} • Sample Fee
                </span>
                <h2 className="mt-2 font-yoga-serif text-2xl font-medium">{plan.name}</h2>
                <p className="mt-2 text-3xl font-bold">{formatInr(plan.priceInr)}</p>
                <p className="mt-1 text-xs opacity-80">{plan.classesIncluded}</p>
                <ul className="mt-4 space-y-2 text-xs">
                  {plan.perks.map((pk) => (
                    <li key={pk} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#89A66E]" />
                      <span>{pk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`mt-6 rounded-full py-2.5 text-xs font-bold ${
                  active ? "bg-[#6B8E4E] text-white" : "bg-[#1E3523] text-[#FAF8F2]"
                }`}
              >
                {active ? "Selected Plan" : "Choose Plan"}
              </button>
            </div>
          );
        })}
      </div>

      <section className="rounded-[28px] border border-[#1E3523]/10 bg-white p-6 sm:p-8">
        <h2 className="font-yoga-serif text-2xl font-medium">Start Membership Online (Demo)</h2>
        {joinedMsg ? (
          <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-xs text-emerald-950">
            <p className="font-bold">{joinedMsg}</p>
            <Link href={withLeadQuery("/yoga/dashboard", lead?.slug)} className="mt-2 inline-block font-bold underline">
              Inspect Student & Fee Receipt in Dashboard →
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="mt-4 grid gap-3 sm:grid-cols-4">
            <input
              required
              value={joinForm.name}
              onChange={(e) => setJoinForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Student full name"
              className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm"
            />
            <input
              required
              type="tel"
              value={joinForm.phone}
              onChange={(e) => setJoinForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="WhatsApp number"
              className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm"
            />
            <select
              value={joinForm.preferredStyle}
              onChange={(e) => setJoinForm((p) => ({ ...p, preferredStyle: e.target.value as YogaStyleName }))}
              className="rounded-xl border border-[#1E3523]/15 bg-[#FAF8F2] px-4 py-3 text-sm"
            >
              <option value="Hatha Yoga">Hatha Yoga</option>
              <option value="Yin Yoga">Yin Yoga</option>
              <option value="Prenatal Yoga">Prenatal Yoga</option>
            </select>
            <button type="submit" className="rounded-full bg-[#1E3523] px-5 py-3 text-xs font-bold text-[#FAF8F2]">
              Activate ({selectedPlan ? formatInr(selectedPlan.priceInr) : ""})
            </button>
          </form>
        )}
      </section>

      <section id="shop" className="space-y-4">
        <h2 className="font-yoga-serif text-3xl font-medium">Studio Props & Essentials (Sample Store)</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {store.state.products.map((prod) => (
            <div key={prod.id} className="rounded-[24px] border border-[#1E3523]/10 bg-white p-5">
              <div className="relative h-40 w-full overflow-hidden rounded-2xl">
                <Image src={prod.image} alt={prod.name} fill className="object-cover" />
              </div>
              <h3 className="mt-3 font-yoga-serif text-xl font-medium">{prod.name}</h3>
              <p className="mt-1 text-xs text-[#5A6E58]">{prod.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-bold">{formatInr(prod.priceInr)}</span>
                <button
                  type="button"
                  disabled={prod.stock <= 0}
                  onClick={() => setCart((p) => ({ ...p, [prod.id]: (p[prod.id] || 0) + 1 }))}
                  className="rounded-full bg-[#1E3523] px-4 py-1.5 text-xs font-bold text-[#FAF8F2]"
                >
                  + Add ({cart[prod.id] || 0})
                </button>
              </div>
            </div>
          ))}
        </div>

        {orderDone && (
          <div className="rounded-2xl bg-emerald-50 p-4 text-xs font-bold text-emerald-900">{orderDone}</div>
        )}

        {cartItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1E3523] p-5 text-[#FAF8F2]">
            <p className="text-sm font-bold">
              Bag Total: {formatInr(cartTotal)} ({cartItems.reduce((s, i) => s + i.qty, 0)} items)
            </p>
            <button
              type="button"
              onClick={() => {
                const ordId = nextDemoId("ORD-Y");
                store.setState((prev) => ({
                  ...prev,
                  products: prev.products.map((p) => {
                    const q = cart[p.id] || 0;
                    return q > 0 ? { ...p, stock: Math.max(0, p.stock - q), soldCount: p.soldCount + q } : p;
                  }),
                  orders: [
                    {
                      id: ordId,
                      customerName: "Studio Member (Demo)",
                      phone: "+91 98XXX 00000",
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
                setOrderDone(`${ordId} logged in Studio Dashboard!`);
              }}
              className="rounded-full bg-[#6B8E4E] px-5 py-2 text-xs font-bold text-white"
            >
              Complete Demo Order
            </button>
          </div>
        )}
      </section>
    </YogaPublicShell>
  );
}
