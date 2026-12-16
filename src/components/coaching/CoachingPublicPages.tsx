"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Check, Download, GraduationCap } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview, futureIsoDays, nextDemoId} from "@/lib/demo-store";
import { trackDemoEvent } from "@/lib/analytics";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { CoachingPublicShell } from "@/components/coaching/CoachingChrome";
import type { CoachingCourse } from "@/lib/seed-data";

const HERO_TRACKS = [
  {
    label: "SCHOOL BOARDS",
    detail:
      "Classes 9 to 12 in Mathematics, Science & Commerce. Evening and weekend cohorts with a daily 1-on-1 doubt counter.",
  },
  {
    label: "GOVERNMENT EXAMS",
    detail:
      "SSC CGL, Banking PO/Clerk, Railway & Nursing preparation. Weekly timed CBT mock tests and bilingual speed-math sheets.",
  },
  {
    label: "UPSC AND MPPSC",
    detail:
      "Prelims, Mains answer-writing evaluation within 48 hours, MP special GS modules, and monthly mock interview boards.",
  },
];

const RANKERS = [
  { name: "Anshul Dubey", exam: "MPPSC State Services 2025", badge: "Rank 19" },
  { name: "Shruti Raghuwanshi", exam: "SBI PO Final Selection", badge: "Selected" },
  { name: "Harshita Patel", exam: "CBSE Class 12 Science", badge: "97.4%" },
];

