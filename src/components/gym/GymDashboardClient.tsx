"use client";

import React, { useState } from "react";
import {
  Users,
  CalendarCheck2,
  Receipt,
  Package,
  TrendingUp,
  MessageCircle,
  Plus,
  CheckCircle2,
  UserCheck,
  Tag,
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

export function GymDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("gym", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("members");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // New Member Form
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", phone: "", planId: "plan-quarter", goal: "Strength & Recomp" });

  // New Expense Form
  const [newExpense, setNewExpense] = useState({ title: "", category: "Equipment" as const, amount: "" });

  // New Offer Form
  const [newOffer, setNewOffer] = useState({ code: "", title: "", discountLabel: "" });

  const brandName = lead?.businessName || "Forge Performance Club";
  const accent = "#0C0D0F";

  const { state, setState } = store;
  const totalRevenue = state.invoices.reduce((s, inv) => s + inv.paidInr, 0);
  const pendingDues = state.invoices.reduce((s, inv) => s + Math.max(0, inv.amountInr - inv.paidInr), 0);
  const totalExpenses = state.expenses.reduce((s, e) => s + e.amountInr, 0);
  const activeCount = state.members.filter((m) => m.status === "active").length;
  const trialCount = state.members.filter((m) => m.status === "trial").length;
  const expiringCount = state.members.filter((m) => m.status === "expiring").length;

  const filteredMembers = state.members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search) ||
      m.goal.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name.trim() || !newMember.phone.trim()) return;
    const plan = state.plans.find((p) => p.id === newMember.planId) || state.plans[0];
    const memberId = nextDemoId("mem");
    const invId = nextDemoId("INV-G");
    const expiry = futureIsoDays(plan.durationMonths * 30);

    setState((prev) => ({
      ...prev,
      members: [
        {
          id: memberId,
          name: newMember.name.trim(),
          phone: newMember.phone.trim(),
          planId: plan.id,
          status: "active",
          joinDate: todayIso(),
          expiryDate: expiry,
          checkInsThisMonth: 1,
          pendingDueInr: 0,
          goal: newMember.goal,
        },
        ...prev.members,
      ],
      invoices: [
        {
          id: invId,
          memberId,
          memberName: newMember.name.trim(),
          item: plan.name,
          amountInr: plan.priceInr,
          paidInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.invoices,
      ],
      journeyFlags: { ...prev.journeyFlags, memberConverted: true },
    }));
    setNewMember({ name: "", phone: "", planId: "plan-quarter", goal: "Strength & Recomp" });
    setShowAddMember(false);
    trackDemoEvent({ event: "membership_completed", industry: "gym", leadSlug: lead?.slug, feature: "create_member" });
  };

  const handleConvertTrial = (memberId: string) => {
    const member = state.members.find((m) => m.id === memberId);
    const plan = state.plans[1] || state.plans[0];
    if (!member || !plan) return;
    const expiry = futureIsoDays(plan.durationMonths * 30);
    const invId = nextDemoId("INV-G");
    const waMsg = `Congrats ${member.name}! Your ${plan.name} at ${brandName} is active through ${expiry}. Receipt ${invId} (${formatInr(plan.priceInr)}) recorded.`;

    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, status: "active", planId: plan.id, expiryDate: expiry } : m
      ),
      invoices: [
        {
          id: invId,
          memberId: member.id,
          memberName: member.name,
          item: `${plan.name} (Trial Conversion)`,
          amountInr: plan.priceInr,
          paidInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.invoices,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${member.name} (${member.phone})`,
          templateName: "Trial Conversion & Receipt",
          message: waMsg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, memberConverted: true },
    }));

    openWhatsAppPreview({
      recipient: `${member.name} (${member.phone})`,
      templateName: "Trial Converted to Paid Plan",
      message: waMsg,
    });
  };

  const handleRenewMember = (memberId: string) => {
    const member = state.members.find((m) => m.id === memberId);
    const plan = state.plans.find((p) => p.id === member?.planId) || state.plans[0];
    if (!member || !plan) return;
    const nextExpiry = futureIsoDays(plan.durationMonths * 30);

    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, status: "active", expiryDate: nextExpiry, pendingDueInr: 0 } : m
      ),
      invoices: [
        {
          id: nextDemoId("INV-G"),
          memberId: member.id,
          memberName: member.name,
          item: `${plan.name} Renewal`,
          amountInr: plan.priceInr,
          paidInr: plan.priceInr,
          mode: "UPI",
          status: "paid",
          date: todayIso(),
        },
        ...prev.invoices,
      ],
    }));
  };

  const handleCheckIn = (memberId: string) => {
    const member = state.members.find((m) => m.id === memberId);
    if (!member) return;
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, checkInsThisMonth: m.checkInsThisMonth + 1 } : m
      ),
      checkIns: [
        {
          id: nextDemoId("chk"),
          memberId: member.id,
          memberName: member.name,
          timestamp: `Today, ${nowTimeLabel()}`,
          zone: "Power Zone",
        },
        ...prev.checkIns,
      ],
    }));
  };

  const handleSendReminder = (memberId: string) => {
    const member = state.members.find((m) => m.id === memberId);
    if (!member) return;
    const msg =
      member.pendingDueInr > 0
        ? `Hi ${member.name}, gentle reminder from ${brandName}: pending balance of ${formatInr(member.pendingDueInr)} is due. Reply for UPI link.`
        : `Hi ${member.name}, your plan expires on ${member.expiryDate}. Renew this week to keep your trainer slot & 15% buddy bonus!`;

    setState((prev) => ({
      ...prev,
      whatsappLog: [
        {
          id: nextDemoId("wa"),
          recipient: `${member.name} (${member.phone})`,
          templateName: member.pendingDueInr > 0 ? "Pending Dues Reminder" : "Membership Expiry Reminder",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, reminderSent: true },
    }));

    openWhatsAppPreview({
      recipient: `${member.name} (${member.phone})`,
      templateName: member.pendingDueInr > 0 ? "Pending Fee WhatsApp" : "Expiry Reminder WhatsApp",
      message: msg,
    });
  };

  const handleSettleInvoice = (invoiceId: string) => {
    const inv = state.invoices.find((i) => i.id === invoiceId);
    if (!inv) return;
    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((i) =>
        i.id === invoiceId ? { ...i, paidInr: i.amountInr, status: "paid" } : i
      ),
      members: prev.members.map((m) =>
        m.id === inv.memberId ? { ...m, pendingDueInr: 0 } : m
      ),
    }));
  };

  const tabs: DashboardTab[] = [
    { id: "members", label: "Members & Trials", badge: state.members.length, icon: <Users className="h-4 w-4" /> },
    { id: "attendance", label: "Attendance & Classes", badge: state.checkIns.length, icon: <CalendarCheck2 className="h-4 w-4" /> },
    { id: "billing", label: "Billing & Expenses", badge: pendingDues > 0 ? "Due" : undefined, icon: <Receipt className="h-4 w-4" /> },
    { id: "store", label: "Supplements & Offers", badge: state.orders.length, icon: <Package className="h-4 w-4" /> },
    { id: "analytics", label: "Retention & WhatsApp", icon: <TrendingUp className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.trialBooked) completedSteps.push("trial");
  if (state.journeyFlags.memberConverted) completedSteps.push("convert");
  if (state.journeyFlags.reminderSent) completedSteps.push("remind");

  return (
    <>
      <DashboardShell
        industry="gym"
        brandName={brandName}
        subtitle={`Club Operations & Billing OS • ${lead?.location || "Bhopal"}`}
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search members, trials, goals..."
        accentColor={accent}
        onResetDemo={store.resetDemo}
      >
        {/* Top KPI Strip */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { label: "Active Members", value: activeCount, sub: `${trialCount} trial passes active` },
            { label: "Expiring Soon", value: expiringCount, sub: "Ready for WhatsApp nudge" },
            { label: "Check-Ins Logged", value: state.checkIns.length, sub: "Real-time floor count" },
            { label: "Collected Revenue", value: formatInr(totalRevenue), sub: `${formatInr(pendingDues)} pending` },
            { label: "Net Operating Margin", value: formatInr(totalRevenue - totalExpenses), sub: `${formatInr(totalExpenses)} monthly exp.` },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{kpi.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold text-zinc-950">{kpi.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* TAB 1: MEMBERS & TRIALS */}
        {activeTab === "members" && (
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {["all", "trial", "active", "expiring"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      statusFilter === st ? "bg-zinc-950 text-white" : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowAddMember(!showAddMember)}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Member
              </button>
            </div>

            {showAddMember && (
              <form onSubmit={handleCreateMember} className="grid gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-5">
                <input
                  required
                  value={newMember.name}
                  onChange={(e) => setNewMember((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Member name"
                  className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                />
                <input
                  required
                  value={newMember.phone}
                  onChange={(e) => setNewMember((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone number"
                  className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                />
                <select
                  value={newMember.planId}
                  onChange={(e) => setNewMember((p) => ({ ...p, planId: e.target.value }))}
                  className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                >
                  {state.plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatInr(p.priceInr)})
                    </option>
                  ))}
                </select>
                <input
                  value={newMember.goal}
                  onChange={(e) => setNewMember((p) => ({ ...p, goal: e.target.value }))}
                  placeholder="Fitness goal"
                  className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white">
                  Save & Generate Bill
                </button>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500">
                    <th className="py-2.5 pr-4 font-semibold">Member</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 pr-4 font-semibold">Plan & Goal</th>
                    <th className="py-2.5 pr-4 font-semibold">Expiry</th>
                    <th className="py-2.5 pr-4 font-semibold">Check-Ins</th>
                    <th className="py-2.5 font-semibold">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filteredMembers.map((m) => {
                    const plan = state.plans.find((p) => p.id === m.planId);
                    return (
                      <tr key={m.id}>
                        <td className="py-3 pr-4">
                          <p className="font-bold text-zinc-950">{m.name}</p>
                          <p className="text-[11px] text-zinc-500">{m.phone}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              m.status === "trial"
                                ? "bg-amber-100 text-amber-900"
                                : m.status === "expiring"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-emerald-100 text-emerald-900"
                            }`}
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-semibold text-zinc-800">{plan?.name || "Trial"}</p>
                          <p className="text-[11px] text-zinc-500">{m.goal}</p>
                        </td>
                        <td className="py-3 pr-4 font-mono-code text-zinc-700">{m.expiryDate}</td>
                        <td className="py-3 pr-4 font-semibold">{m.checkInsThisMonth} visits</td>
                        <td className="py-3">
                          <div className="flex flex-wrap gap-1.5">
                            {m.status === "trial" && (
                              <button
                                type="button"
                                onClick={() => handleConvertTrial(m.id)}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                              >
                                Convert to Paid
                              </button>
                            )}
                            {m.status === "expiring" && (
                              <button
                                type="button"
                                onClick={() => handleRenewMember(m.id)}
                                className="rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-white"
                              >
                                Renew Plan
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleCheckIn(m.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-2.5 py-1 text-[11px] font-semibold hover:bg-zinc-50"
                            >
                              <UserCheck className="h-3 w-3" /> Check-In
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSendReminder(m.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-semibold text-white"
                            >
                              <MessageCircle className="h-3 w-3" /> WhatsApp
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ATTENDANCE, TRAINERS & CLASSES */}
        {activeTab === "attendance" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Live Floor Check-In Feed</h2>
              <div className="mt-3 space-y-2">
                {state.checkIns.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs">
                    <div>
                      <p className="font-bold text-zinc-900">{c.memberName}</p>
                      <p className="text-[11px] text-zinc-500">{c.zone}</p>
                    </div>
                    <span className="font-mono-code text-[11px] text-emerald-700">{c.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <h2 className="text-sm font-bold">Class Capacity & Schedules</h2>
                <div className="mt-3 space-y-2.5">
                  {state.classes.map((cls) => (
                    <div key={cls.id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span>{cls.title}</span>
                        <span>
                          {cls.enrolledCount}/{cls.capacity} Spots
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        {cls.zone} • {cls.days} • {cls.scheduleTime}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <h2 className="text-sm font-bold">Trainer PT Packages</h2>
                <div className="mt-3 space-y-2">
                  {state.trainers.map((t) => (
                    <div key={t.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-xs">
                      <div>
                        <p className="font-bold">{t.name}</p>
                        <p className="text-[11px] text-zinc-500">{t.specialty}</p>
                      </div>
                      <span className="font-semibold text-zinc-800">
                        {t.activeClients} PT clients • {formatInr(t.ptRateInr)}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BILLING, DUES & EXPENSES */}
        {activeTab === "billing" && (
          <div className="grid gap-5 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Invoices & Pending Dues</h2>
              <div className="mt-3 space-y-2.5">
                {state.invoices.map((inv) => (
                  <div key={inv.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 text-xs">
                    <div>
                      <p className="font-bold text-zinc-950">
                        {inv.id} — {inv.memberName}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {inv.item} • {inv.date} • {inv.mode}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatInr(inv.amountInr)}</span>
                      {inv.status === "paid" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" /> Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSettleInvoice(inv.id)}
                          className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          Collect {formatInr(inv.amountInr - inv.paidInr)}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Monthly Expense Ledger</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const amt = Number(newExpense.amount);
                  if (!newExpense.title.trim() || !amt) return;
                  setState((prev) => ({
                    ...prev,
                    expenses: [
                      {
                        id: nextDemoId("exp"),
                        title: newExpense.title.trim(),
                        category: newExpense.category,
                        amountInr: amt,
                        date: todayIso(),
                      },
                      ...prev.expenses,
                    ],
                  }));
                  setNewExpense({ title: "", category: "Equipment", amount: "" });
                }}
                className="mt-3 grid gap-2"
              >
                <input
                  required
                  value={newExpense.title}
                  onChange={(e) => setNewExpense((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Expense item (e.g. Cable Repair)"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <div className="flex gap-2">
                  <input
                    required
                    type="number"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense((p) => ({ ...p, amount: e.target.value }))}
                    placeholder="Amount ₹"
                    className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                  />
                  <button type="submit" className="shrink-0 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white">
                    Log
                  </button>
                </div>
              </form>
              <div className="mt-4 space-y-2">
                {state.expenses.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-xs">
                    <div>
                      <p className="font-semibold">{exp.title}</p>
                      <p className="text-[11px] text-zinc-500">{exp.category}</p>
                    </div>
                    <span className="font-bold text-rose-700">-{formatInr(exp.amountInr)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SUPPLEMENTS, ORDERS & OFFERS */}
        {activeTab === "store" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Supplement Inventory & Club Orders</h2>
              <div className="space-y-2">
                {state.products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs">
                    <div>
                      <p className="font-bold">{p.name}</p>
                      <p className="text-[11px] text-zinc-500">
                        {formatInr(p.priceInr)} • {p.soldCount} sold
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 font-bold ring-1 ring-zinc-200">
                      {p.stock} in stock
                    </span>
                  </div>
                ))}
              </div>
              <h3 className="pt-2 text-xs font-bold uppercase text-zinc-500">Recent Store Orders</h3>
              <div className="space-y-2">
                {state.orders.map((ord) => (
                  <div key={ord.id} className="flex items-center justify-between rounded-xl border border-zinc-200 p-3 text-xs">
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
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <Tag className="h-4 w-4" />
                Promotional Offers & Referrals (Live on Public Site)
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newOffer.code.trim() || !newOffer.title.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    offers: [
                      {
                        id: nextDemoId("off"),
                        code: newOffer.code.toUpperCase().trim(),
                        title: newOffer.title.trim(),
                        discountLabel: newOffer.discountLabel.trim() || "10% Off",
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
                  placeholder="Code (e.g. NEWYEAR20)"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  value={newOffer.title}
                  onChange={(e) => setNewOffer((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Campaign title"
                  className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-zinc-950 px-3 py-2 text-xs font-bold text-white">
                  Publish Offer
                </button>
              </form>
              <div className="mt-4 space-y-2">
                {state.offers.map((o) => (
                  <div key={o.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs">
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
          </div>
        )}

        {/* TAB 5: RETENTION ANALYTICS & WHATSAPP LOG */}
        {activeTab === "analytics" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Member Cohort Distribution & Retention</h2>
              <BarTrendChart
                accentColor="#10B981"
                data={[
                  { label: "Active", value: activeCount },
                  { label: "Trials", value: trialCount },
                  { label: "Expiring", value: expiringCount },
                  { label: "Orders", value: state.orders.length },
                ]}
              />
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Automated WhatsApp Log (Simulated)</h2>
              <div className="mt-3 space-y-2.5">
                {state.whatsappLog.map((wa) => (
                  <div key={wa.id} className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
                    <div className="flex justify-between font-bold text-emerald-950">
                      <span>{wa.templateName}</span>
                      <span className="text-[10px] font-medium text-emerald-700">{wa.timestamp}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-zinc-600">To: {wa.recipient}</p>
                    <p className="mt-1 text-zinc-800">{wa.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="gym"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
