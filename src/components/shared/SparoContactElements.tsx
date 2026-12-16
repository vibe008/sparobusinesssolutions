"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { SPARO_CONTACT } from "@/config/contact";
import { INDUSTRY_REGISTRY, isValidIndustry, type IndustryId } from "@/config/industries";
import {
  buildDirectEmailUrl,
  getContextualWhatsAppUrl,
} from "@/lib/customization-request";
import { trackDemoEvent } from "@/lib/analytics";

/**
 * Clean inline WhatsApp emblem SVG for cross-platform sharpness without external asset dependency.
 */
export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016L2 22l5.156-1.344a9.923 9.923 0 0 0 4.875 1.25c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2.016 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.641-3.109-1.344-5.141-4.484-5.297-4.688-.156-.219-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.219-.156.344-.313.531-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.219.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

/**
 * Floating WhatsApp contact button rendered globally across `/` and all `/[industry]` routes.
 * Positions itself clear of DemoNavigationBar on mobile/tablet viewports.
 */
export function FloatingWhatsAppButton() {
  const pathname = usePathname() || "/";
  const firstSegment = pathname.split("/").filter(Boolean)[0] || "";
  const activeIndustry: IndustryId | "sparo" = isValidIndustry(firstSegment)
    ? firstSegment
    : "sparo";
  const hasDemoBar = activeIndustry !== "sparo";

  const label =
    activeIndustry === "sparo"
      ? "Chat with Sparo on WhatsApp"
      : `Discuss ${INDUSTRY_REGISTRY[activeIndustry].name} on WhatsApp`;

  const waHref = getContextualWhatsAppUrl(activeIndustry);

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      onClick={() =>
        trackDemoEvent({
          event: "whatsapp_cta_clicked",
          industry: activeIndustry,
          feature: "floating_whatsapp_button",
          path: pathname,
        })
      }
      className={`fixed right-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B3B2E]/95 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-[#075E54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
        hasDemoBar
          ? "bottom-[78px] sm:bottom-[82px] xl:bottom-6 xl:right-6"
          : "bottom-5 sm:bottom-6 sm:right-6"
      }`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-300" />
      <span className="hidden sm:inline">WhatsApp Sparo</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}

/**
 * Reusable subtle official Sparo contact bar integrated inside industry footers.
 */
export function SparoStudioFooterStrip({
  industryId,
  leadSlug,
  tone = "light",
}: {
  industryId: IndustryId;
  leadSlug?: string | null;
  tone?: "light" | "warm" | "dark" | "stone";
}) {
  const palette =
    tone === "dark"
      ? "border-white/10 text-zinc-400 [&_a]:text-zinc-200"
      : tone === "warm"
        ? "border-[#1E3523]/10 text-[#5A6E58] [&_a]:text-[#1E3523]"
        : tone === "stone"
          ? "border-[#141413]/12 text-[#6E6D68] [&_a]:text-[#141413]"
          : "border-zinc-200 text-zinc-600 [&_a]:text-zinc-900";

  const waHref = getContextualWhatsAppUrl(industryId, leadSlug);
  const mailHref = buildDirectEmailUrl(
    `Enquiry via Sparo ${INDUSTRY_REGISTRY[industryId]?.name || ""} Demo`
  );

  return (
    <div
      className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-[11px] ${palette}`}
    >
      <p>
        Built by <strong>{SPARO_CONTACT.brand}</strong> • Founder:{" "}
        <strong>{SPARO_CONTACT.founder}</strong> •{" "}
        <a
          href={SPARO_CONTACT.website}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 hover:underline"
        >
          sparoconnects.com
        </a>{" "}
        •{" "}
        <a
          href={SPARO_CONTACT.businessUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 underline-offset-2 hover:underline"
        >
          business.sparoconnects.com <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </p>

      <div className="flex flex-wrap items-center gap-3.5 font-medium">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackDemoEvent({
              event: "whatsapp_cta_clicked",
              industry: industryId,
              leadSlug,
              feature: "footer_whatsapp",
            })
          }
          className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600" />
          WhatsApp {SPARO_CONTACT.whatsappDisplay}
        </a>
        <a
          href={SPARO_CONTACT.telHref}
          onClick={() =>
            trackDemoEvent({
              event: "phone_cta_clicked",
              industry: industryId,
              leadSlug,
              feature: "footer_call",
            })
          }
          className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
        >
          <Phone className="h-3 w-3" />
          {SPARO_CONTACT.phoneDisplay}
        </a>
        <a
          href={mailHref}
          onClick={() =>
            trackDemoEvent({
              event: "email_cta_clicked",
              industry: industryId,
              leadSlug,
              feature: "footer_email",
            })
          }
          className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
        >
          <Mail className="h-3 w-3" />
          {SPARO_CONTACT.email}
        </a>
      </div>
    </div>
  );
}
