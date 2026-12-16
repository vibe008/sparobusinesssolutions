"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview,
  nextDemoId,
} from "@/lib/demo-store";
import { trackDemoEvent } from "@/lib/analytics";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { ClinicPublicShell } from "@/components/clinic/ClinicChrome";

const HEALTH_ARTICLES = [
  {
    tag: "Dermatology • 3 min read",
    title: "Repairing the Skin Barrier in Central India’s Dry Winters",
    excerpt: "Why gentle ceramide moisturizers and broad-spectrum mineral SPF outperform harsh scrubs.",
  },
  {
    tag: "Dental Science • 4 min read",
    title: "Single-Sitting Preventive Scaling vs. Reactive Root Canals",
    excerpt: "How 6-month ultrasonic cleanings prevent silent enamel erosion and gum inflammation.",
  },
  {
    tag: "Physiotherapy • 3 min read",
    title: "Neck & Lumbar Ergonomics for Desk-Bound Professionals",
    excerpt: "Three 2-minute micro-breaks that unload C5-C7 tension without leaving your office chair.",
  },
];

const CLINIC_FAQS = [
  {
    q: "How early should I arrive for my booked consultation slot?",
    a: "Arrive 10 minutes prior. Once you book online, your slot syncs directly to our front-desk queue with zero repeat paperwork.",
  },
  {
    q: "Do I receive digital prescriptions and follow-up reminders?",
    a: "Yes. After consultation, your doctor shares a structured digital prescription and automated WhatsApp follow-up schedule.",
  },
  {
    q: "Can I book physiotherapy or dermatology packages across branches?",
    a: "Both MP Nagar Zone-II and Kolar Road Atelier share unified session records and package counters.",
  },
];

