"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, FileText, HardHat, MessageSquare, Receipt, Send } from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nextDemoId,
  nowTimeLabel,
  useIndustryDemoStore,
} from "@/lib/demo-store";
import { ArchPublicShell } from "@/components/architecture/ArchChrome";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { trackDemoEvent } from "@/lib/analytics";

export function ArchPortalClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("architecture", lead?.slug);
  const { state, setState } = store;

  const project = state.projects[0];
  const projectDrawings = state.drawings;
  const projectInvoices = state.invoices;
  const portfolioCase = state.portfolio[0];

  const [revisionNotes, setRevisionNotes] = useState<Record<string, string>>({});
  const [messageInput, setMessageInput] = useState("");
  const [meetingRequested, setMeetingRequested] = useState(false);

  const approveDrawing = (drwId: string) => {
    setState((prev) => ({
      ...prev,
      drawings: prev.drawings.map((d) =>
        d.id === drwId
          ? { ...d, status: "Approved", clientComment: "Approved via Client Portal" }
          : d
      ),
      journeyFlags: { ...prev.journeyFlags, clientApprovedAndBilled: true },
    }));
    trackDemoEvent({
      event: "feature_interacted",
      industry: "architecture",
      leadSlug: lead?.slug,
      feature: "portal_approve_drawing",
    });
  };

  const requestRevision = (drwId: string) => {
    const note = revisionNotes[drwId]?.trim() || "Please review dimension tolerances.";
    setState((prev) => ({
      ...prev,
      drawings: prev.drawings.map((d) =>
        d.id === drwId ? { ...d, status: "Revision Requested", clientComment: note } : d
      ),
    }));
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    setState((prev) => ({
      ...prev,
      clientMessages: [
        ...prev.clientMessages,
        {
          id: nextDemoId("msg"),
          sender: "Client",
          text: messageInput.trim(),
          timestamp: nowTimeLabel(),
        },
      ],
    }));
    setMessageInput("");
  };

  return (
    <ArchPublicShell lead={lead} store={store}>
      <div className="space-y-10 py-8">
        {/* Portal Header Card */}
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#141413]/20 bg-white p-6">
          <div>
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-emerald-700">
              Interactive Client Portal (Synced Live With Studio Dashboard)
            </span>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">{project?.title}</h1>
            <p className="mt-1 text-xs text-[#6E6D68]">
              Client: {project?.clientName} • Stage: <strong>{project?.stage}</strong> ({project?.progressPct}% Complete) • Next Milestone: {project?.nextMilestone}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMeetingRequested(true)}
              className="border border-[#141413] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase"
            >
              {meetingRequested ? "Site Meeting Requested ✓" : "Request Site Meeting"}
            </button>
            <Link
              href={withLeadQuery("/architecture/dashboard", lead?.slug)}
              className="bg-[#141413] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase text-white"
            >
              Switch to Architect Dashboard →
            </Link>
          </div>
        </div>

        {/* Drawing Review & Approval Workflow */}
        <section className="border border-[#141413]/15 bg-white p-6">
          <div className="flex items-center gap-2 border-b border-[#141413]/10 pb-3">
            <FileText className="h-4 w-4" />
            <h2 className="text-lg font-semibold">Drawing Sheets & Sign-Off Approvals</h2>
          </div>

          <div className="mt-4 space-y-3">
            {projectDrawings.map((drw) => (
              <div key={drw.id} className="border border-[#141413]/15 bg-[#F5F4F0] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono-code text-[10px] text-[#6E6D68]">
                      {drw.sheetCode} • {drw.version} • Uploaded {drw.uploadedDate}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold">{drw.title}</h3>
                    {drw.clientComment && (
                      <p className="mt-1 text-[11px] text-[#4A4945]">Note: {drw.clientComment}</p>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono-code text-[10px] font-bold uppercase ${
                      drw.status === "Approved"
                        ? "bg-emerald-100 text-emerald-900"
                        : drw.status === "Revision Requested"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {drw.status}
                  </span>
                </div>

                {drw.status !== "Approved" && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#141413]/10 pt-3">
                    <button
                      type="button"
                      onClick={() => approveDrawing(drw.id)}
                      className="inline-flex items-center gap-1 bg-emerald-700 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve Drawing
                    </button>
                    <input
                      value={revisionNotes[drw.id] || ""}
                      onChange={(e) => setRevisionNotes((p) => ({ ...p, [drw.id]: e.target.value }))}
                      placeholder="Revision comment (optional)..."
                      className="flex-1 border border-[#141413]/20 bg-white px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => requestRevision(drw.id)}
                      className="border border-[#141413]/30 bg-white px-3 py-1.5 font-mono-code text-[11px] font-semibold uppercase"
                    >
                      Request Revision
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Material Selections + Site Progress Photos */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="border border-[#141413]/15 bg-white p-6">
            <h2 className="text-lg font-semibold">Approved Material Selections</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {portfolioCase.materials.map((m) => (
                <div key={m.code} className="flex items-center gap-3 border border-[#141413]/15 bg-[#F5F4F0] p-3 text-xs">
                  <span className="h-9 w-9 shrink-0 border border-black/20" style={{ backgroundColor: m.colorHex }} />
                  <div>
                    <p className="font-bold">{m.name}</p>
                    <p className="text-[11px] text-[#6E6D68]">{m.finish} • {m.origin}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#141413]/15 bg-white p-6">
            <div className="flex items-center gap-2">
              <HardHat className="h-4 w-4" />
              <h2 className="text-lg font-semibold">Latest Construction Progress & Photos</h2>
            </div>
            <div className="mt-4 space-y-3">
              {state.siteLogs.slice(0, 2).map((log) => (
                <div key={log.id} className="flex gap-3 border border-[#141413]/10 bg-[#F5F4F0] p-3 text-xs">
                  <div className="relative h-16 w-24 shrink-0">
                    <Image src={log.photoUrl} alt="Site photo" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-mono-code text-[10px] text-[#6E6D68]">{log.date} • {log.author}</p>
                    <p className="mt-0.5 text-[#141413]">{log.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Invoices & Architect Team Messaging */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="border border-[#141413]/15 bg-white p-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4" />
              <h2 className="text-lg font-semibold">Fee Milestones & Invoices</h2>
            </div>
            <div className="mt-4 space-y-2.5">
              {projectInvoices.map((inv) => (
                <div key={inv.id} className="flex flex-wrap items-center justify-between gap-2 border border-[#141413]/10 bg-[#F5F4F0] p-3.5 text-xs">
                  <div>
                    <p className="font-bold">{inv.id} — {inv.milestone}</p>
                    <p className="text-[11px] text-[#6E6D68]">Due {inv.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{formatInr(inv.amountInr)}</span>
                    {inv.status === "Paid" ? (
                      <span className="bg-emerald-100 px-2.5 py-1 font-mono-code text-[10px] font-bold uppercase text-emerald-900">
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
                            journeyFlags: { ...prev.journeyFlags, clientApprovedAndBilled: true },
                          }))
                        }
                        className="bg-[#141413] px-3 py-1 font-mono-code text-[10px] font-bold uppercase text-white"
                      >
                        Simulate Payment
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#141413]/15 bg-white p-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <h2 className="text-lg font-semibold">Direct Studio Communication</h2>
            </div>
            <div className="mt-4 max-h-48 space-y-2 overflow-y-auto bg-[#F5F4F0] p-3 text-xs">
              {state.clientMessages.map((m) => (
                <div
                  key={m.id}
                  className={`p-2.5 ${m.sender === "Client" ? "bg-[#141413] text-white" : "bg-white text-[#141413]"}`}
                >
                  <p className="font-mono-code text-[10px] opacity-70">
                    {m.sender} • {m.timestamp}
                  </p>
                  <p className="mt-0.5">{m.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} className="mt-3 flex gap-2">
              <input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Write a note to your architect..."
                className="flex-1 border border-[#141413]/20 bg-[#F5F4F0] px-3 py-2 text-xs"
              />
              <button type="submit" className="inline-flex items-center gap-1 bg-[#141413] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase text-white">
                <Send className="h-3.5 w-3.5" />
                Send
              </button>
            </form>
          </div>
        </section>
      </div>
    </ArchPublicShell>
  );
}