// ======================== /coaching HOME ========================
export function CoachingHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("coaching", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [heroTab, setHeroTab] = useState(0);
  const [enquiry, setEnquiry] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    track: "UPSC & MPPSC" as CoachingCourse["track"],
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState<string | null>(null);

  const brandName = lead?.businessName || "Vidya Shikhar Academy";
  const primary = lead?.brandColors.primary || "#133427";
  const accent = lead?.brandColors.accent || "#B5E443";
  const accentText = lead?.brandColors.accentText || "#133427";

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.studentName.trim() || !enquiry.phone.trim()) return;
    const course = store.state.courses.find((c) => c.track === enquiry.track) || store.state.courses[0];
    const leadId = nextDemoId("lead");
    const waMsg = `Hello ${enquiry.studentName.trim()}, your free demo class request for ${enquiry.track} at ${brandName} is logged. Our counsellor will confirm your classroom seat.`;

    store.setState((prev) => ({
      ...prev,
      leads: [
        {
          id: leadId,
          studentName: enquiry.studentName.trim(),
          parentName: enquiry.parentName.trim() || "Parent / Guardian",
          phone: enquiry.phone.trim(),
          track: enquiry.track,
          courseId: course.id,
          source: "Demo Class Booking",
          stage: "demo-booked",
          preferredSlot: course.batchTiming,
          date: todayIso(),
        },
        ...prev.leads,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${enquiry.studentName.trim()} (${enquiry.phone.trim()})`,
          templateName: "Demo Class Slot Logged",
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
      industry: "coaching",
      leadSlug: lead?.slug,
      feature: "coaching_demo_enquiry",
    });

    setEnquirySubmitted(enquiry.studentName.trim());
    setEnquiry({ studentName: "", parentName: "", phone: "", track: "UPSC & MPPSC" });
  };

  return (
    <CoachingPublicShell lead={lead} store={store}>
      {/* Warm Campus Hero w/ Interactive Track Tabs */}
      <section className="relative overflow-hidden rounded-[28px] bg-[#1D2D25] p-6 text-white sm:p-10">
        <Image
          src="/images/coaching/hero-coaching.jpg"
          alt="Students learning together"
          fill
          priority
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/75" />

        <div className="relative z-10 flex min-h-[500px] flex-col justify-between gap-8">
          <div className="max-w-2xl pt-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur">
              <Award className="h-3.5 w-3.5" style={{ color: accent }} />
              {lead?.location || "MP Nagar Zone-II, Bhopal"} • {lead?.specialtyFocus || "Boards, Govt Exams & Civil Services"}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
              Your trusted preparation partner in Bhopal.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-200 sm:text-base">
              {lead?.welcomeMessage ||
                "Structured classroom cohorts, weekly evaluated test series, and transparent parent progress tracking from first demo class to final selection."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#demo-enquiry"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold sm:text-sm"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Book Free Demo Class
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href={withLeadQuery("/coaching/courses", lead?.slug)}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur sm:text-sm"
              >
                Explore Courses & Syllabus
              </Link>
            </div>
          </div>

          <div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {HERO_TRACKS.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setHeroTab(idx)}
                  className={`rounded-2xl px-4 py-3.5 text-left text-xs font-bold transition ${
                    heroTab === idx
                      ? "bg-white text-[#133427] shadow"
                      : "bg-white/20 text-white backdrop-blur hover:bg-white/30"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="mt-2.5 rounded-2xl bg-white/15 p-4 text-xs leading-relaxed text-white backdrop-blur-md sm:text-sm">
              {HERO_TRACKS[heroTab].detail}
            </div>
          </div>
        </div>
      </section>

      {/* Three Credibility Bento Cards (from demo-coaching-photos.html) */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-[24px] bg-[#F6F4EF] p-6">
          <div>
            <span className="inline-block rounded-full border border-[#133427]/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5D6F66]">
              Who We Are
            </span>
            <h2 className="mt-3 text-xl font-bold leading-snug">
              Small-batch mentorship built for serious Bhopal aspirants.
            </h2>
          </div>
          <div className="relative mt-5 h-44 w-full overflow-hidden rounded-2xl">
            <Image src="/images/coaching/study-group.jpg" alt="Classroom group" fill className="object-cover" />
          </div>
        </div>

        <div
          className="flex flex-col justify-between rounded-[24px] p-6"
          style={{ backgroundColor: accent, color: accentText }}
        >
          <div>
            <span className="inline-block rounded-full border border-current/25 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Verified Results
            </span>
            <h2 className="mt-3 text-xl font-bold leading-snug">
              Selections across UPSC, MPPSC, SSC, Banking & Board toppers
            </h2>
          </div>
          <div className="mt-8">
            <p className="text-6xl font-extrabold tracking-tight">1,840+</p>
            <p className="mt-1 text-sm font-medium opacity-85">students selected in 14 years</p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] bg-[#F6F4EF] p-6">
          <div>
            <span className="inline-block rounded-full border border-[#133427]/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5D6F66]">
              Weekly Evaluation
            </span>
            <h2 className="mt-3 text-xl font-bold leading-snug">
              Every student tested weekly with parent WhatsApp report cards.
            </h2>
          </div>
          <div className="mt-5 flex h-44 items-end gap-3 rounded-2xl bg-[#E4EAD4] p-5">
            {[42, 60, 78, 92].map((h, i) => (
              <div key={h} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 2 ? "#B5E443" : "#133427",
                  }}
                />
                <span className="font-mono-code text-[10px] font-bold">W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Tracks Grid */}
      <section className="rounded-[28px] bg-[#F6F4EF] p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Where ambition meets a clear batch plan</h2>
            <p className="mt-1 text-sm text-[#5D6F66]">
              Click any cohort to explore full syllabus modules, faculty, and fee plans.
            </p>
          </div>
          <Link
            href={withLeadQuery("/coaching/admission", lead?.slug)}
            className="text-xs font-bold underline"
          >
            Calculate Scholarship & Apply →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {store.state.courses.map((course, idx) => {
            const bgGradients = [
              "from-[#276B50] to-[#133427]",
              "from-[#5B7E1C] to-[#344E0E]",
              "from-[#B86830] to-[#6F3711]",
              "from-[#2D678F] to-[#133350]",
            ];
            return (
              <Link
                key={course.id}
                href={withLeadQuery("/coaching/courses", lead?.slug)}
                className={`flex flex-col justify-between rounded-2xl bg-gradient-to-br ${bgGradients[idx % 4]} p-5 text-white transition hover:-translate-y-1`}
              >
                <div>
                  <BookOpen className="h-6 w-6 opacity-90" />
                  <p className="mt-4 font-mono-code text-[10px] uppercase tracking-wider opacity-80">
                    {course.track} • {course.duration}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug">{course.title}</h3>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-3 text-xs">
                  <span className="font-bold">{formatInr(course.feeInr)}</span>
                  <span className="opacity-85">{course.seatsLeft} seats left</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Faculty + Achievements */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#E6E3DC] bg-white p-6">
          <h2 className="text-2xl font-bold">Senior Faculty Mentors</h2>
          <div className="mt-4 space-y-3">
            {store.state.faculty.map((f) => (
              <div key={f.id} className="flex items-center gap-4 rounded-2xl bg-[#F6F4EF] p-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image src={f.image} alt={f.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold">{f.name}</h3>
                    <span className="rounded-full bg-[#133427] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {f.experienceYears} yrs exp
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-800">{f.subject}</p>
                  <p className="mt-0.5 text-[11px] text-[#5D6F66] line-clamp-1">{f.credentials}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E6E3DC] bg-white p-6">
          <h2 className="text-2xl font-bold">Recent Student Achievements</h2>
          <div className="mt-4 space-y-3">
            {RANKERS.map((r) => (
              <div key={r.name} className="flex items-center justify-between rounded-2xl bg-[#F6F4EF] p-4">
                <div>
                  <h3 className="text-sm font-bold">{r.name}</h3>
                  <p className="text-xs text-[#5D6F66]">{r.exam}</p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  {r.badge}
                </span>
              </div>
            ))}
            <div className="relative h-32 overflow-hidden rounded-2xl">
              <Image src="/images/coaching/study-materials.jpg" alt="Study books" fill className="object-cover" />
              <div className="absolute inset-0 flex items-center justify-between bg-black/55 px-5 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-lime-300">
                    Study Material Showcase
                  </p>
                  <p className="text-sm font-bold">Printed Compendiums & CBT Mock Portals</p>
                </div>
                <Link
                  href={withLeadQuery("/coaching/courses#materials", lead?.slug)}
                  className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#133427]"
                >
                  Preview →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Demo Class Enquiry (Live Synced to /coaching/dashboard) */}
      <section
        id="demo-enquiry"
        className="grid gap-8 rounded-[28px] p-6 text-white sm:p-10 lg:grid-cols-2"
        style={{ backgroundColor: primary }}
      >
        <div>
          <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-[11px] font-bold uppercase">
            Admission Journey Step 1
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Start with a free classroom demo.
          </h2>
          <p className="mt-3 max-w-md text-sm text-emerald-100/85">
            Enquiries entered here appear immediately inside <strong>/coaching/dashboard</strong> so
            counsellors can schedule a demo, enroll the student into a batch, set installments, and
            send parent WhatsApp updates.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 text-[#133427] sm:p-6">
          {enquirySubmitted ? (
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">Demo Enquiry Logged for {enquirySubmitted}!</h3>
              <p className="text-xs text-[#5D6F66]">
                Switch to the Institute Admin Software to enroll this student into a classroom batch
                with scholarship & fee schedule.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={withLeadQuery("/coaching/dashboard", lead?.slug)}
                  className="rounded-full bg-[#133427] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Coaching Dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: enquirySubmitted,
                      templateName: "Demo Class Slot Details",
                      message: `Hello ${enquirySubmitted}, your demo lecture slot at ${brandName} is confirmed!`,
                    })
                  }
                  className="rounded-full border border-zinc-300 px-4 py-2 text-xs font-bold"
                >
                  Preview WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleEnquiry} className="space-y-3">
              <h3 className="text-base font-bold">Request Free Demo Lecture</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={enquiry.studentName}
                  onChange={(e) => setEnquiry((p) => ({ ...p, studentName: e.target.value }))}
                  placeholder="Student name"
                  className="rounded-xl border border-zinc-200 bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
                />
                <input
                  value={enquiry.parentName}
                  onChange={(e) => setEnquiry((p) => ({ ...p, parentName: e.target.value }))}
                  placeholder="Parent name (optional)"
                  className="rounded-xl border border-zinc-200 bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
                />
              </div>
              <input
                required
                type="tel"
                value={enquiry.phone}
                onChange={(e) => setEnquiry((p) => ({ ...p, phone: e.target.value }))}
                placeholder="WhatsApp contact number"
                className="w-full rounded-xl border border-zinc-200 bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
              />
              <select
                value={enquiry.track}
                onChange={(e) =>
                  setEnquiry((p) => ({ ...p, track: e.target.value as CoachingCourse["track"] }))
                }
                className="w-full rounded-xl border border-zinc-200 bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
              >
                <option value="School Boards">School Boards (Classes 9–12)</option>
                <option value="Govt Exams">Govt Exams (SSC / Bank / Railway)</option>
                <option value="UPSC & MPPSC">UPSC & MPPSC Civil Services</option>
                <option value="Nursing">Nursing Officer / NORCET</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-full py-3 text-xs font-bold"
                style={{ backgroundColor: accent, color: accentText }}
              >
                Send Demo Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </CoachingPublicShell>
  );
}

// ======================== /coaching/courses ========================
export function CoachingCoursesClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("coaching", lead?.slug);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  return (
    <CoachingPublicShell lead={lead} store={store}>
      <div className="border-b border-[#E6E3DC] pb-6">
        <p className="font-mono-code text-xs uppercase tracking-widest text-[#5D6F66]">
          Curriculum & Study Material
        </p>
        <h1 className="mt-2 text-4xl font-bold">Courses, Syllabus & Printed Notes</h1>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {store.state.courses.map((c) => (
          <div key={c.id} className="flex flex-col justify-between rounded-3xl border border-[#E6E3DC] bg-[#F6F4EF] p-6">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#133427] px-3 py-0.5 font-bold text-white">
                  {c.track}
                </span>
                <span className="font-mono-code font-bold">{c.duration} • {c.batchTiming}</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold">{c.title}</h2>
              <p className="mt-1 text-lg font-extrabold text-emerald-900">
                {formatInr(c.feeInr)} <span className="text-xs font-normal text-[#5D6F66]">(Installments available)</span>
              </p>

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#5D6F66]">
                Structured Syllabus Modules
              </p>
              <ul className="mt-2 space-y-1.5 text-xs">
                {c.syllabusModules.map((mod) => (
                  <li key={mod} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E6E3DC] pt-4 text-xs">
              <span className="font-semibold text-[#5D6F66]">{c.seatsLeft} seats available</span>
              <Link
                href={withLeadQuery("/coaching/admission", lead?.slug)}
                className="rounded-full bg-[#133427] px-4 py-2 font-bold text-white"
              >
                Register Online →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <section id="materials" className="rounded-3xl border border-[#E6E3DC] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Curated Study Material & Test Bank Showcase</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {store.state.materials.map((mat) => (
            <div key={mat.id} className="flex items-center justify-between rounded-2xl bg-[#F6F4EF] p-4 text-xs">
              <div>
                <p className="font-bold text-[#133427]">{mat.title}</p>
                <p className="mt-0.5 text-[#5D6F66]">
                  {mat.track} • {mat.format} ({mat.pagesOrCount}) • {mat.downloads} downloads
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  store.setState((prev) => ({
                    ...prev,
                    materials: prev.materials.map((m) =>
                      m.id === mat.id ? { ...m, downloads: m.downloads + 1 } : m
                    ),
                  }));
                  setDownloadedId(mat.id);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-bold ring-1 ring-[#133427]/20 hover:bg-[#133427] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                {downloadedId === mat.id ? "Previewed ✓" : "Sample"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </CoachingPublicShell>
  );
}

// ======================== /coaching/admission ========================
export function CoachingAdmissionClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("coaching", lead?.slug);
  const [courseId, setCourseId] = useState(store.state.courses[2]?.id || "crs-upsc");
  const [scorePct, setScorePct] = useState(84);
  const [studentForm, setStudentForm] = useState({ name: "", parentName: "", phone: "" });
  const [enrolledMsg, setEnrolledMsg] = useState<string | null>(null);

  const course = store.state.courses.find((c) => c.id === courseId) || store.state.courses[0];
  const scholarshipPct = scorePct >= 90 ? 25 : scorePct >= 80 ? 15 : 5;
  const netFee = Math.round(course.feeInr * (1 - scholarshipPct / 100));
  const firstInstallment = Math.round(netFee / 2);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.name.trim() || !studentForm.phone.trim()) return;
    const stuId = nextDemoId("cstu");
    const batch = store.state.batches.find((b) => b.track === course.track) || store.state.batches[0];

    store.setState((prev) => ({
      ...prev,
      leads: [
        {
          id: nextDemoId("lead"),
          studentName: studentForm.name.trim(),
          parentName: studentForm.parentName.trim() || "Guardian",
          phone: studentForm.phone.trim(),
          track: course.track,
          courseId: course.id,
          source: "Admission Registration",
          stage: "enrolled",
          preferredSlot: course.batchTiming,
          date: todayIso(),
        },
        ...prev.leads,
      ],
      students: [
        {
          id: stuId,
          name: studentForm.name.trim(),
          parentPhone: studentForm.phone.trim(),
          batchId: batch.id,
          courseTitle: course.title,
          totalFeeInr: netFee,
          scholarshipPct,
          paidFeeInr: firstInstallment,
          attendancePct: 100,
          lastScorePct: scorePct,
          status: "active",
        },
        ...prev.students,
      ],
      installments: [
        {
          id: nextDemoId("INS") + "A",
          studentId: stuId,
          studentName: studentForm.name.trim(),
          dueDate: todayIso(),
          amountInr: firstInstallment,
          status: "paid",
          mode: "UPI",
        },
        {
          id: nextDemoId("INS") + "B",
          studentId: stuId,
          studentName: studentForm.name.trim(),
          dueDate: futureIsoDays(45),
          amountInr: netFee - firstInstallment,
          status: "pending",
        },
        ...prev.installments,
      ],
      journeyFlags: { ...prev.journeyFlags, enquirySubmitted: true, studentEnrolled: true },
    }));

    trackDemoEvent({ event: "membership_completed", industry: "coaching", leadSlug: lead?.slug, feature: course.title });
    setEnrolledMsg(
      `${studentForm.name.trim()} enrolled in ${batch.name} (${scholarshipPct}% scholarship applied, 1st installment ${formatInr(firstInstallment)} logged)!`
    );
    setStudentForm({ name: "", parentName: "", phone: "" });
  };

  return (
    <CoachingPublicShell lead={lead} store={store}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#E6E3DC] bg-[#F6F4EF] p-7">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[#5D6F66]">
            Scholarship & Fee Planner
          </p>
          <h1 className="mt-2 text-3xl font-bold">Estimate Your Merit Grant</h1>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold">Select Target Course</label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
              >
                {store.state.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({formatInr(c.feeInr)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold">
                <span>Previous Exam / Scholarship Score</span>
                <span>{scorePct}%</span>
              </div>
              <input
                type="range"
                min={55}
                max={98}
                value={scorePct}
                onChange={(e) => setScorePct(Number(e.target.value))}
                className="mt-2 w-full accent-[#133427]"
              />
            </div>

            <div className="rounded-2xl bg-white p-5">
              <div className="flex justify-between text-xs text-[#5D6F66]">
                <span>Standard Tuition Fee</span>
                <span>{formatInr(course.feeInr)}</span>
              </div>
              <div className="mt-2 flex justify-between text-xs font-bold text-emerald-700">
                <span>Eligible Scholarship ({scholarshipPct}%)</span>
                <span>-{formatInr(course.feeInr - netFee)}</span>
              </div>
              <div className="mt-3 flex justify-between border-t border-zinc-200 pt-3 text-base font-extrabold">
                <span>Net Payable (2 Installments)</span>
                <span>{formatInr(netFee)}</span>
              </div>
              <p className="mt-1 text-[11px] text-[#5D6F66]">
                1st Installment today: {formatInr(firstInstallment)} • Remaining after 45 days
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E6E3DC] bg-white p-7">
          <h2 className="text-2xl font-bold">Online Student Registration (Demo)</h2>
          <p className="mt-1 text-xs text-[#5D6F66]">
            Syncs student record, batch seat, and 2-part installment ledger directly to the Coaching Dashboard.
          </p>

          {enrolledMsg ? (
            <div className="mt-5 rounded-2xl bg-emerald-50 p-5 text-xs text-emerald-950">
              <p className="font-bold">{enrolledMsg}</p>
              <Link
                href={withLeadQuery("/coaching/dashboard", lead?.slug)}
                className="mt-3 inline-block rounded-full bg-[#133427] px-4 py-2 font-bold text-white"
              >
                Inspect in Institute Dashboard →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="mt-5 space-y-3">
              <input
                required
                value={studentForm.name}
                onChange={(e) => setStudentForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Student full name"
                className="w-full rounded-xl border border-zinc-200 bg-[#F6F4EF] px-4 py-3 text-sm"
              />
              <input
                value={studentForm.parentName}
                onChange={(e) => setStudentForm((p) => ({ ...p, parentName: e.target.value }))}
                placeholder="Parent / Guardian name"
                className="w-full rounded-xl border border-zinc-200 bg-[#F6F4EF] px-4 py-3 text-sm"
              />
              <input
                required
                type="tel"
                value={studentForm.phone}
                onChange={(e) => setStudentForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="Parent WhatsApp phone"
                className="w-full rounded-xl border border-zinc-200 bg-[#F6F4EF] px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#133427] py-3.5 text-xs font-bold text-white"
              >
                Complete Demo Admission ({formatInr(firstInstallment)} 1st Installment)
              </button>
            </form>
          )}
        </div>
      </div>
    </CoachingPublicShell>
  );
}

// ======================== /coaching/enquiry ========================
export function CoachingEnquiryClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("coaching", lead?.slug);
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    track: "Govt Exams" as CoachingCourse["track"],
    slot: "Tomorrow • 10:00 AM",
  });
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.phone.trim()) return;
    const course = store.state.courses.find((c) => c.track === form.track) || store.state.courses[0];
    store.setState((prev) => ({
      ...prev,
      leads: [
        {
          id: nextDemoId("lead"),
          studentName: form.studentName.trim(),
          parentName: form.parentName.trim() || "Parent",
          phone: form.phone.trim(),
          track: form.track,
          courseId: course.id,
          source: "Demo Class Booking",
          stage: "demo-booked",
          preferredSlot: form.slot,
          date: todayIso(),
        },
        ...prev.leads,
      ],
      journeyFlags: { ...prev.journeyFlags, enquirySubmitted: true },
    }));
    setDone(true);
  };

  return (
    <CoachingPublicShell lead={lead} store={store}>
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E6E3DC] bg-[#F6F4EF] p-7 sm:p-10">
        <GraduationCap className="h-8 w-8 text-[#133427]" />
        <h1 className="mt-3 text-3xl font-bold">Book a Demo Lecture or Parent Counselling</h1>
        <p className="mt-1 text-xs text-[#5D6F66]">
          Experience live classroom teaching and receive a syllabus roadmap before enrolling.
        </p>

        {done ? (
          <div className="mt-6 rounded-2xl bg-white p-5 text-xs">
            <p className="font-bold text-emerald-800">Demo Class Request Logged in Institute CRM!</p>
            <Link
              href={withLeadQuery("/coaching/dashboard", lead?.slug)}
              className="mt-3 inline-block rounded-full bg-[#133427] px-4 py-2 font-bold text-white"
            >
              View Lead in Coaching Dashboard →
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-3">
            <input
              required
              value={form.studentName}
              onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
              placeholder="Student name"
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm"
            />
            <input
              value={form.parentName}
              onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
              placeholder="Parent name"
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm"
            />
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="WhatsApp contact number"
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={form.track}
                onChange={(e) => setForm((p) => ({ ...p, track: e.target.value as CoachingCourse["track"] }))}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm"
              >
                <option value="School Boards">School Boards</option>
                <option value="Govt Exams">Govt Exams</option>
                <option value="UPSC & MPPSC">UPSC & MPPSC</option>
                <option value="Nursing">Nursing Recruitment</option>
              </select>
              <select
                value={form.slot}
                onChange={(e) => setForm((p) => ({ ...p, slot: e.target.value }))}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm"
              >
                <option>Tomorrow • 8:00 AM</option>
                <option>Tomorrow • 10:00 AM</option>
                <option>Tomorrow • 4:15 PM</option>
                <option>Saturday Counselling • 11:30 AM</option>
              </select>
            </div>
            <button type="submit" className="w-full rounded-full bg-[#133427] py-3.5 text-xs font-bold text-white">
              Schedule Free Demo Class
            </button>
          </form>
        )}
      </div>
    </CoachingPublicShell>
  );
}
