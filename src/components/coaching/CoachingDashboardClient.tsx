"use client";

import React, { useState } from "react";
import {
  UserPlus,
  Users,
  IndianRupee,
  ClipboardCheck,
  TrendingUp,
  MessageCircle,
  CheckCircle2,
  Plus,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview, futureIsoDays, nextDemoId} from "@/lib/demo-store";
import { DashboardShell, type DashboardTab } from "@/components/shared/DashboardShell";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { BarTrendChart } from "@/components/shared/SimpleCharts";
import { trackDemoEvent } from "@/lib/analytics";

export function CoachingDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("coaching", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("leads");
  const [search, setSearch] = useState("");
  const [newTest, setNewTest] = useState({ title: "", batchId: "bat-upsc-a", maxMarks: "100", avg: "76" });

  const { state, setState } = store;
  const brandName = lead?.businessName || "Vidya Shikhar Academy";
  const accent = lead?.brandColors.primary || "#133427";

  const collectedFees = state.students.reduce((s, st) => s + st.paidFeeInr, 0);
  const pendingFees = state.installments
    .filter((i) => i.status !== "paid")
    .reduce((s, i) => s + i.amountInr, 0);

  const enrollLead = (leadId: string) => {
    const leadItem = state.leads.find((l) => l.id === leadId);
    if (!leadItem || leadItem.stage === "enrolled") return;
    const course = state.courses.find((c) => c.id === leadItem.courseId) || state.courses[0];
    const batch = state.batches.find((b) => b.track === course.track) || state.batches[0];
    const stuId = nextDemoId("cstu");
    const firstPart = Math.round(course.feeInr / 2);
    const waMsg = `Welcome to ${brandName}! ${leadItem.studentName} is enrolled in ${batch.name} (${batch.timing}, ${batch.classroom}). 1st installment ${formatInr(firstPart)} recorded.`;

    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === leadId ? { ...l, stage: "enrolled" } : l)),
      batches: prev.batches.map((b) =>
        b.id === batch.id ? { ...b, studentCount: b.studentCount + 1 } : b
      ),
      students: [
        {
          id: stuId,
          name: leadItem.studentName,
          parentPhone: leadItem.phone,
          batchId: batch.id,
          courseTitle: course.title,
          totalFeeInr: course.feeInr,
          scholarshipPct: 0,
          paidFeeInr: firstPart,
          attendancePct: 100,
          lastScorePct: 80,
          status: "active",
        },
        ...prev.students,
      ],
      installments: [
        {
          id: nextDemoId("INS") + "A",
          studentId: stuId,
          studentName: leadItem.studentName,
          dueDate: todayIso(),
          amountInr: firstPart,
          status: "paid",
          mode: "UPI",
        },
        {
          id: nextDemoId("INS") + "B",
          studentId: stuId,
          studentName: leadItem.studentName,
          dueDate: futureIsoDays(30),
          amountInr: course.feeInr - firstPart,
          status: "pending",
        },
        ...prev.installments,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${leadItem.parentName} (${leadItem.phone})`,
          templateName: "Admission Confirmation & Batch Details",
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, studentEnrolled: true },
    }));

    trackDemoEvent({ event: "membership_completed", industry: "coaching", leadSlug: lead?.slug, feature: "enroll_student" });
    openWhatsAppPreview({
      recipient: `${leadItem.parentName} (${leadItem.phone})`,
      templateName: "Batch Enrollment Confirmed",
      message: waMsg,
    });
  };

  const collectInstallment = (instId: string) => {
    const inst = state.installments.find((i) => i.id === instId);
    if (!inst || inst.status === "paid") return;

    setState((prev) => ({
      ...prev,
      installments: prev.installments.map((i) =>
        i.id === instId ? { ...i, status: "paid", mode: "UPI" } : i
      ),
      students: prev.students.map((st) =>
        st.id === inst.studentId
          ? { ...st, paidFeeInr: st.paidFeeInr + inst.amountInr, status: "active" }
          : st
      ),
      journeyFlags: { ...prev.journeyFlags, feeAndReportTracked: true },
    }));
  };

  const markAbsentAndAlertParent = (studentId: string) => {
    const stu = state.students.find((s) => s.id === studentId);
    if (!stu) return;
    const msg = `Parent Alert (${brandName}): ${stu.name} was marked ABSENT in today's batch session. Current attendance: ${Math.max(50, stu.attendancePct - 2)}%.`;

    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, attendancePct: Math.max(50, s.attendancePct - 2) } : s
      ),
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `Parent of ${stu.name} (${stu.parentPhone})`,
          templateName: "Parent Attendance Alert",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, feeAndReportTracked: true },
    }));

    openWhatsAppPreview({
      recipient: `Parent of ${stu.name} (${stu.parentPhone})`,
      templateName: "Automated Parent Absent Alert",
      message: msg,
    });
  };

  const tabs: DashboardTab[] = [
    { id: "leads", label: "Leads & Admissions", badge: state.leads.length, icon: <UserPlus className="h-4 w-4" /> },
    { id: "students", label: "Students, Batches & Roll", badge: state.students.length, icon: <Users className="h-4 w-4" /> },
    { id: "fees", label: "Fees & Scholarships", badge: pendingFees > 0 ? "Due" : undefined, icon: <IndianRupee className="h-4 w-4" /> },
    { id: "exams", label: "Exams & Study Notes", badge: state.tests.length, icon: <ClipboardCheck className="h-4 w-4" /> },
    { id: "analytics", label: "Performance & WhatsApp", icon: <TrendingUp className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.enquirySubmitted) completedSteps.push("enquiry");
  if (state.journeyFlags.studentEnrolled) completedSteps.push("enroll");
  if (state.journeyFlags.feeAndReportTracked) completedSteps.push("track");

  return (
    <>
      <DashboardShell
        industry="coaching"
        brandName={brandName}
        subtitle="Admissions CRM, Fee Installments & Exam Analytics OS"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search enquiries, students, batches..."
        accentColor={accent}
        onResetDemo={store.resetDemo}
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Admission Enquiries", value: state.leads.length, sub: "Synced from demo forms" },
            { label: "Enrolled Students", value: state.students.length, sub: `${state.batches.length} active classrooms` },
            { label: "Tuition Collected", value: formatInr(collectedFees), sub: `${formatInr(pendingFees)} pending` },
            { label: "Tests & Materials", value: state.tests.length + state.materials.length, sub: "Weekly scorecards live" },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{k.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold">{k.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* TAB 1: LEADS & ADMISSIONS */}
        {activeTab === "leads" && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Enquiry & Demo Class Pipeline</h2>
            <div className="mt-4 space-y-2.5">
              {state.leads
                .filter(
                  (l) =>
                    l.studentName.toLowerCase().includes(search.toLowerCase()) ||
                    l.track.toLowerCase().includes(search.toLowerCase())
                )
                .map((leadItem) => (
                  <div key={leadItem.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-zinc-950">{leadItem.studentName}</span>
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-900">
                          {leadItem.stage}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        {leadItem.track} • {leadItem.preferredSlot} • Parent: {leadItem.parentName} ({leadItem.phone})
                      </p>
                    </div>
                    {leadItem.stage !== "enrolled" ? (
                      <button
                        type="button"
                        onClick={() => enrollLead(leadItem.id)}
                        className="rounded-lg bg-[#133427] px-3.5 py-1.5 text-[11px] font-bold text-white"
                      >
                        Enroll Into Batch & Generate Fee Plan
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Enrolled
                      </span>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 2: STUDENTS, BATCHES & ATTENDANCE */}
        {activeTab === "students" && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {state.batches.map((b) => {
                const fac = state.faculty.find((f) => f.id === b.facultyId);
                return (
                  <div key={b.id} className="rounded-2xl border border-zinc-200 bg-white p-4 text-xs">
                    <p className="font-mono-code text-[10px] font-bold text-emerald-800">{b.classroom} • {b.timing}</p>
                    <h3 className="mt-1 font-bold text-zinc-950">{b.name}</h3>
                    <p className="text-[11px] text-zinc-500">{fac?.name}</p>
                    <p className="mt-2 font-bold">
                      {b.studentCount}/{b.capacity} Students
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Student Attendance & Parent Alerts</h2>
              <div className="mt-3 space-y-2.5">
                {state.students
                  .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
                  .map((stu) => (
                    <div key={stu.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs">
                      <div>
                        <p className="font-bold">{stu.name}</p>
                        <p className="text-[11px] text-zinc-500">
                          {stu.courseTitle} • Attendance: <strong>{stu.attendancePct}%</strong> • Latest Test:{" "}
                          <strong>{stu.lastScorePct}%</strong>
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              students: prev.students.map((s) =>
                                s.id === stu.id
                                  ? { ...s, attendancePct: Math.min(100, s.attendancePct + 1) }
                                  : s
                              ),
                              journeyFlags: { ...prev.journeyFlags, feeAndReportTracked: true },
                            }))
                          }
                          className="rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-900"
                        >
                          Mark Present
                        </button>
                        <button
                          type="button"
                          onClick={() => markAbsentAndAlertParent(stu.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          <MessageCircle className="h-3 w-3" /> Absent → Alert Parent
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FEES, INSTALLMENTS & SCHOLARSHIPS */}
        {activeTab === "fees" && (
          <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Fee Installment Tracker</h2>
              <div className="mt-3 space-y-2.5">
                {state.installments.map((ins) => (
                  <div key={ins.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {ins.studentName} ({ins.id})
                      </p>
                      <p className="text-[11px] text-zinc-500">Due: {ins.dueDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatInr(ins.amountInr)}</span>
                      {ins.status === "paid" ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                          Paid ({ins.mode || "UPI"})
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => collectInstallment(ins.id)}
                            className="rounded-lg bg-[#133427] px-2.5 py-1 text-[11px] font-bold text-white"
                          >
                            Collect UPI
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openWhatsAppPreview({
                                recipient: ins.studentName,
                                templateName: "Installment Fee Reminder",
                                message: `Namaste from ${brandName}! Fee installment of ${formatInr(ins.amountInr)} is due on ${ins.dueDate}. Pay conveniently via institute UPI.`,
                              })
                            }
                            className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-[11px] font-semibold"
                          >
                            Remind
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Active Scholarship Rules</h2>
              <div className="mt-3 space-y-2.5">
                {state.scholarships.map((sch) => (
                  <div key={sch.id} className="rounded-xl bg-zinc-50 p-3 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>{sch.name}</span>
                      <span className="text-emerald-700">{sch.discountPct}% Off</span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">{sch.criteria}</p>
                    <p className="mt-1 text-[11px] font-semibold">{sch.awardedCount} students awarded</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: EXAMS & STUDY MATERIALS */}
        {activeTab === "exams" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Weekly Tests & Scorecards</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newTest.title.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    tests: [
                      {
                        id: nextDemoId("tst"),
                        title: newTest.title.trim(),
                        batchId: newTest.batchId,
                        date: todayIso(),
                        maxMarks: Number(newTest.maxMarks) || 100,
                        averageScore: Number(newTest.avg) || 75,
                        topperName: prev.students[0]?.name || "Topper",
                        topperScore: Math.min(Number(newTest.maxMarks) || 100, (Number(newTest.avg) || 75) + 18),
                        published: true,
                      },
                      ...prev.tests,
                    ],
                    journeyFlags: { ...prev.journeyFlags, feeAndReportTracked: true },
                  }));
                  setNewTest({ title: "", batchId: "bat-upsc-a", maxMarks: "100", avg: "76" });
                }}
                className="mt-3 grid gap-2 rounded-xl bg-zinc-50 p-3 sm:grid-cols-4"
              >
                <input
                  required
                  value={newTest.title}
                  onChange={(e) => setNewTest((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Test title"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-2"
                />
                <input
                  type="number"
                  value={newTest.avg}
                  onChange={(e) => setNewTest((p) => ({ ...p, avg: e.target.value }))}
                  placeholder="Avg score"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#133427] px-3 py-1.5 text-xs font-bold text-white">
                  <Plus className="h-3 w-3" /> Publish
                </button>
              </form>

              <div className="mt-3 space-y-2">
                {state.tests.map((t) => (
                  <div key={t.id} className="rounded-xl bg-zinc-50 p-3 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>{t.title}</span>
                      <span>
                        Avg: {t.averageScore}/{t.maxMarks}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      Batch Topper: <strong>{t.topperName}</strong> ({t.topperScore}/{t.maxMarks}) • {t.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Study Material Distribution</h2>
              <div className="mt-3 space-y-2.5">
                {state.materials.map((m) => (
                  <div key={m.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">{m.title}</p>
                      <p className="text-[11px] text-zinc-500">
                        {m.track} • {m.format} • {m.pagesOrCount}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 font-bold ring-1 ring-zinc-200">
                      {m.downloads} reads
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ANALYTICS & PARENT WHATSAPP */}
        {activeTab === "analytics" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Student Test Score Snapshot</h2>
              <BarTrendChart
                accentColor="#133427"
                data={state.students.map((s) => ({
                  label: s.name.split(" ")[0],
                  value: s.lastScorePct,
                  display: `${s.lastScorePct}%`,
                }))}
              />
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Parent & Student WhatsApp Log</h2>
              <div className="mt-3 space-y-2">
                {state.whatsappLog.map((w) => (
                  <div key={w.id} className="rounded-xl bg-emerald-50/70 p-3 text-xs">
                    <p className="font-bold text-emerald-950">{w.templateName}</p>
                    <p className="text-[11px] text-zinc-600">To: {w.recipient}</p>
                    <p className="mt-1 text-zinc-800">{w.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="coaching"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
