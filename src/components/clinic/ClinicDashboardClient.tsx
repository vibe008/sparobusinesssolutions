"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Stethoscope,
  Receipt,
  ShoppingBag,
  MessageCircle,
  FileText,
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

export function ClinicDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("clinic", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("appointments");
  const [branchFilter, setBranchFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Digital Prescription Modal State
  const [rxTargetAptId, setRxTargetAptId] = useState<string | null>(null);
  const [rxForm, setRxForm] = useState({
    diagnosis: "Demo Evaluation: Mild seasonal skin barrier sensitivity",
    vitals: "BP 118/78 mmHg • Temp 98.4°F",
    med1: "Ceramide Repair Moisturizer (Demo)",
    med1Dose: "Apply twice daily • 21 days",
    med2: "Mineral Broad-Spectrum SPF 50 (Demo)",
    med2Dose: "Every morning • Ongoing",
    followUpDays: 14,
  });

  // New Patient Form
  const [newPatient, setNewPatient] = useState({ name: "", age: "30", phone: "", note: "" });

  const { state, setState } = store;
  const brandName = lead?.businessName || "Aarogya Care Atelier";
  const accent = lead?.brandColors.accent || "#2B59C3";

  const branchFilteredAppointments = state.appointments.filter((a) => {
    const matchBranch = branchFilter === "all" || a.branchId === branchFilter;
    const matchSearch =
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      a.serviceTitle.toLowerCase().includes(search.toLowerCase());
    return matchBranch && matchSearch;
  });

  const branchFilteredPatients = state.patients.filter((p) => {
    const matchBranch = branchFilter === "all" || p.branchId === branchFilter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.phone.includes(search);
    return matchBranch && matchSearch;
  });

  const paidRevenue = state.invoices.reduce((s, inv) => s + inv.paidInr, 0);
  const pendingBills = state.invoices.reduce((s, inv) => s + Math.max(0, inv.totalInr - inv.paidInr), 0);

  const handleConfirmAppointment = (aptId: string) => {
    const apt = state.appointments.find((a) => a.id === aptId);
    if (!apt) return;
    const msg = `Hello ${apt.patientName}, your appointment (${apt.id}) with ${apt.doctorName} on ${apt.date} at ${apt.slot} is CONFIRMED at ${brandName}.`;

    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === aptId ? { ...a, status: "confirmed" } : a
      ),
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${apt.patientName} (${apt.phone})`,
          templateName: "Appointment Confirmation",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
    }));

    openWhatsAppPreview({
      recipient: `${apt.patientName} (${apt.phone})`,
      templateName: "Appointment Confirmation",
      message: msg,
    });
  };

  const handleSavePrescriptionAndInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const apt = state.appointments.find((a) => a.id === rxTargetAptId);
    if (!apt) return;

    const doc = state.doctors.find((d) => d.id === apt.doctorId);
    const fee = doc?.feeInr || 600;
    const followUpDate = futureIsoDays(rxForm.followUpDays);
    const rxId = nextDemoId("RX");
    const invId = nextDemoId("INV-C");
    const waMsg = `Hello ${apt.patientName}, thank you for visiting ${brandName}. Your digital Rx (${rxId}) & invoice (${invId}) are ready. Follow-up is scheduled for ${followUpDate}.`;

    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === apt.id ? { ...a, status: "completed" } : a
      ),
      prescriptions: [
        {
          id: rxId,
          appointmentId: apt.id,
          patientId: apt.patientId,
          patientName: apt.patientName,
          doctorName: apt.doctorName,
          date: todayIso(),
          diagnosis: rxForm.diagnosis,
          vitals: rxForm.vitals,
          medicines: [
            { name: rxForm.med1, dosage: rxForm.med1Dose, duration: "As advised" },
            { name: rxForm.med2, dosage: rxForm.med2Dose, duration: "As advised" },
          ],
          followUpDays: rxForm.followUpDays,
          followUpDate,
        },
        ...prev.prescriptions,
      ],
      invoices: [
        {
          id: invId,
          patientId: apt.patientId,
          patientName: apt.patientName,
          branchId: apt.branchId,
          items: [apt.serviceTitle],
          totalInr: fee,
          paidInr: fee,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.invoices,
      ],
      followUps: [
        {
          id: nextDemoId("fu"),
          patientId: apt.patientId,
          patientName: apt.patientName,
          phone: apt.phone,
          dueDate: followUpDate,
          reason: `Post-visit review (${apt.serviceTitle})`,
          status: "scheduled",
        },
        ...prev.followUps,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${apt.patientName} (${apt.phone})`,
          templateName: "Digital Rx + Follow-Up Scheduled",
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: {
        ...prev.journeyFlags,
        consultRecorded: true,
        invoiceAndFollowUpCreated: true,
      },
    }));

    setRxTargetAptId(null);
    trackDemoEvent({
      event: "feature_interacted",
      industry: "clinic",
      leadSlug: lead?.slug,
      feature: "clinic_rx_and_invoice",
    });

    openWhatsAppPreview({
      recipient: `${apt.patientName} (${apt.phone})`,
      templateName: "Visit Summary, Invoice & Follow-Up",
      message: waMsg,
    });
  };

  const tabs: DashboardTab[] = [
    { id: "appointments", label: "Appointments & Calendar", badge: branchFilteredAppointments.length, icon: <CalendarDays className="h-4 w-4" /> },
    { id: "patients", label: "Patients & Digital Rx", badge: state.prescriptions.length, icon: <FileText className="h-4 w-4" /> },
    { id: "doctors", label: "Doctors & Slots", icon: <Stethoscope className="h-4 w-4" /> },
    { id: "billing", label: "Billing & Follow-Ups", badge: state.followUps.length, icon: <Receipt className="h-4 w-4" /> },
    { id: "shop", label: "Pharmacy, Offers & Staff", badge: state.orders.length, icon: <ShoppingBag className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.appointmentBooked) completedSteps.push("book");
  if (state.journeyFlags.consultRecorded) completedSteps.push("confirm");
  if (state.journeyFlags.invoiceAndFollowUpCreated) completedSteps.push("invoice");

  return (
    <>
      <DashboardShell
        industry="clinic"
        brandName={brandName}
        subtitle="Multi-Branch Clinical Practice OS"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search fictional patients, doctors..."
        accentColor={accent}
        onResetDemo={store.resetDemo}
        noticeBanner="Demonstration Notice: All patients, prescriptions, and clinical logs in this dashboard use strictly fictional demo records for workflow evaluation only — not a live HIPAA/DISHA-certified production EHR."
        topRightExtra={
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            aria-label="Filter clinic branch"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold text-zinc-700"
          >
            <option value="all">All Branches</option>
            {state.branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        }
      >
        {/* KPIs */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Scheduled Visits", value: branchFilteredAppointments.length, sub: "Live website + OPD sync" },
            { label: "Digital Rx Issued", value: state.prescriptions.length, sub: "With follow-up triggers" },
            { label: "Collected Billing", value: formatInr(paidRevenue), sub: `${formatInr(pendingBills)} due` },
            { label: "Care Store Orders", value: state.orders.length, sub: `${state.campaigns.filter((c) => c.active).length} active campaigns` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{k.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold">{k.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* TAB 1: APPOINTMENTS & CALENDAR */}
        {activeTab === "appointments" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Doctor Slot Calendar & Consultation Queue</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-500">
                      <th className="py-2 pr-4">Slot & Date</th>
                      <th className="py-2 pr-4">Patient (Fictional)</th>
                      <th className="py-2 pr-4">Doctor & Service</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2">Workflow Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {branchFilteredAppointments.map((apt) => {
                      const branch = state.branches.find((b) => b.id === apt.branchId);
                      return (
                        <tr key={apt.id}>
                          <td className="py-3 pr-4">
                            <p className="font-bold text-zinc-950">{apt.slot}</p>
                            <p className="font-mono-code text-[11px] text-zinc-500">
                              {apt.date} • {branch?.name.split(" ")[0]}
                            </p>
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-bold">{apt.patientName}</p>
                            <p className="text-[11px] text-zinc-500">{apt.phone}</p>
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-semibold">{apt.doctorName}</p>
                            <p className="text-[11px] text-zinc-500">{apt.serviceTitle}</p>
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                apt.status === "completed"
                                  ? "bg-emerald-100 text-emerald-900"
                                  : apt.status === "confirmed"
                                  ? "bg-blue-100 text-blue-900"
                                  : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {apt.status}
                            </span>
                          </td>
                          <td className="py-3">
                            <div className="flex flex-wrap gap-1.5">
                              {apt.status === "requested" && (
                                <button
                                  type="button"
                                  onClick={() => handleConfirmAppointment(apt.id)}
                                  className="rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-bold text-white"
                                >
                                  Confirm & WhatsApp
                                </button>
                              )}
                              {apt.status !== "completed" && (
                                <button
                                  type="button"
                                  onClick={() => setRxTargetAptId(apt.id)}
                                  className="rounded-lg bg-[#2B59C3] px-2.5 py-1 text-[11px] font-bold text-white"
                                >
                                  Consult + Digital Rx & Bill
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PATIENTS & DIGITAL RX */}
        {activeTab === "patients" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Fictional Patient Registry</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPatient.name.trim() || !newPatient.phone.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    patients: [
                      {
                        id: nextDemoId("pat"),
                        name: newPatient.name.trim(),
                        age: Number(newPatient.age) || 30,
                        phone: newPatient.phone.trim(),
                        branchId: branchFilter === "all" ? prev.branches[0].id : branchFilter,
                        lastVisit: todayIso(),
                        tags: ["Walk-In Demo"],
                        medicalNote: newPatient.note || "Fictional clinic walk-in profile.",
                      },
                      ...prev.patients,
                    ],
                  }));
                  setNewPatient({ name: "", age: "30", phone: "", note: "" });
                }}
                className="grid gap-2 rounded-xl bg-zinc-50 p-3 sm:grid-cols-4"
              >
                <input
                  required
                  value={newPatient.name}
                  onChange={(e) => setNewPatient((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Patient name"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  required
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  value={newPatient.note}
                  onChange={(e) => setNewPatient((p) => ({ ...p, note: e.target.value }))}
                  placeholder="Visit note"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-bold text-white">
                  <Plus className="h-3 w-3" /> Register
                </button>
              </form>

              <div className="space-y-2.5">
                {branchFilteredPatients.map((p) => (
                  <div key={p.id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>
                        {p.name} ({p.age}y)
                      </span>
                      <span className="text-zinc-500">Last visit: {p.lastVisit}</span>
                    </div>
                    <p className="mt-1 text-zinc-600">{p.medicalNote}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Demo Digital Prescriptions</h2>
              <div className="mt-3 space-y-3">
                {state.prescriptions.map((rx) => (
                  <div key={rx.id} className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 text-xs">
                    <div className="flex items-center justify-between font-bold text-[#0B1B3B]">
                      <span>
                        {rx.id} • {rx.patientName}
                      </span>
                      <span className="font-mono-code text-[11px]">{rx.date}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-zinc-600">
                      {rx.doctorName} • {rx.vitals}
                    </p>
                    <p className="mt-2 font-semibold text-zinc-900">{rx.diagnosis}</p>
                    <ul className="mt-2 space-y-1 text-[11px] text-zinc-700">
                      {rx.medicines.map((m) => (
                        <li key={m.name}>
                          • <strong>{m.name}</strong> — {m.dosage}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[11px] font-bold text-emerald-700">
                      Follow-up Scheduled: {rx.followUpDate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DOCTORS & SLOT AVAILABILITY */}
        {activeTab === "doctors" && (
          <div className="grid gap-4 md:grid-cols-3">
            {state.doctors.map((doc) => (
              <div key={doc.id} className="rounded-2xl border border-zinc-200 bg-white p-5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-950">{doc.name}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        doctors: prev.doctors.map((d) =>
                          d.id === doc.id ? { ...d, availableToday: !d.availableToday } : d
                        ),
                      }))
                    }
                    className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                      doc.availableToday ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {doc.availableToday ? "Available Today" : "Marked Away"}
                  </button>
                </div>
                <p className="mt-1 text-zinc-600">{doc.specialty}</p>
                <p className="mt-2 font-semibold">Consult Fee: {formatInr(doc.feeInr)}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {doc.slots.map((s) => (
                    <span key={s} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: BILLING, FOLLOW-UPS & ANALYTICS */}
        {activeTab === "billing" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Patient Billing & Invoices</h2>
              <div className="mt-3 space-y-2.5">
                {state.invoices.map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {inv.id} — {inv.patientName}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {inv.items.join(", ")} • {inv.mode}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatInr(inv.totalInr)}</span>
                      {inv.status === "paid" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" /> Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              invoices: prev.invoices.map((i) =>
                                i.id === inv.id ? { ...i, paidInr: i.totalInr, status: "paid" } : i
                              ),
                            }))
                          }
                          className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          Mark Paid
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <h2 className="text-sm font-bold">Scheduled Follow-Ups & Feedback</h2>
                <div className="mt-3 space-y-2.5">
                  {state.followUps.map((fu) => (
                    <div key={fu.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 p-3 text-xs">
                      <div>
                        <p className="font-bold">
                          {fu.patientName} • Due {fu.dueDate}
                        </p>
                        <p className="text-[11px] text-zinc-500">{fu.reason}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            const msg = `Hi ${fu.patientName}, friendly check-in from ${brandName} regarding your scheduled follow-up on ${fu.dueDate}. How are you feeling today?`;
                            setState((prev) => ({
                              ...prev,
                              followUps: prev.followUps.map((f) =>
                                f.id === fu.id ? { ...f, status: "reminded" } : f
                              ),
                            }));
                            openWhatsAppPreview({
                              recipient: `${fu.patientName} (${fu.phone})`,
                              templateName: "Follow-Up & Feedback Check-In",
                              message: msg,
                            });
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          <MessageCircle className="h-3 w-3" /> Send Reminder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <h2 className="text-sm font-bold">Clinic Activity Breakdown</h2>
                <BarTrendChart
                  accentColor="#2B59C3"
                  data={[
                    { label: "Appts", value: state.appointments.length },
                    { label: "Rx", value: state.prescriptions.length },
                    { label: "Invoices", value: state.invoices.length },
                    { label: "Follow-ups", value: state.followUps.length },
                  ]}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PHARMACY, CAMPAIGNS & STAFF */}
        {activeTab === "shop" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Pharmacy Orders & Inventory</h2>
              <div className="mt-3 space-y-2">
                {state.orders.map((ord) => (
                  <div key={ord.id} className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {ord.id} • {ord.customerName}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {ord.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          orders: prev.orders.map((o) =>
                            o.id === ord.id
                              ? { ...o, status: o.status === "placed" ? "dispatched" : "delivered" }
                              : o
                          ),
                        }))
                      }
                      className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase text-blue-900"
                    >
                      {ord.status}
                    </button>
                  </div>
                ))}
              </div>
              <h3 className="mt-5 text-xs font-bold uppercase text-zinc-500">Staff Roster</h3>
              <div className="mt-2 space-y-2">
                {state.staff.map((s) => (
                  <div key={s.id} className="flex justify-between rounded-xl bg-zinc-50 px-3 py-2 text-xs">
                    <span>
                      <strong>{s.name}</strong> — {s.role}
                    </span>
                    <span className="text-zinc-500">{s.shift}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Health Campaigns & Offers</h2>
              <div className="mt-3 space-y-2.5">
                {state.campaigns.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">{c.title}</p>
                      <p className="text-[11px] text-zinc-500">
                        Code: {c.offerCode} • {c.discountText}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          campaigns: prev.campaigns.map((item) =>
                            item.id === c.id ? { ...item, active: !item.active } : item
                          ),
                        }))
                      }
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        c.active ? "bg-emerald-100 text-emerald-900" : "bg-zinc-200 text-zinc-600"
                      }`}
                    >
                      {c.active ? "Running" : "Paused"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DashboardShell>

      {/* Consultation & Digital Rx Modal */}
      {rxTargetAptId && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Digital Consultation & Prescription"
        >
          <form
            onSubmit={handleSavePrescriptionAndInvoice}
            className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 text-zinc-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <div>
                <p className="font-mono-code text-[10px] uppercase text-blue-700">
                  Demo Consultation Note & Rx Builder
                </p>
                <h3 className="text-lg font-bold">Record Visit, Digital Rx & Bill</h3>
              </div>
              <button
                type="button"
                onClick={() => setRxTargetAptId(null)}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-zinc-500 hover:bg-zinc-100"
              >
                Cancel
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold">Assessment / Diagnosis (Demo)</label>
                <input
                  required
                  value={rxForm.diagnosis}
                  onChange={(e) => setRxForm((p) => ({ ...p, diagnosis: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold">Vitals Summary</label>
                <input
                  value={rxForm.vitals}
                  onChange={(e) => setRxForm((p) => ({ ...p, vitals: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2"
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  value={rxForm.med1}
                  onChange={(e) => setRxForm((p) => ({ ...p, med1: e.target.value }))}
                  placeholder="Rx item 1"
                  className="rounded-xl border border-zinc-300 px-3 py-2"
                />
                <input
                  value={rxForm.med1Dose}
                  onChange={(e) => setRxForm((p) => ({ ...p, med1Dose: e.target.value }))}
                  placeholder="Dosage"
                  className="rounded-xl border border-zinc-300 px-3 py-2"
                />
                <input
                  value={rxForm.med2}
                  onChange={(e) => setRxForm((p) => ({ ...p, med2: e.target.value }))}
                  placeholder="Rx item 2"
                  className="rounded-xl border border-zinc-300 px-3 py-2"
                />
                <input
                  value={rxForm.med2Dose}
                  onChange={(e) => setRxForm((p) => ({ ...p, med2Dose: e.target.value }))}
                  placeholder="Dosage"
                  className="rounded-xl border border-zinc-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold">Schedule Follow-Up Reminder (Days)</label>
                <select
                  value={rxForm.followUpDays}
                  onChange={(e) => setRxForm((p) => ({ ...p, followUpDays: Number(e.target.value) }))}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2"
                >
                  <option value={7}>7 Days</option>
                  <option value={14}>14 Days</option>
                  <option value={30}>30 Days</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#2B59C3] py-3 text-xs font-bold text-white hover:opacity-90"
            >
              Save Digital Rx, Generate Invoice & Schedule Follow-Up
            </button>
          </form>
        </div>
      )}

      <DemoNavigationBar
        industry="clinic"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
