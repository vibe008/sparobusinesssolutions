"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Activity, RefreshCw } from "lucide-react";
import {
  clearLocalAnalyticsEvents,
  getLocalAnalyticsEvents,
  type AnalyticsEventRecord,
} from "@/lib/analytics";

interface ServerAnalyticsResponse {
  ok: boolean;
  totalBuffered: number;
  byIndustry: Record<string, number>;
  byEvent: Record<string, number>;
  byLead: Record<string, number>;
  recentEvents: AnalyticsEventRecord[];
}

export function AnalyticsClientView() {
  const [localEvents, setLocalEvents] = useState<AnalyticsEventRecord[]>([]);
  const [serverStats, setServerStats] = useState<ServerAnalyticsResponse | null>(null);

  const loadStats = async () => {
    setLocalEvents(getLocalAnalyticsEvents());
    try {
      const res = await fetch("/api/analytics");
      if (res.ok) {
        const json = (await res.json()) as ServerAnalyticsResponse;
        setServerStats(json);
      }
    } catch {
      // Ignore offline fetch failure
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      const local = getLocalAnalyticsEvents();
      if (active) setLocalEvents(local);
      try {
        const res = await fetch("/api/analytics");
        if (res.ok && active) {
          const json = (await res.json()) as ServerAnalyticsResponse;
          setServerStats(json);
        }
      } catch {
        // Ignore offline fetch failure
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, []);

  const combined = localEvents;
  const byIndustry: Record<string, number> = {};
  const byLead: Record<string, number> = {};
  const byEvent: Record<string, number> = {};

  for (const ev of combined) {
    const ind = ev.industry || "sparo";
    byIndustry[ind] = (byIndustry[ind] || 0) + 1;
    byEvent[ev.event] = (byEvent[ev.event] || 0) + 1;
    if (ev.leadSlug) {
      byLead[ev.leadSlug] = (byLead[ev.leadSlug] || 0) + 1;
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B0D11]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900">
            <ArrowLeft className="h-4 w-4" />
            Sparo Demo Hub
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadStats()}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-zinc-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                clearLocalAnalyticsEvents();
                setLocalEvents([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Session Log
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Privacy-Conscious Telemetry (No PII Stored)
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Demo Engagement Pulse</h1>
            <p className="mt-1 text-sm text-zinc-600">
              Tracks anonymous industry interest, customization funnel events, and WhatsApp/email/call
              CTA opens without storing names, phones, emails, or private requirements. WhatsApp clicks
              measure initiated enquiries, not confirmed sent messages.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E4E2DC] bg-white px-5 py-3 text-right">
            <p className="text-xs text-zinc-500">Your Session Events</p>
            <p className="text-2xl font-extrabold">{combined.length}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
            <h2 className="font-mono-code text-xs font-semibold uppercase text-zinc-500">
              By Vertical (Session)
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {Object.keys(byIndustry).length === 0 ? (
                <p className="text-xs text-zinc-500">Explore any demo to see live breakdown.</p>
              ) : (
                Object.entries(byIndustry).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="capitalize font-medium">{k}</span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-bold">
                      {v}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
            <h2 className="font-mono-code text-xs font-semibold uppercase text-zinc-500">
              Active Lead Slugs (Session)
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {Object.keys(byLead).length === 0 ? (
                <p className="text-xs text-zinc-500">
                  Visit a link like <code className="text-zinc-900">/clinic?lead=sample-dental-clinic</code>
                </p>
              ) : (
                Object.entries(byLead).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="font-mono-code text-xs">{k}</span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      {v}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
            <h2 className="font-mono-code text-xs font-semibold uppercase text-zinc-500">
              Workflows & CTAs
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {Object.keys(byEvent).length === 0 ? (
                <p className="text-xs text-zinc-500">No events logged yet in this session.</p>
              ) : (
                Object.entries(byEvent).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="font-mono-code text-xs">{k}</span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                      {v}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E4E2DC] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Activity className="h-4 w-4 text-emerald-600" />
              Recent Engagement Timeline
            </h2>
            {serverStats && (
              <span className="text-xs text-zinc-500">
                Server runtime buffer: {serverStats.totalBuffered} anonymized events
              </span>
            )}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-2 pr-4 font-semibold">Event</th>
                  <th className="py-2 pr-4 font-semibold">Industry</th>
                  <th className="py-2 pr-4 font-semibold">Solution Type</th>
                  <th className="py-2 pr-4 font-semibold">Lead Slug</th>
                  <th className="py-2 pr-4 font-semibold">Feature / Action</th>
                  <th className="py-2 pr-4 font-semibold">Route</th>
                  <th className="py-2 font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {combined.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-zinc-500">
                      No engagement events recorded yet in this browser session.
                    </td>
                  </tr>
                ) : (
                  combined.slice(0, 30).map((ev) => (
                    <tr key={ev.id}>
                      <td className="py-2.5 pr-4 font-mono-code font-semibold text-zinc-900">
                        {ev.event}
                      </td>
                      <td className="py-2.5 pr-4 capitalize">{ev.industry || "—"}</td>
                      <td className="py-2.5 pr-4 text-zinc-700">{ev.solutionType || "—"}</td>
                      <td className="py-2.5 pr-4 font-mono-code text-amber-700">
                        {ev.leadSlug || "—"}
                      </td>
                      <td className="py-2.5 pr-4 text-zinc-700">{ev.feature || "—"}</td>
                      <td className="py-2.5 pr-4 font-mono-code text-zinc-500">{ev.path}</td>
                      <td className="py-2.5 text-zinc-500">
                        {new Date(ev.timestamp).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
