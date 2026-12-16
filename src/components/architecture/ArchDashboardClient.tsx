"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileCode2,
  FolderKanban,
  HardHat,
  IndianRupee,
  MessageCircle,
  Plus,
  Users,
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
import { withLeadQuery } from "@/lib/metadata-helpers";
import { trackDemoEvent } from "@/lib/analytics";

export function ArchDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("architecture", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("leads");
  const [search, setSearch] = useState("");

  const [newDrawing, setNewDrawing] = useState({ title: "", sheetCode: "A-501-GFC", version: "Rev 1.0" });
  const [newSiteLog, setNewSiteLog] = useState({ summary: "", contractor: "Malwa Structural Builders", issue: "" });
  const [newInvoice, setNewInvoice] = useState({ milestone: "", amount: "350000" });

  const { state, setState } = store;
  const brandName = lead?.businessName || "Aakar Atelier Architects";

  const totalEst = state.projects.reduce((s, p) => s + p.budgetEstimatedInr, 0);
  const totalSpent = state.projects.reduce((s, p) => s + p.actualSpentInr, 0);
  const totalInvoicedPaid = state.invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + i.amountInr, 0);

  const convertLeadToProposalAndProject = (leadId: string) => {
    const l = state.leads.find((item) => item.id === leadId);
    if (!l || l.stage === "Converted") return;
    const prjId = nextDemoId("PRJ-ARC");
    const invId = nextDemoId("INV-ARC");
    const drwId = nextDemoId("DRW");
    const msg = `Namaste ${l.clientName}, your architectural proposal & project (${prjId}) is now live in the Client Portal along with initial concept sheet ${drwId}.`;

    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((item) =>
        item.id === leadId ? { ...item, stage: "Converted" } : item
      ),
      projects: [
        {
          id: prjId,
          title: `${l.typology} Commission — ${l.location}`,
          clientName: l.clientName,
          typology: l.typology,
          location: l.location,
          stage: "Concept Design",
          progressPct: 18,
          budgetEstimatedInr: 1800000,
          actualSpentInr: 220000,
          leadArchitect: "Ar. Siddharth Rao",
          nextMilestone: "Concept Massing & Floor Plan Approval",
          deadline: futureIsoDays(21),
        },
        ...prev.projects,
      ],
      drawings: [
        {
          id: drwId,
          projectId: prjId,
          title: `Concept Massing & Floor Plan (${l.location})`,
          version: "Rev 1.0",
          sheetCode: "A-100-CON",
          uploadedDate: todayIso(),
          status: "Pending Client Approval",
        },
        ...prev.drawings,
      ],
      invoices: [
        {
          id: invId,
          projectId: prjId,
          clientName: l.clientName,
          milestone: "Stage 1: Mobilization & Concept Briefing Fee",
          amountInr: 250000,
          status: "Pending",
          dueDate: futureIsoDays(7),
        },
        ...prev.invoices,
      ],
      whatsappLog: [
        {
          id: nextDemoId("wa-arc"),
          recipient: `${l.clientName} (${l.phone})`,
          templateName: "Proposal & Client Portal Activated",
          message: msg,
          timestamp: nowTimeLabel(),
          status: "simulated",
        },
        ...prev.whatsappLog,
      ],
      journeyFlags: { ...prev.journeyFlags, proposalAndProjectCreated: true },
    }));

    trackDemoEvent({
      event: "feature_interacted",
      industry: "architecture",
      leadSlug: lead?.slug,
      feature: "arch_convert_lead_to_project",
    });

    openWhatsAppPreview({
      recipient: `${l.clientName} (${l.phone})`,
      templateName: "Proposal & Portal Ready (WhatsApp)",
      message: msg,
    });
  };

  const tabs: DashboardTab[] = [
    { id: "leads", label: "Leads & Proposals", badge: state.leads.length, icon: <Users className="h-4 w-4" /> },
    { id: "projects", label: "Projects & Milestones", badge: state.projects.length, icon: <Briefcase className="h-4 w-4" /> },
    { id: "drawings", label: "Drawings & Approvals", badge: state.drawings.length, icon: <FileCode2 className="h-4 w-4" /> },
    { id: "finance", label: "Proposals, Billing & Budget", icon: <IndianRupee className="h-4 w-4" /> },
    { id: "site", label: "Site Logs & Contractors", badge: state.siteLogs.length, icon: <HardHat className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.enquirySubmitted) completedSteps.push("enquiry");
  if (state.journeyFlags.proposalAndProjectCreated) completedSteps.push("proposal");
  if (state.journeyFlags.clientApprovedAndBilled) completedSteps.push("approve");

  return (
    <>
      <DashboardShell
        industry="architecture"
        brandName={brandName}
        subtitle="Practice Operations, Drawing Approvals, Financials & Site OS"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search leads, drawings, projects..."
        accentColor="#141413"
        onResetDemo={store.resetDemo}
        topRightExtra={
          <Link
            href={withLeadQuery("/architecture/portal", lead?.slug)}
            className="inline-flex items-center gap-1 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-200"
          >
            <FolderKanban className="h-3.5 w-3.5" />
            Client Portal
          </Link>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Enquiries & Proposals", value: state.leads.length, sub: `${state.projects.length} active projects` },
            { label: "Drawings Pending Sign-Off", value: state.drawings.filter((d) => d.status === "Pending Client Approval").length, sub: "Synced with Client Portal" },
            { label: "Studio Fees Collected", value: formatInr(totalInvoicedPaid), sub: `${state.invoices.filter((i) => i.status === "Pending").length} milestone invoices pending` },
            { label: "Budget Utilization", value: `${Math.round((totalSpent / Math.max(1, totalEst)) * 100)}%`, sub: `${formatInr(totalSpent)} of ${formatInr(totalEst)}` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{k.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold text-zinc-950">{k.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* TAB 1: LEADS & PROPOSALS */}
        {activeTab === "leads" && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Client Enquiries, Consultations & Proposal Pipeline</h2>
            <div className="mt-4 space-y-3">
              {state.leads
                .filter((l) => l.clientName.toLowerCase().includes(search.toLowerCase()))
                .map((item) => (
                  <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-4 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-zinc-950">{item.clientName}</span>
                        <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                          {item.stage}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-600">
                        {item.typology} • {item.location} • {item.areaSqFt} • Est. Budget {item.budgetInr}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500">{item.notes}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.stage !== "Converted" ? (
                        <button
                          type="button"
                          onClick={() => convertLeadToProposalAndProject(item.id)}
                          className="rounded-lg bg-[#141413] px-3.5 py-2 text-[11px] font-bold text-white"
                        >
                          Generate Proposal & Launch Project
                        </button>
                      ) : (
                        <Link
                          href={withLeadQuery("/architecture/portal", lead?.slug)}
                          className="rounded-lg bg-emerald-700 px-3.5 py-2 text-[11px] font-bold text-white"
                        >
                          View in Client Portal →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS & MILESTONES */}
        {activeTab === "projects" && (
          <div className="grid gap-4 md:grid-cols-2">
            {state.projects.map((p) => (
              <div key={p.id} className="rounded-2xl border border-zinc-200 bg-white p-5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code font-bold text-zinc-500">{p.id} • {p.typology}</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-900">
                    {p.stage}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-zinc-950">{p.title}</h3>
                <p className="text-zinc-500">Client: {p.clientName} • Lead: {p.leadArchitect}</p>
                <p className="mt-2 font-semibold">Next Milestone: {p.nextMilestone}</p>
                <div className="mt-3">
                  <div className="flex justify-between font-semibold">
                    <span>Overall Completion</span>
                    <span>{p.progressPct}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div className="h-full bg-[#141413]" style={{ width: `${p.progressPct}%` }} />
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        projects: prev.projects.map((prj) =>
                          prj.id === p.id
                            ? {
                                ...prj,
                                progressPct: Math.min(100, prj.progressPct + 10),
                                stage:
                                  prj.progressPct >= 75
                                    ? "Site Execution"
                                    : prj.progressPct >= 45
                                    ? "Working Drawings"
                                    : prj.stage,
                              }
                            : prj
                        ),
                      }))
                    }
                    className="rounded-lg bg-[#141413] px-3 py-1.5 font-bold text-white"
                  >
                    +10% Milestone Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: DESIGN & DOCUMENTATION (DRAWING VERSIONS & APPROVALS) */}
        {activeTab === "drawings" && (
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">Drawing Revisions & Client Portal Approval Queue</h2>
              <Link
                href={withLeadQuery("/architecture/portal", lead?.slug)}
                className="text-xs font-bold underline"
              >
                Test Client Approval in Portal →
              </Link>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newDrawing.title.trim()) return;
                setState((prev) => ({
                  ...prev,
                  drawings: [
                    {
                      id: nextDemoId("DRW"),
                      projectId: prev.projects[0]?.id || "PRJ-ARCH-01",
                      title: newDrawing.title.trim(),
                      version: newDrawing.version,
                      sheetCode: newDrawing.sheetCode,
                      uploadedDate: todayIso(),
                      status: "Pending Client Approval",
                    },
                    ...prev.drawings,
                  ],
                }));
                setNewDrawing({ title: "", sheetCode: "A-502-GFC", version: "Rev 1.0" });
              }}
              className="grid gap-2 rounded-xl bg-zinc-50 p-3 sm:grid-cols-4"
            >
              <input
                required
                value={newDrawing.title}
                onChange={(e) => setNewDrawing((p) => ({ ...p, title: e.target.value }))}
                placeholder="Drawing sheet title"
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs sm:col-span-2"
              />
              <input
                value={newDrawing.sheetCode}
                onChange={(e) => setNewDrawing((p) => ({ ...p, sheetCode: e.target.value }))}
                placeholder="Sheet Code"
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs"
              />
              <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#141413] px-3 py-1.5 text-xs font-bold text-white">
                <Plus className="h-3.5 w-3.5" /> Upload Revision
              </button>
            </form>

            <div className="space-y-2.5">
              {state.drawings.map((drw) => (
                <div key={drw.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs">
                  <div>
                    <p className="font-bold">
                      {drw.sheetCode} ({drw.version}) — {drw.title}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Uploaded: {drw.uploadedDate} {drw.clientComment ? `• Note: ${drw.clientComment}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        drw.status === "Approved"
                          ? "bg-emerald-100 text-emerald-900"
                          : drw.status === "Revision Requested"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {drw.status}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openWhatsAppPreview({
                          recipient: "Devansh Deshmukh",
                          templateName: "Drawing Sign-Off Reminder",
                          message: `Namaste! Sheet ${drw.sheetCode} (${drw.title}) is awaiting your sign-off in the Architecture Client Portal.`,
                        })
                      }
                      className="rounded-lg bg-[#075E54] px-2.5 py-1 text-[11px] font-bold text-white"
                    >
                      <MessageCircle className="inline h-3 w-3 mr-1" /> Remind
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FINANCIAL MANAGEMENT */}
        {activeTab === "finance" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Milestone Billing & Invoices</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newInvoice.milestone.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    invoices: [
                      {
                        id: nextDemoId("INV-ARC"),
                        projectId: prev.projects[0]?.id || "PRJ-ARCH-01",
                        clientName: prev.projects[0]?.clientName || "Demo Client",
                        milestone: newInvoice.milestone.trim(),
                        amountInr: Number(newInvoice.amount) || 250000,
                        status: "Pending",
                        dueDate: futureIsoDays(10),
                      },
                      ...prev.invoices,
                    ],
                    journeyFlags: { ...prev.journeyFlags, clientApprovedAndBilled: true },
                  }));
                  setNewInvoice({ milestone: "", amount: "250000" });
                }}
                className="grid gap-2 rounded-xl bg-zinc-50 p-3 sm:grid-cols-4"
              >
                <input
                  required
                  value={newInvoice.milestone}
                  onChange={(e) => setNewInvoice((p) => ({ ...p, milestone: e.target.value }))}
                  placeholder="Milestone description"
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs sm:col-span-2"
                />
                <input
                  type="number"
                  value={newInvoice.amount}
                  onChange={(e) => setNewInvoice((p) => ({ ...p, amount: e.target.value }))}
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs"
                />
                <button type="submit" className="rounded-lg bg-[#141413] px-3 py-1.5 text-xs font-bold text-white">
                  Create Invoice
                </button>
              </form>

              <div className="space-y-2">
                {state.invoices.map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {inv.id} — {inv.milestone}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {inv.clientName} • Due {inv.dueDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatInr(inv.amountInr)}</span>
                      {inv.status === "Paid" ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                          Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              invoices: prev.invoices.map((i) =>
                                i.id === inv.id ? { ...i, status: "Paid" } : i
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

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Budget vs. Actual Project Cost (Demo)</h2>
              <BarTrendChart
                accentColor="#141413"
                data={state.projects.flatMap((p) => [
                  { label: `${p.id.slice(-2)} Est`, value: Math.round(p.budgetEstimatedInr / 100000), display: `₹${Math.round(p.budgetEstimatedInr / 100000)}L` },
                  { label: `${p.id.slice(-2)} Act`, value: Math.round(p.actualSpentInr / 100000), display: `₹${Math.round(p.actualSpentInr / 100000)}L` },
                ])}
              />
            </div>
          </div>
        )}

        {/* TAB 5: CONSTRUCTION & SITE LOGS */}
        {activeTab === "site" && (
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Daily Site Progress, Contractors & Issue Checklists</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSiteLog.summary.trim()) return;
                setState((prev) => ({
                  ...prev,
                  siteLogs: [
                    {
                      id: nextDemoId("LOG"),
                      projectId: prev.projects[0]?.id || "PRJ-ARCH-01",
                      date: todayIso(),
                      author: "Site Architect",
                      contractor: newSiteLog.contractor,
                      summary: newSiteLog.summary.trim(),
                      checklistDone: !newSiteLog.issue.trim(),
                      issueFlag: newSiteLog.issue.trim() || undefined,
                      issueResolved: false,
                      photoUrl: "/images/architecture/site-construction.jpg",
                    },
                    ...prev.siteLogs,
                  ],
                }));
                setNewSiteLog({ summary: "", contractor: "Malwa Structural Builders", issue: "" });
              }}
              className="grid gap-2 rounded-xl bg-zinc-50 p-3 sm:grid-cols-4"
            >
              <input
                required
                value={newSiteLog.summary}
                onChange={(e) => setNewSiteLog((p) => ({ ...p, summary: e.target.value }))}
                placeholder="Daily progress update..."
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs sm:col-span-2"
              />
              <input
                value={newSiteLog.issue}
                onChange={(e) => setNewSiteLog((p) => ({ ...p, issue: e.target.value }))}
                placeholder="Snag / issue (optional)"
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs"
              />
              <button type="submit" className="rounded-lg bg-[#141413] px-3 py-1.5 text-xs font-bold text-white">
                Add Site Log
              </button>
            </form>

            <div className="space-y-2.5">
              {state.siteLogs.map((log) => (
                <div key={log.id} className="rounded-xl bg-zinc-50 p-4 text-xs">
                  <div className="flex flex-wrap justify-between gap-2 font-bold">
                    <span>
                      {log.date} • {log.contractor}
                    </span>
                    <span className={log.checklistDone ? "text-emerald-700" : "text-amber-700"}>
                      {log.checklistDone ? "Inspection Checklist Passed" : "Issue Flagged"}
                    </span>
                  </div>
                  <p className="mt-1 text-zinc-700">{log.summary}</p>
                  {log.issueFlag && (
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] text-amber-950">
                      <span>Snag: {log.issueFlag}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            siteLogs: prev.siteLogs.map((item) =>
                              item.id === log.id
                                ? { ...item, issueResolved: true, checklistDone: true }
                                : item
                            ),
                          }))
                        }
                        className="font-bold underline"
                      >
                        {log.issueResolved ? "Resolved ✓" : "Mark Resolved"}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="architecture"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
