"use client";

import React, { useState } from "react";
import {
  Users,
  CalendarClock,
  Receipt,
  Tag,
  TrendingUp,
  MessageCircle,
  CheckCircle2,
  Plus,
  BellRing,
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
import { DashboardShell, type DashboardTab } from "@/components/shared/DashboardShell";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { BarTrendChart } from "@/components/shared/SimpleCharts";
import { trackDemoEvent } from "@/lib/analytics";
import type { YogaStyleName } from "@/lib/seed-data";

export function YogaDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("yoga", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("students");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "trial" | "active" | "renewal-due">("all");
  const [styleFilter, setStyleFilter] = useState<"All" | YogaStyleName>("All");
  const [noteEdits, setNoteEdits] = useState<Record<string, string>>({});

  // Register Student Form
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    phone: "",
    preferredStyle: "Hatha Yoga" as YogaStyleName,
    preferredShift: "Morning" as "Morning" | "Evening",
    planId: "yplan-month",
  });

  // Add Batch Form
  const [showAddBatch, setShowAddBatch] = useState(false);
  const [newBatch, setNewBatch] = useState({
    title: "",
    style: "Hatha Yoga" as YogaStyleName,
    shift: "Morning" as "Morning" | "Evening",
    time: "8:30 AM",
    capacity: "12",
  });

  // Add Promo Offer Form
  const [newOffer, setNewOffer] = useState({ code: "", title: "", discountLabel: "" });

  // Collect Custom Fee Form
  const [feeEntry, setFeeEntry] = useState({ studentId: "", mode: "UPI" as "UPI" | "Card" | "Cash" });

  const { state, setState } = store;
  const brandName = lead?.businessName || "Prana Wellness Studio";
  const accent = lead?.brandColors.primary || "#1E3523";

  const trials = state.students.filter((s) => s.status === "trial");
  const renewalsDue = state.students.filter((s) => s.status === "renewal-due");
  const paidSum = state.payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amountInr, 0);
  const dueSum = state.payments.filter((p) => p.status === "due").reduce((s, p) => s + p.amountInr, 0);

  const filteredStudents = state.students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.includes(search) ||
      s.focusGoal.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || s.status === statusFilter;
    const matchesStyle = styleFilter === "All" || s.preferredStyle === styleFilter;
    return matchesSearch && matchesStatus && matchesStyle;
  });

  const handleRegisterStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name.trim() || !newStudent.phone.trim()) return;
    const plan = state.plans.find((p) => p.id === newStudent.planId) || state.plans[0];
    const stuId = nextDemoId("ystu");

    setState((prev) => ({
      ...prev,
      students: [
        {
          id: stuId,
          name: newStudent.name.trim(),
          phone: newStudent.phone.trim(),
          preferredStyle: newStudent.preferredStyle,
          preferredShift: newStudent.preferredShift,
          planId: plan.id,
          status: "active",
          joinDate: todayIso(),
          renewalDate: futureIsoDays(30),
          classesAttended: 1,
          focusGoal: `${newStudent.preferredStyle} (${newStudent.preferredShift})`,
          progressNote: "Registered via studio admin software.",
          source: "Front Desk",
        },
        ...prev.students,
      ],
      payments: [
        {
          id: nextDemoId("YPAY"),
          studentId: stuId,
          studentName: newStudent.name.trim(),
          planName: plan.name,
          amountInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.payments,
      ],
      journeyFlags: { ...prev.journeyFlags, planActivated: true },
    }));

    setNewStudent({
      name: "",
      phone: "",
      preferredStyle: "Hatha Yoga",
      preferredShift: "Morning",
      planId: "yplan-month",
    });
    setShowAddStudent(false);
    trackDemoEvent({ event: "membership_completed", industry: "yoga", leadSlug: lead?.slug, feature: "admin_register_student" });
  };

  const convertTrialStudent = (stuId: string) => {
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const plan =
      state.plans.find((p) => p.id === stu.planId) ||
      (stu.preferredStyle === "Prenatal Yoga" ? state.plans[2] : state.plans[1]) ||
      state.plans[0];
    const msg = `Namaste ${stu.name}! Your ${plan.name} for ${stu.preferredStyle} (${stu.preferredShift} batch) at ${brandName} is now active. Fee receipt ${formatInr(plan.priceInr)} recorded.`;

    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === stuId
          ? { ...s, status: "active", planId: plan.id, renewalDate: futureIsoDays(30) }
          : s
      ),
      payments: [
        {
          id: nextDemoId("YPAY"),
          studentId: stu.id,
          studentName: stu.name,
          planName: plan.name,
          amountInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.payments,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${stu.name} (${stu.phone})`,
          templateName: "Trial Converted → Active Membership",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, planActivated: true },
    }));

    trackDemoEvent({ event: "membership_completed", industry: "yoga", leadSlug: lead?.slug, feature: "convert_yoga_trial" });
    openWhatsAppPreview({
      recipient: `${stu.name} (${stu.phone})`,
      templateName: "Trial Converted to Paid Membership",
      message: msg,
    });
  };

  const markAttendanceAndRemind = (stuId: string) => {
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const msg = `Namaste ${stu.name}, thank you for attending today's ${stu.preferredStyle} session at ${brandName}! Your next ${stu.preferredShift} mat is ready tomorrow.`;

    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === stuId ? { ...s, classesAttended: s.classesAttended + 1 } : s
      ),
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${stu.name} (${stu.phone})`,
          templateName: `${stu.preferredStyle} Class Reminder`,
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, attendanceAndReminderDone: true },
    }));

    openWhatsAppPreview({
      recipient: `${stu.name} (${stu.phone})`,
      templateName: "Simulated WhatsApp Class Reminder",
      message: msg,
    });
  };

  const sendRenewalReminder = (stuId: string) => {
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const plan = state.plans.find((p) => p.id === stu.planId) || state.plans[0];
    const msg = `Namaste ${stu.name}! Your ${plan?.name || "Yoga"} membership renews on ${stu.renewalDate}. Renew smoothly to retain your ${stu.preferredShift} ${stu.preferredStyle} mat!`;

    setState((prev) => ({
      ...prev,
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${stu.name} (${stu.phone})`,
          templateName: "Membership Renewal Reminder",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, attendanceAndReminderDone: true },
    }));

    openWhatsAppPreview({
      recipient: `${stu.name} (${stu.phone})`,
      templateName: "Automated Renewal WhatsApp",
      message: msg,
    });
  };

  const renewAndCollect = (stuId: string) => {
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const plan = state.plans.find((p) => p.id === stu.planId) || state.plans[1] || state.plans[0];
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === stuId ? { ...s, status: "active", renewalDate: futureIsoDays(30) } : s
      ),
      payments: [
        {
          id: nextDemoId("YPAY"),
          studentId: stu.id,
          studentName: stu.name,
          planName: `${plan.name} Renewal`,
          amountInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.payments,
      ],
    }));
  };

  const tabs: DashboardTab[] = [
    { id: "students", label: "Trials & Students", badge: trials.length > 0 ? `${trials.length} Trial` : state.students.length, icon: <Users className="h-4 w-4" /> },
    { id: "batches", label: "Batches, Capacity & Roll", badge: state.batches.length, icon: <CalendarClock className="h-4 w-4" /> },
    { id: "fees", label: "Renewals & Fee History", badge: renewalsDue.length > 0 ? `${renewalsDue.length} Due` : undefined, icon: <Receipt className="h-4 w-4" /> },
    { id: "offers", label: "Offers, Retreats & Store", badge: state.offers.filter((o) => o.active).length, icon: <Tag className="h-4 w-4" /> },
    { id: "analytics", label: "Analytics & WhatsApp", icon: <TrendingUp className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.trialOrBatchBooked) completedSteps.push("trial");
  if (state.journeyFlags.planActivated) completedSteps.push("enroll");
  if (state.journeyFlags.attendanceAndReminderDone) completedSteps.push("attend");

  const hathaCount = state.students.filter((s) => s.preferredStyle === "Hatha Yoga").length;
  const yinCount = state.students.filter((s) => s.preferredStyle === "Yin Yoga").length;
  const prenatalCount = state.students.filter((s) => s.preferredStyle === "Prenatal Yoga").length;

  return (
    <>
      <DashboardShell
        industry="yoga"
        brandName={brandName}
        subtitle="Hatha, Yin & Prenatal Studio Management Software (Sample Demo Data)"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search students, trials, phone..."
        accentColor={accent}
        onResetDemo={store.resetDemo}
        noticeBanner="Sample Studio Workspace: All schedules, fee amounts, and student rows are clearly marked sample records so you can test trial conversion, batch capacities, fee collection, and WhatsApp reminders freely."
      >
        {/* Dynamic KPI Strip */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { label: "Total Students", value: state.students.length, sub: `${hathaCount} Hatha • ${yinCount} Yin • ${prenatalCount} Prenatal` },
            { label: "Trial Enquiries", value: trials.length, sub: "Synced from website" },
            { label: "Morning / Evening Batches", value: state.batches.length, sub: `${state.batches.reduce((s, b) => s + b.bookedCount, 0)} mats booked` },
            { label: "Renewals Due", value: renewalsDue.length, sub: "1-click WhatsApp alerts" },
            { label: "Fees Collected (Sample)", value: formatInr(paidSum), sub: `${formatInr(dueSum)} pending` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{k.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold text-zinc-950">{k.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* TAB 1: TRIAL ENQUIRIES & STUDENT MANAGEMENT */}
        {activeTab === "students" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(["all", "trial", "active", "renewal-due"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusFilter === st ? "bg-[#1E3523] text-white" : "bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {st === "renewal-due" ? "Renewal Due" : st}
                    </button>
                  ))}
                  {(["All", "Hatha Yoga", "Yin Yoga", "Prenatal Yoga"] as const).map((sy) => (
                    <button
                      key={sy}
                      type="button"
                      onClick={() => setStyleFilter(sy)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        styleFilter === sy ? "bg-[#6B8E4E] text-white" : "bg-zinc-50 text-zinc-600 ring-1 ring-zinc-200"
                      }`}
                    >
                      {sy === "All" ? "All Styles" : sy.replace(" Yoga", "")}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddStudent((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3523] px-4 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Register Student
                </button>
              </div>

              {showAddStudent && (
                <form
                  onSubmit={handleRegisterStudent}
                  className="mt-4 grid gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-6"
                >
                  <input
                    required
                    value={newStudent.name}
                    onChange={(e) => setNewStudent((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Student name"
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    required
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Phone"
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                  />
                  <select
                    value={newStudent.preferredStyle}
                    onChange={(e) =>
                      setNewStudent((p) => ({ ...p, preferredStyle: e.target.value as YogaStyleName }))
                    }
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                  >
                    <option value="Hatha Yoga">Hatha Yoga</option>
                    <option value="Yin Yoga">Yin Yoga</option>
                    <option value="Prenatal Yoga">Prenatal Yoga</option>
                  </select>
                  <select
                    value={newStudent.preferredShift}
                    onChange={(e) =>
                      setNewStudent((p) => ({ ...p, preferredShift: e.target.value as "Morning" | "Evening" }))
                    }
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                  </select>
                  <select
                    value={newStudent.planId}
                    onChange={(e) => setNewStudent((p) => ({ ...p, planId: e.target.value }))}
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                  >
                    {state.plans.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name.replace(" (Sample)", "")} ({formatInr(p.priceInr)})
                      </option>
                    ))}
                  </select>
                  <button type="submit" className="rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white">
                    Save & Bill
                  </button>
                </form>
              )}

              <div className="mt-4 space-y-3">
                {filteredStudents.map((stu) => {
                  const plan = state.plans.find((p) => p.id === stu.planId);
                  return (
                    <div key={stu.id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-4 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-zinc-950">{stu.name}</span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                stu.status === "trial"
                                  ? "bg-amber-100 text-amber-900"
                                  : stu.status === "renewal-due"
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              {stu.status}
                            </span>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#3F5D2B] ring-1 ring-zinc-200">
                              {stu.preferredStyle} • {stu.preferredShift}
                            </span>
                            {stu.source && (
                              <span className="text-[10px] font-medium text-zinc-500">
                                via {stu.source}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] text-zinc-600">
                            {stu.phone} • {plan?.name || "Sample Plan"} •{" "}
                            <strong>{stu.classesAttended}</strong> classes attended • Renewal:{" "}
                            {stu.renewalDate}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">Goal: {stu.focusGoal}</p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {stu.status === "trial" && (
                            <button
                              type="button"
                              onClick={() => convertTrialStudent(stu.id)}
                              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800"
                            >
                              Convert Trial → Paid Plan
                            </button>
                          )}
                          {stu.status === "renewal-due" && (
                            <button
                              type="button"
                              onClick={() => sendRenewalReminder(stu.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white"
                            >
                              <BellRing className="h-3 w-3" /> Renewal Alert
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => markAttendanceAndRemind(stu.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#1E3523] px-3 py-1.5 text-[11px] font-bold text-white"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Mark Mat + WhatsApp
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <input
                          value={noteEdits[stu.id] ?? stu.progressNote}
                          onChange={(e) => setNoteEdits((p) => ({ ...p, [stu.id]: e.target.value }))}
                          className="flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = noteEdits[stu.id];
                            if (!updated) return;
                            setState((prev) => ({
                              ...prev,
                              students: prev.students.map((s) =>
                                s.id === stu.id ? { ...s, progressNote: updated } : s
                              ),
                            }));
                          }}
                          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-semibold"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MORNING & EVENING BATCH SCHEDULING + CAPACITY MANAGEMENT */}
        {activeTab === "batches" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
              <div>
                <h2 className="text-sm font-bold">Morning & Evening Batch Schedule & Mat Capacity</h2>
                <p className="text-[11px] text-zinc-500">
                  Changes here update live availability on the public website timetable.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddBatch((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full bg-[#1E3523] px-4 py-2 text-xs font-bold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add Batch
              </button>
            </div>

            {showAddBatch && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newBatch.title.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    batches: [
                      {
                        id: nextDemoId("ybat"),
                        title: newBatch.title.trim(),
                        style: newBatch.style,
                        shift: newBatch.shift,
                        mode: "Studio",
                        time: newBatch.time,
                        days: "Mon – Fri",
                        instructorId: prev.instructors[0].id,
                        level: newBatch.style === "Prenatal Yoga" ? "Trimester Safe" : "All Levels",
                        capacity: Number(newBatch.capacity) || 12,
                        bookedCount: 0,
                        description: "Added from Studio Management Software.",
                      },
                      ...prev.batches,
                    ],
                  }));
                  setNewBatch({ title: "", style: "Hatha Yoga", shift: "Morning", time: "8:30 AM", capacity: "12" });
                  setShowAddBatch(false);
                }}
                className="grid gap-2.5 rounded-2xl border border-zinc-200 bg-white p-4 sm:grid-cols-6"
              >
                <input
                  required
                  value={newBatch.title}
                  onChange={(e) => setNewBatch((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Batch name"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs sm:col-span-2"
                />
                <select
                  value={newBatch.style}
                  onChange={(e) => setNewBatch((p) => ({ ...p, style: e.target.value as YogaStyleName }))}
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                >
                  <option value="Hatha Yoga">Hatha Yoga</option>
                  <option value="Yin Yoga">Yin Yoga</option>
                  <option value="Prenatal Yoga">Prenatal Yoga</option>
                </select>
                <select
                  value={newBatch.shift}
                  onChange={(e) => setNewBatch((p) => ({ ...p, shift: e.target.value as "Morning" | "Evening" }))}
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                >
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                </select>
                <input
                  value={newBatch.time}
                  onChange={(e) => setNewBatch((p) => ({ ...p, time: e.target.value }))}
                  placeholder="Time"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-[#1E3523] px-3 py-2 text-xs font-bold text-white">
                  Create Batch
                </button>
              </form>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {state.batches.map((b) => {
                const ins = state.instructors.find((i) => i.id === b.instructorId);
                const fillPct = Math.min(100, Math.round((b.bookedCount / Math.max(1, b.capacity)) * 100));
                return (
                  <div key={b.id} className="rounded-2xl border border-zinc-200 bg-white p-5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                      <span className="text-[#3F5D2B]">
                        {b.style} • {b.shift} • {b.time} ({b.mode})
                      </span>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-0.5">
                        {b.bookedCount}/{b.capacity} mats
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-zinc-950">{b.title}</h3>
                    <p className="text-zinc-500">
                      {ins?.name} • {b.days}
                    </p>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100">
                      <div className="h-full rounded-full bg-[#6B8E4E] transition-all" style={{ width: `${fillPct}%` }} />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              batches: prev.batches.map((item) =>
                                item.id === b.id ? { ...item, capacity: Math.max(b.bookedCount, item.capacity - 1) } : item
                              ),
                            }))
                          }
                          className="rounded-lg border border-zinc-300 px-2.5 py-1 font-bold hover:bg-zinc-50"
                        >
                          -1 Cap
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              batches: prev.batches.map((item) =>
                                item.id === b.id ? { ...item, capacity: item.capacity + 1 } : item
                              ),
                            }))
                          }
                          className="rounded-lg border border-zinc-300 px-2.5 py-1 font-bold hover:bg-zinc-50"
                        >
                          +1 Cap
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openWhatsAppPreview({
                            recipient: `${b.title} Batch Group`,
                            templateName: `${b.shift} Class Reminder`,
                            message: `Namaste! Gentle reminder for ${b.title} (${b.style}) at ${b.time}. ${b.meetingLink ? `Online link: ${b.meetingLink}` : "Studio mats are sanitized & ready."}`,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-[#075E54] px-3 py-1.5 text-[11px] font-bold text-white"
                      >
                        <MessageCircle className="h-3 w-3" /> Send Batch Reminder
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: RENEWALS & FEE COLLECTION */}
        {activeTab === "fees" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Membership Renewals & Reminder Queue</h2>
              <div className="space-y-2.5">
                {state.students.map((stu) => (
                  <div key={stu.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {stu.name} ({stu.preferredStyle})
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Renewal Date: {stu.renewalDate} • Status:{" "}
                        <span className="font-semibold uppercase">{stu.status}</span>
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => sendRenewalReminder(stu.id)}
                        className="rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        WhatsApp Remind
                      </button>
                      <button
                        type="button"
                        onClick={() => renewAndCollect(stu.id)}
                        className="rounded-lg bg-[#1E3523] px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        Renew + Collect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Fee Collection & Payment History (Sample)</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const stu = state.students.find((s) => s.id === (feeEntry.studentId || state.students[0]?.id));
                  if (!stu) return;
                  const plan = state.plans.find((p) => p.id === stu.planId) || state.plans[0];
                  setState((prev) => ({
                    ...prev,
                    payments: [
                      {
                        id: nextDemoId("YPAY"),
                        studentId: stu.id,
                        studentName: stu.name,
                        planName: plan.name,
                        amountInr: plan.priceInr,
                        mode: feeEntry.mode,
                        status: "paid",
                        date: todayIso(),
                      },
                      ...prev.payments,
                    ],
                  }));
                }}
                className="flex flex-wrap gap-2 rounded-xl bg-zinc-50 p-3 text-xs"
              >
                <select
                  value={feeEntry.studentId || state.students[0]?.id || ""}
                  onChange={(e) => setFeeEntry((p) => ({ ...p, studentId: e.target.value }))}
                  className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5"
                >
                  {state.students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.preferredStyle})
                    </option>
                  ))}
                </select>
                <select
                  value={feeEntry.mode}
                  onChange={(e) => setFeeEntry((p) => ({ ...p, mode: e.target.value as "UPI" | "Card" | "Cash" }))}
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5"
                >
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Cash">Cash</option>
                </select>
                <button type="submit" className="rounded-lg bg-[#1E3523] px-3 py-1.5 font-bold text-white">
                  Record Fee
                </button>
              </form>

              <div className="space-y-2">
                {state.payments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {p.studentName} — {p.planName}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {p.id} • {p.date} • {p.mode}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatInr(p.amountInr)}</span>
                      {p.status === "paid" ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                          Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              payments: prev.payments.map((pay) =>
                                pay.id === p.id ? { ...pay, status: "paid" } : pay
                              ),
                            }))
                          }
                          className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          Collect
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: OFFERS, PROMOTIONS & STORE */}
        {activeTab === "offers" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Offers & Promotional Campaigns (Live on Public Site)</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newOffer.code.trim() || !newOffer.title.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    offers: [
                      {
                        id: nextDemoId("yoff"),
                        code: newOffer.code.toUpperCase().trim(),
                        title: newOffer.title.trim(),
                        discountLabel: newOffer.discountLabel.trim() || "15% Off",
                        active: true,
                        redemptions: 0,
                      },
                      ...prev.offers,
                    ],
                  }));
                  setNewOffer({ code: "", title: "", discountLabel: "" });
                }}
                className="mt-3 grid gap-2 sm:grid-cols-3"
              >
                <input
                  required
                  value={newOffer.code}
                  onChange={(e) => setNewOffer((p) => ({ ...p, code: e.target.value }))}
                  placeholder="Code (e.g. YIN20)"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  value={newOffer.title}
                  onChange={(e) => setNewOffer((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Campaign title"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-[#1E3523] px-3 py-2 text-xs font-bold text-white">
                  Launch Offer
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {state.offers.map((o) => (
                  <div key={o.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {o.code} — {o.title}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {o.discountLabel} • {o.redemptions} redemptions
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          offers: prev.offers.map((item) =>
                            item.id === o.id ? { ...item, active: !item.active } : item
                          ),
                        }))
                      }
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        o.active ? "bg-emerald-100 text-emerald-900" : "bg-zinc-200 text-zinc-600"
                      }`}
                    >
                      {o.active ? "Active" : "Paused"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Workshops, Corporate Enquiries & Store Orders</h2>
              <div className="space-y-2">
                {state.orders.map((ord) => (
                  <div key={ord.id} className="flex justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {ord.id} • {ord.customerName}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {ord.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
                      </p>
                    </div>
                    <span className="font-bold">{formatInr(ord.totalInr)}</span>
                  </div>
                ))}
                {state.corporateEnquiries.map((c) => (
                  <div key={c.id} className="flex justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">{c.companyName}</p>
                      <p className="text-[11px] text-zinc-500">{c.preference}</p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BUSINESS ANALYTICS & WHATSAPP LOG */}
        {activeTab === "analytics" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5">
              <div>
                <h2 className="text-sm font-bold">Practitioner Distribution by Yoga Style</h2>
                <BarTrendChart
                  accentColor="#6B8E4E"
                  data={[
                    { label: "Hatha", value: hathaCount },
                    { label: "Yin", value: yinCount },
                    { label: "Prenatal", value: prenatalCount },
                  ]}
                />
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <h2 className="text-sm font-bold">Batch Seat Utilization</h2>
                <BarTrendChart
                  accentColor="#1E3523"
                  data={state.batches.map((b) => ({
                    label: `${b.style.split(" ")[0]} ${b.shift[0]}`,
                    value: Math.round((b.bookedCount / Math.max(1, b.capacity)) * 100),
                    display: `${b.bookedCount}/${b.capacity}`,
                  }))}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Automated WhatsApp History (Simulated)</h2>
              <div className="mt-3 space-y-2.5">
                {state.whatsappLog.map((w) => (
                  <div key={w.id} className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs">
                    <div className="flex justify-between font-bold text-emerald-950">
                      <span>{w.templateName}</span>
                      <span className="text-[10px] font-medium text-emerald-800">{w.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-zinc-600">To: {w.recipient}</p>
                    <p className="mt-1 text-zinc-800">{w.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="yoga"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
