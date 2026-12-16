"use client";

import type { IndustryId } from "@/config/industries";

export type DemoAnalyticsEventName =
  | "demo_opened"
  | "industry_visited"
  | "dashboard_explored"
  | "feature_interacted"
  | "appointment_completed"
  | "membership_completed"
  | "contact_cta_clicked"
  | "consultation_requested"
  | "customization_form_started"
  | "customization_form_completed"
  | "whatsapp_cta_clicked"
  | "email_cta_clicked"
  | "phone_cta_clicked";

export interface AnalyticsEventRecord {
  id: string;
  event: DemoAnalyticsEventName;
  industry?: IndustryId | "sparo" | "custom";
  solutionType?: string;
  leadSlug?: string | null;
  feature?: string;
  path: string;
  timestamp: string;
}

const STORAGE_KEY = "sparo_analytics_v1";
const SESSION_KEY = "sparo_visitor_session_id";

function getVisitorSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  let sid = window.localStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = `vis_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

export function getLocalAnalyticsEvents(): AnalyticsEventRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AnalyticsEventRecord[]) : [];
  } catch {
    return [];
  }
}

export function clearLocalAnalyticsEvents(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function trackDemoEvent(params: {
  event: DemoAnalyticsEventName;
  industry?: IndustryId | "sparo" | "custom";
  solutionType?: string;
  leadSlug?: string | null;
  feature?: string;
  path?: string;
}): void {
  if (typeof window === "undefined") return;

  const record: AnalyticsEventRecord = {
    id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    event: params.event,
    industry: params.industry,
    solutionType: params.solutionType,
    leadSlug: params.leadSlug || null,
    feature: params.feature,
    path: params.path || window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  try {
    const existing = getLocalAnalyticsEvents();
    const updated = [record, ...existing].slice(0, 120);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota issues safely
  }

  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...record,
      sessionId: getVisitorSessionId(),
    }),
    keepalive: true,
  }).catch(() => {
    // Non-blocking telemetry
  });
}
