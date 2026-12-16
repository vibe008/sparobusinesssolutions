import { NextResponse } from "next/server";

interface ServerAnalyticsEvent {
  id: string;
  event: string;
  industry?: string;
  solutionType?: string;
  leadSlug?: string | null;
  feature?: string;
  path: string;
  sessionId?: string;
  timestamp: string;
}

const VALID_EVENTS = new Set([
  "demo_opened",
  "industry_visited",
  "dashboard_explored",
  "feature_interacted",
  "appointment_completed",
  "membership_completed",
  "contact_cta_clicked",
  "consultation_requested",
  "customization_form_started",
  "customization_form_completed",
  "whatsapp_cta_clicked",
  "email_cta_clicked",
  "phone_cta_clicked",
]);

// Ephemeral in-memory ring buffer per serverless instance (privacy-safe, zero PII).
const eventBuffer: ServerAnalyticsEvent[] = [];
const MAX_BUFFER = 200;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ServerAnalyticsEvent>;
    if (!body.event || !VALID_EVENTS.has(body.event)) {
      return NextResponse.json({ ok: false, error: "Invalid event name" }, { status: 400 });
    }

    const sanitized: ServerAnalyticsEvent = {
      id: typeof body.id === "string" ? body.id.slice(0, 64) : `srv_${Date.now()}`,
      event: body.event,
      industry: typeof body.industry === "string" ? body.industry.slice(0, 32) : undefined,
      solutionType: typeof body.solutionType === "string" ? body.solutionType.slice(0, 48) : undefined,
      leadSlug: typeof body.leadSlug === "string" ? body.leadSlug.slice(0, 80) : null,
      feature: typeof body.feature === "string" ? body.feature.slice(0, 80) : undefined,
      path: typeof body.path === "string" ? body.path.slice(0, 120) : "/",
      sessionId: typeof body.sessionId === "string" ? body.sessionId.slice(0, 32) : undefined,
      timestamp: typeof body.timestamp === "string" ? body.timestamp : new Date().toISOString(),
    };

    eventBuffer.unshift(sanitized);
    if (eventBuffer.length > MAX_BUFFER) {
      eventBuffer.length = MAX_BUFFER;
    }

    const webhookUrl = process.env.SPARO_WEBHOOK_URL;
    if (webhookUrl) {
      void fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "sparo_demo_event", data: sanitized }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload" }, { status: 400 });
  }
}

export async function GET() {
  const byIndustry: Record<string, number> = {};
  const byEvent: Record<string, number> = {};
  const byLead: Record<string, number> = {};

  for (const item of eventBuffer) {
    if (item.industry) {
      byIndustry[item.industry] = (byIndustry[item.industry] || 0) + 1;
    }
    byEvent[item.event] = (byEvent[item.event] || 0) + 1;
    if (item.leadSlug) {
      byLead[item.leadSlug] = (byLead[item.leadSlug] || 0) + 1;
    }
  }

  return NextResponse.json({
    ok: true,
    totalBuffered: eventBuffer.length,
    byIndustry,
    byEvent,
    byLead,
    recentEvents: eventBuffer.slice(0, 40),
  });
}
