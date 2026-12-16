import { NextResponse } from "next/server";

interface ConsultationPayload {
  name: string;
  businessName: string;
  phone: string;
  city?: string;
  industry: string;
  solutionTier: string;
  leadSlug?: string | null;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ConsultationPayload>;
    const name = body.name?.trim();
    const businessName = body.businessName?.trim();
    const phone = body.phone?.trim();
    const industry = body.industry?.trim() || "Custom Business";
    const solutionTier = body.solutionTier?.trim() || "Complete Digital Business Solution";

    if (!name || !businessName || !phone || phone.length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name, business name, and a valid contact number." },
        { status: 400 }
      );
    }

    const referenceId = `SPR-${Date.now().toString().slice(-6)}`;
    const whatsappPreview = `Hi Sparo Team, I am ${name} from ${businessName} (${body.city || "Bhopal"}). I explored the ${industry} demo${body.leadSlug ? ` (${body.leadSlug})` : ""} and want to discuss the ${solutionTier}.${body.notes ? ` Notes: ${body.notes}` : ""}`;

    const webhookUrl = process.env.SPARO_WEBHOOK_URL;
    if (webhookUrl) {
      void fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "sparo_consultation_request",
          referenceId,
          industry,
          solutionTier,
          leadSlug: body.leadSlug || null,
          submittedAt: new Date().toISOString(),
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      simulated: !webhookUrl,
      whatsappPreview,
      message:
        "Your consultation brief has been logged for this demo session. You can also send this summary directly on WhatsApp.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not submit consultation request." }, { status: 400 });
  }
}