// ======================== CLINIC HOME PAGE ========================
export function ClinicHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [quickBook, setQuickBook] = useState({
    name: "",
    phone: "",
    doctorId: store.state.doctors[0]?.id || "doc-nidhi",
    slot: store.state.doctors[0]?.slots[0] || "10:30 AM",
    branchId: store.state.branches[0]?.id || "br-mpnagar",
  });
  const [bookedAptId, setBookedAptId] = useState<string | null>(null);

  const brandName = lead?.businessName || "Aarogya Care Atelier";
  const primary = lead?.brandColors.primary || "#0B1B3B";
  const accent = lead?.brandColors.accent || "#2B59C3";

  const selectedDoctor =
    store.state.doctors.find((d) => d.id === quickBook.doctorId) || store.state.doctors[0];

  const handleQuickAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickBook.name.trim() || !quickBook.phone.trim() || !selectedDoctor) return;

    const patientId = nextDemoId("pat");
    const aptId = nextDemoId("APT");
    const waMsg = `Hello ${quickBook.name.trim()}, your consultation request (${aptId}) with ${selectedDoctor.name} for ${quickBook.slot} at ${brandName} is logged. Our desk will confirm shortly.`;

    store.setState((prev) => ({
      ...prev,
      patients: [
        {
          id: patientId,
          name: quickBook.name.trim(),
          age: 32,
          phone: quickBook.phone.trim(),
          branchId: quickBook.branchId,
          lastVisit: todayIso(),
          tags: [selectedDoctor.specialty.split(" ")[0], "Online Booking"],
          medicalNote: "Fictional Demo Patient registered via public website appointment desk.",
        },
        ...prev.patients,
      ],
      appointments: [
        {
          id: aptId,
          patientId,
          patientName: quickBook.name.trim(),
          phone: quickBook.phone.trim(),
          doctorId: selectedDoctor.id,
          doctorName: selectedDoctor.name,
          serviceTitle: selectedDoctor.specialty,
          branchId: quickBook.branchId,
          date: todayIso(),
          slot: quickBook.slot,
          status: "requested",
          notes: "Booked from Clinic Public Homepage",
        },
        ...prev.appointments,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${quickBook.name.trim()} (${quickBook.phone.trim()})`,
          templateName: "Appointment Request Logged",
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, appointmentBooked: true },
    }));

    trackDemoEvent({
      event: "appointment_completed",
      industry: "clinic",
      leadSlug: lead?.slug,
      feature: "clinic_home_booking",
    });

    setBookedAptId(aptId);
    setQuickBook((p) => ({ ...p, name: "", phone: "" }));
  };

  return (
    <ClinicPublicShell lead={lead} store={store}>
      {/* Asymmetric Editorial Healthcare Hero */}
      <section
        className="relative overflow-hidden rounded-[32px] p-6 text-white sm:p-12"
        style={{
          background: `linear-gradient(125deg, ${primary} 38%, ${accent} 100%)`,
        }}
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              {lead?.specialtyFocus || "Dermatology • Restorative Dental • Physiotherapy"}
            </div>

            <h1 className="mt-5 font-clinic-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Unhurried medicine,{" "}
              <span className="italic text-blue-200">thoughtful</span> recovery.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
              {lead?.welcomeMessage ||
                "A calm, multi-specialty clinic in Bhopal designed around patient comfort, transparent care plans, and digital continuity across every visit."}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={withLeadQuery("/clinic/appointment", lead?.slug)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#0B1B3B] shadow-md transition hover:-translate-y-0.5 sm:text-sm"
              >
                Schedule a Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={withLeadQuery("/clinic/doctors", lead?.slug)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur hover:bg-white/20 sm:text-sm"
              >
                Meet Our Specialists
              </Link>
            </div>

            <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="font-clinic-serif text-2xl font-semibold">15+ yrs</p>
                <p className="text-[11px] text-blue-100/75">Combined Specialist Experience</p>
              </div>
              <div>
                <p className="font-clinic-serif text-2xl font-semibold">4.9 / 5</p>
                <p className="text-[11px] text-blue-100/75">Patient Comfort Benchmark</p>
              </div>
              <div>
                <p className="font-clinic-serif text-2xl font-semibold">2 Branches</p>
                <p className="text-[11px] text-blue-100/75">MP Nagar & Kolar Road</p>
              </div>
            </div>
          </div>

          {/* Editorial Portrait + Live Slots Card */}
          <div className="relative">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[26px] border border-white/15 shadow-2xl">
              <Image
                src="/images/clinic/doctor-derma.jpg"
                alt="Clinic lead specialist"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/95 p-4 text-[#0B1B3B] shadow-xl">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Next Open Consultation Slots</span>
                  <span className="text-emerald-700">● Live Sync</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(selectedDoctor?.slots || ["10:30 AM", "11:15 AM", "4:30 PM"]).slice(0, 4).map((slot) => (
                    <Link
                      key={slot}
                      href={withLeadQuery("/clinic/appointment", lead?.slug)}
                      className="rounded-full bg-[#EEF3FA] px-3 py-1 text-[11px] font-semibold text-[#0B1B3B] hover:bg-[#2B59C3] hover:text-white"
                    >
                      {slot}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Border-Delimited Curated Specialties (SiteInspire pattern) */}
      <section className="grid gap-8 border-y border-slate-200 py-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            Clinical Departments
          </p>
          <h2 className="mt-2 font-clinic-serif text-3xl font-medium leading-tight sm:text-4xl">
            Focused care across three calm, integrated suites.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Instead of rushed hospital corridors, every patient receives dedicated diagnostic time,
            clear fee estimates, and continuous digital records.
          </p>
          <Link
            href={withLeadQuery("/clinic/services", lead?.slug)}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold underline"
            style={{ color: accent }}
          >
            Explore All Treatments & Care Packages <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
          {store.state.services.slice(0, 4).map((svc, idx) => {
            const active = activeServiceIdx === idx;
            return (
              <div
                key={svc.id}
                onMouseEnter={() => setActiveServiceIdx(idx)}
                onClick={() => setActiveServiceIdx(idx)}
                className={`cursor-pointer p-5 transition ${
                  active ? "bg-[#EEF3FA]/70" : "hover:bg-slate-50"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code text-xs text-slate-400">0{idx + 1}</span>
                    <h3 className="font-clinic-serif text-xl font-medium">{svc.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-slate-600 ring-1 ring-slate-200">
                      {svc.durationMin} mins
                    </span>
                    <span className="font-bold text-slate-900">{formatInr(svc.priceInr)}</span>
                  </div>
                </div>
                <p className="mt-2 pl-7 text-xs leading-relaxed text-slate-600">{svc.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clinic Interior Gallery & Care Philosophy */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="font-clinic-serif text-3xl font-medium sm:text-4xl">
            Your comfort, <span className="italic" style={{ color: accent }}>our clinical standard</span>.
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Hospital-grade sterilization meets acoustic quietude. Every consultation room is
            scheduled with buffer minutes so you are never rushed.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: <Stethoscope className="h-5 w-5" />, title: "Modern Diagnostics", desc: "Digital imaging & dermoscopy" },
              { icon: <HeartHandshake className="h-5 w-5" />, title: "Gentle & Painless", desc: "Topical comfort & calm pace" },
              { icon: <ShieldCheck className="h-5 w-5" />, title: "Sterile Suites", desc: "Autoclave & air filtration" },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF3FA] text-[#2B59C3]">
                  {item.icon}
                </div>
                <h3 className="mt-3 text-xs font-bold">{item.title}</h3>
                <p className="mt-1 text-[11px] text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[1.25] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100">
          <Image src="/images/clinic/clinic-room.jpg" alt="Modern consultation room" fill className="object-cover" />
          <div className="absolute bottom-4 right-4 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-bold text-slate-900">Pain-Free Patient Rating</p>
            <p className="mt-0.5 text-xs font-semibold text-amber-600">★★★★★ 4.9 / 5</p>
          </div>
        </div>
      </section>

      {/* Doctors Preview & Apothecary Teaser */}
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-clinic-serif text-2xl font-medium">Practitioners on Duty</h2>
            <Link href={withLeadQuery("/clinic/doctors", lead?.slug)} className="text-xs font-bold underline">
              All Specialists →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {store.state.doctors.slice(0, 2).map((doc) => (
              <div key={doc.id} className="rounded-2xl border border-slate-100 bg-[#FAFBFD] p-4">
                <div className="relative h-44 w-full overflow-hidden rounded-xl">
                  <Image src={doc.image} alt={doc.name} fill className="object-cover object-top" />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {doc.availableToday ? "● Available Today" : "○ Next Week"}
                  </span>
                  <span className="text-xs font-bold">{formatInr(doc.feeInr)}</span>
                </div>
                <h3 className="mt-1 font-clinic-serif text-lg font-medium">{doc.name}</h3>
                <p className="text-xs text-slate-600">{doc.specialty}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#EEF3FA] p-6">
          <div>
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-slate-600">
              Clinical Apothecary
            </span>
            <h2 className="mt-2 font-clinic-serif text-2xl font-medium">
              Dermatologist & Oral Care Essentials
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Order barrier serums, mineral sunscreens, and gentle care essentials online — synced
              directly to clinic stock & pickup orders.
            </p>
            <div className="relative mt-4 h-44 w-full overflow-hidden rounded-2xl">
              <Image src="/images/clinic/apothecary-products.jpg" alt="Clinic care products" fill className="object-cover" />
            </div>
          </div>
          <Link
            href={withLeadQuery("/clinic/shop", lead?.slug)}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1B3B] px-5 py-3 text-xs font-bold text-white hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4" />
            Browse Care Store
          </Link>
        </div>
      </section>

      {/* Health Articles + FAQs */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-clinic-serif text-2xl font-medium">Patient Journal</h2>
          <div className="mt-4 space-y-3">
            {HEALTH_ARTICLES.map((art) => (
              <div key={art.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-mono-code text-[10px] font-semibold uppercase text-slate-500">{art.tag}</p>
                <h3 className="mt-1 font-clinic-serif text-lg font-medium">{art.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{art.excerpt}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-clinic-serif text-2xl font-medium">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-2.5">
            {CLINIC_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left text-xs font-bold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <p className="border-t border-slate-100 px-4 py-3 text-xs text-slate-600">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connected Online Appointment Desk */}
      <section
        id="book-desk"
        className="grid gap-8 rounded-[32px] p-6 text-white sm:p-10 lg:grid-cols-2"
        style={{ background: `linear-gradient(125deg, ${primary}, ${accent})` }}
      >
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
              Live Patient Journey Step 1
            </span>
            <h2 className="mt-4 font-clinic-serif text-3xl font-medium sm:text-4xl">
              Book your clinic slot directly.
            </h2>
            <p className="mt-3 max-w-md text-sm text-blue-100">
              Every slot booked here immediately appears in <strong>/clinic/dashboard</strong> where
              the doctor can confirm, record a digital Rx, generate a bill, and schedule a follow-up.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-blue-100">
            <Clock className="h-4 w-4" />
            <span>Open Monday to Saturday • 10:00 AM – 8:00 PM</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 text-[#0B1B3B] shadow-xl sm:p-6">
          {bookedAptId ? (
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-clinic-serif text-2xl font-medium">
                Appointment {bookedAptId} Requested!
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                Open the Clinic Dashboard to confirm this slot, record a consultation & digital Rx,
                create an invoice, and schedule a WhatsApp follow-up.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={withLeadQuery("/clinic/dashboard", lead?.slug)}
                  className="rounded-full bg-[#0B1B3B] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Clinic Dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: "Demo Patient",
                      templateName: "Appointment Confirmation",
                      message: `Appointment ${bookedAptId} at ${brandName} is confirmed for ${quickBook.slot}.`,
                    })
                  }
                  className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold"
                >
                  Preview WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => setBookedAptId(null)}
                  className="text-xs font-semibold text-slate-500 underline"
                >
                  Book Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleQuickAppointment} className="space-y-3">
              <h3 className="text-base font-bold">Instant Slot Request (Fictional Demo)</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={quickBook.name}
                  onChange={(e) => setQuickBook((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Patient full name"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  type="tel"
                  value={quickBook.phone}
                  onChange={(e) => setQuickBook((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="WhatsApp phone"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={quickBook.branchId}
                  onChange={(e) => setQuickBook((p) => ({ ...p, branchId: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  {store.state.branches.map((br) => (
                    <option key={br.id} value={br.id}>
                      {br.name}
                    </option>
                  ))}
                </select>
                <select
                  value={quickBook.doctorId}
                  onChange={(e) => {
                    const doc = store.state.doctors.find((d) => d.id === e.target.value);
                    setQuickBook((p) => ({
                      ...p,
                      doctorId: e.target.value,
                      slot: doc?.slots[0] || "10:30 AM",
                    }));
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  {store.state.doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialty.split(" ")[0]})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(selectedDoctor?.slots || ["10:30 AM", "12:00 PM", "5:00 PM"]).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setQuickBook((p) => ({ ...p, slot }))}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      quickBook.slot === slot
                        ? "bg-[#0B1B3B] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="w-full rounded-full py-3 text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                Request Appointment ({quickBook.slot})
              </button>
            </form>
          )}
        </div>
      </section>
    </ClinicPublicShell>
  );
}

// ======================== /clinic/services ========================
export function ClinicServicesClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);
  const [cat, setCat] = useState("All");
  const categories = ["All", "Skin & Hair", "Dental", "Physiotherapy", "Packages"];
  const items = cat === "All" ? store.state.services : store.state.services.filter((s) => s.category === cat);

  return (
    <ClinicPublicShell lead={lead} store={store}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-slate-500">
            Treatments & Care Packages
          </p>
          <h1 className="mt-2 font-clinic-serif text-4xl font-medium">Clinical Services Guide</h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                cat === c ? "bg-[#0B1B3B] text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((svc) => (
          <div key={svc.id} className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EEF3FA] px-3 py-0.5 text-[11px] font-bold text-[#2B59C3]">
                  {svc.category}
                </span>
                <span className="text-sm font-extrabold">{formatInr(svc.priceInr)}</span>
              </div>
              <h2 className="mt-3 font-clinic-serif text-2xl font-medium">{svc.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{svc.description}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
              <span className="text-slate-500">Duration: {svc.durationMin} minutes</span>
              <Link
                href={withLeadQuery("/clinic/appointment", lead?.slug)}
                className="font-bold text-[#2B59C3] underline"
              >
                Book Slot →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </ClinicPublicShell>
  );
}

// ======================== /clinic/doctors ========================
export function ClinicDoctorsClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);

  return (
    <ClinicPublicShell lead={lead} store={store}>
      <div className="border-b border-slate-200 pb-6">
        <p className="font-mono-code text-xs uppercase tracking-widest text-slate-500">
          Specialist Faculty & Availability
        </p>
        <h1 className="mt-2 font-clinic-serif text-4xl font-medium">Meet Our Doctors</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Doctor availability updates live when toggled inside the Clinic Management Dashboard.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {store.state.doctors.map((doc) => {
          const branch = store.state.branches.find((b) => b.id === doc.branchId);
          return (
            <div key={doc.id} className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div>
                <div className="relative h-64 w-full">
                  <Image src={doc.image} alt={doc.name} fill className="object-cover object-top" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className={doc.availableToday ? "font-bold text-emerald-700" : "font-semibold text-amber-700"}>
                      {doc.availableToday ? "● Accepting Bookings Today" : "○ Scheduled Leave Today"}
                    </span>
                    <span className="font-bold">{formatInr(doc.feeInr)}</span>
                  </div>
                  <h2 className="mt-2 font-clinic-serif text-2xl font-medium">{doc.name}</h2>
                  <p className="text-xs font-semibold text-[#2B59C3]">{doc.specialty}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{doc.qualifications}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{doc.bio}</p>
                  <p className="mt-3 text-[11px] font-semibold text-slate-500">Branch: {branch?.name}</p>
                </div>
              </div>
              <div className="border-t border-slate-100 p-4">
                <Link
                  href={withLeadQuery("/clinic/appointment", lead?.slug)}
                  className="block w-full rounded-full bg-[#0B1B3B] py-2.5 text-center text-xs font-bold text-white hover:opacity-90"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </ClinicPublicShell>
  );
}

// ======================== /clinic/appointment ========================
export function ClinicAppointmentClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);
  const [form, setForm] = useState({
    branchId: store.state.branches[0]?.id || "br-mpnagar",
    doctorId: store.state.doctors[0]?.id || "doc-nidhi",
    serviceTitle: store.state.services[0]?.title || "Clinical Dermatology Consultation",
    date: todayIso(),
    slot: store.state.doctors[0]?.slots[0] || "10:30 AM",
    patientName: "",
    phone: "",
    notes: "",
  });
  const [createdId, setCreatedId] = useState<string | null>(null);

  const doctor = store.state.doctors.find((d) => d.id === form.doctorId) || store.state.doctors[0];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientName.trim() || !form.phone.trim() || !doctor) return;
    const patId = nextDemoId("pat");
    const aptId = nextDemoId("APT");

    store.setState((prev) => ({
      ...prev,
      patients: [
        {
          id: patId,
          name: form.patientName.trim(),
          age: 30,
          phone: form.phone.trim(),
          branchId: form.branchId,
          lastVisit: form.date,
          tags: ["Booked Online"],
          medicalNote: form.notes || "Fictional patient booked through /clinic/appointment.",
        },
        ...prev.patients,
      ],
      appointments: [
        {
          id: aptId,
          patientId: patId,
          patientName: form.patientName.trim(),
          phone: form.phone.trim(),
          doctorId: doctor.id,
          doctorName: doctor.name,
          serviceTitle: form.serviceTitle,
          branchId: form.branchId,
          date: form.date,
          slot: form.slot,
          status: "requested",
          notes: form.notes || "Online appointment request",
        },
        ...prev.appointments,
      ],
      journeyFlags: { ...prev.journeyFlags, appointmentBooked: true },
    }));

    trackDemoEvent({
      event: "appointment_completed",
      industry: "clinic",
      leadSlug: lead?.slug,
      feature: "clinic_appointment_page",
    });

    setCreatedId(aptId);
  };

  return (
    <ClinicPublicShell lead={lead} store={store}>
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <p className="font-mono-code text-xs uppercase tracking-widest text-slate-500">
          Online Patient Scheduling (Demo)
        </p>
        <h1 className="mt-2 font-clinic-serif text-3xl font-medium sm:text-4xl">
          Reserve Your Consultation Slot
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Fictional patient details only. Submitted slots appear immediately in the Clinic Dashboard.
        </p>

        {createdId ? (
          <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <h2 className="font-clinic-serif text-2xl font-medium text-emerald-950">
              Slot Request {createdId} Logged!
            </h2>
            <p className="text-xs text-emerald-900">
              Your appointment with <strong>{doctor?.name}</strong> at <strong>{form.slot}</strong> is
              now live in the Owner Clinic Dashboard.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={withLeadQuery("/clinic/dashboard", lead?.slug)}
                className="rounded-full bg-[#0B1B3B] px-5 py-2.5 text-xs font-bold text-white"
              >
                Open Clinic Dashboard to Confirm & Prescribe →
              </Link>
              <button
                type="button"
                onClick={() => setCreatedId(null)}
                className="text-xs font-semibold underline"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBook} className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold">Select Branch</label>
                <select
                  value={form.branchId}
                  onChange={(e) => setForm((p) => ({ ...p, branchId: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  {store.state.branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">Select Specialist</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => {
                    const doc = store.state.doctors.find((d) => d.id === e.target.value);
                    setForm((p) => ({
                      ...p,
                      doctorId: e.target.value,
                      slot: doc?.slots[0] || "10:30 AM",
                    }));
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  {store.state.doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.availableToday ? "Available" : "Limited"} ({formatInr(d.feeInr)})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">Service / Treatment</label>
                <select
                  value={form.serviceTitle}
                  onChange={(e) => setForm((p) => ({ ...p, serviceTitle: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  {store.state.services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} ({formatInr(s.priceInr)})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">Preferred Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold">Available Time Slots</label>
              <div className="flex flex-wrap gap-2">
                {(doctor?.slots || []).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, slot }))}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      form.slot === slot
                        ? "bg-[#0B1B3B] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                value={form.patientName}
                onChange={(e) => setForm((p) => ({ ...p, patientName: e.target.value }))}
                placeholder="Fictional patient name"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="WhatsApp contact number"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <input
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Primary concern or symptoms (demo note)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-[#2B59C3] py-3.5 text-xs font-bold text-white hover:opacity-90"
            >
              Confirm Slot Request ({form.slot})
            </button>
          </form>
        )}
      </div>
    </ClinicPublicShell>
  );
}

// ======================== /clinic/shop ========================
export function ClinicShopClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [placedMsg, setPlacedMsg] = useState<string | null>(null);

  const itemsInCart = store.state.products
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({ product: p, qty: cart[p.id] }));
  const total = itemsInCart.reduce((s, i) => s + i.product.priceInr * i.qty, 0);

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemsInCart.length === 0 || !customer.name.trim() || !customer.phone.trim()) return;
    const ordId = nextDemoId("ORD-C");
    store.setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        const qty = cart[p.id] || 0;
        return qty > 0 ? { ...p, stock: Math.max(0, p.stock - qty), soldCount: p.soldCount + qty } : p;
      }),
      orders: [
        {
          id: ordId,
          customerName: customer.name.trim(),
          phone: customer.phone.trim(),
          items: itemsInCart.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            qty: i.qty,
            priceInr: i.product.priceInr,
          })),
          totalInr: total,
          status: "placed",
          date: todayIso(),
        },
        ...prev.orders,
      ],
    }));
    setCart({});
    setCustomer({ name: "", phone: "" });
    setPlacedMsg(`${ordId} logged (${formatInr(total)}) — check Clinic Dashboard → Shop & Campaigns.`);
  };

  return (
    <ClinicPublicShell lead={lead} store={store}>
      <div className="border-b border-slate-200 pb-6">
        <p className="font-mono-code text-xs uppercase tracking-widest text-slate-500">
          Clinic Care Apothecary
        </p>
        <h1 className="mt-2 font-clinic-serif text-4xl font-medium">Doctor-Curated Daily Care</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          {store.state.products.map((prod) => (
            <div key={prod.id} className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5">
              <div>
                <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image src={prod.image} alt={prod.name} fill className="object-cover" />
                </div>
                <span className="mt-3 inline-block rounded-full bg-[#EEF3FA] px-2.5 py-0.5 text-[10px] font-bold text-[#2B59C3]">
                  {prod.category}
                </span>
                <h2 className="mt-2 font-clinic-serif text-xl font-medium">{prod.name}</h2>
                <p className="mt-1 text-xs text-slate-600">{prod.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                  <p className="text-sm font-extrabold">{formatInr(prod.priceInr)}</p>
                  <p className="text-[11px] text-slate-500">{prod.stock} in pharmacy stock</p>
                </div>
                <button
                  type="button"
                  disabled={prod.stock <= 0}
                  onClick={() => setCart((p) => ({ ...p, [prod.id]: (p[prod.id] || 0) + 1 }))}
                  className="rounded-full bg-[#0B1B3B] px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-40"
                >
                  + Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-clinic-serif text-2xl font-medium">Your Care Bag</h2>
          {placedMsg && (
            <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
              {placedMsg}
            </div>
          )}
          {itemsInCart.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500">Add clinic skincare or oral care products to test synced pharmacy checkout.</p>
          ) : (
            <form onSubmit={submitOrder} className="mt-4 space-y-3">
              {itemsInCart.map((i) => (
                <div key={i.product.id} className="flex justify-between text-xs">
                  <span>
                    {i.product.name} × {i.qty}
                  </span>
                  <span className="font-bold">{formatInr(i.product.priceInr * i.qty)}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-slate-200 pt-3 text-sm font-extrabold">
                <span>Total</span>
                <span>{formatInr(total)}</span>
              </div>
              <input
                required
                value={customer.name}
                onChange={(e) => setCustomer((p) => ({ ...p, name: e.target.value }))}
                placeholder="Customer name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                required
                type="tel"
                value={customer.phone}
                onChange={(e) => setCustomer((p) => ({ ...p, phone: e.target.value }))}
                placeholder="Phone number"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#2B59C3] py-2.5 text-xs font-bold text-white"
              >
                Place Demo Pharmacy Order
              </button>
            </form>
          )}
        </div>
      </div>
    </ClinicPublicShell>
  );
}
