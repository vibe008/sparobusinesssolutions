"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { SPARO_CONTACT } from "@/config/contact";
import { INDUSTRY_LIST, type IndustryId } from "@/config/industries";
import { trackDemoEvent } from "@/lib/analytics";
import {
  buildCustomizationMailtoUrl,
  buildCustomizationWhatsAppMessage,
  buildWhatsAppClickUrl,
  validateCustomizationRequest,
  type CustomizationRequestPayload,
} from "@/lib/customization-request";
import { WhatsAppIcon } from "@/components/shared/SparoContactElements";

export const SOLUTION_INTERESTS = [
  {
    id: "Website only",
    title: "Website only",
    summary:
      "Bespoke public website with responsive branding, service showcases, and WhatsApp enquiry capture.",
  },
  {
    id: "Management software only",
    title: "Management software only",
    summary:
      "Dedicated internal operations software for records, schedules, billing, staff, and analytics.",
  },
  {
    id: "Website and software",
    title: "Website and software",
    summary:
      "Connected public website + operations software where enquiries, bookings, or orders sync automatically.",
  },
  {
    id: "Existing Sparo product",
    title: "Existing Sparo product",
    summary:
      "Onboard onto Sparo Marketplace (sparoconnects.com) & Sparo Business OS for beauty/wellness operations.",
  },
  {
    id: "Fully customized solution",
    title: "Fully customized solution",
    summary:
      "White-label software, client portals, custom e-commerce, third-party integrations, and dedicated workflows.",
  },
] as const;

const FEATURE_OPTIONS = [
  "Online Appointment / Class Booking",
  "Client / Patient / Student Portal",
  "WhatsApp Automation Reminders",
  "POS, Billing & GST Invoices",
  "E-Commerce / Product Store",
  "Multi-Branch / Team Management",
  "Custom Brand & White-Label",
  "Third-Party API Integrations",
];

const DRAFT_STORAGE_KEY = "sparo_custom_request_draft_v1";

interface PreparedSubmission {
  waUrl: string;
  mailtoUrl: string;
  messageText: string;
  popupBlocked: boolean;
  industryId: IndustryId | "custom";
  solutionType: string;
}

export function ConsultationWidget({
  defaultIndustry = "architecture",
  initialSolution = "Website and software",
  selectedSolution,
  onSolutionChange,
  leadSlug,
  leadBusinessName,
}: {
  defaultIndustry?: IndustryId | "custom";
  initialSolution?: string;
  selectedSolution?: string;
  onSolutionChange?: (value: string) => void;
  leadSlug?: string | null;
  leadBusinessName?: string;
}) {
  const [customerName, setCustomerName] = useState("");
  const [businessName, setBusinessName] = useState(leadBusinessName || "");
  const [phone, setPhone] = useState("");
  const [existingWebsite, setExistingWebsite] = useState("");
  const [industry, setIndustry] = useState<IndustryId | "custom">(defaultIndustry);
  const [internalSolutionTier, setInternalSolutionTier] = useState(initialSolution);
  const solutionTier = selectedSolution ?? internalSolutionTier;
  const setSolutionTier = (next: string) => {
    setInternalSolutionTier(next);
    onSolutionChange?.(next);
  };
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "Online Appointment / Class Booking",
    "WhatsApp Automation Reminders",
  ]);
  const [customRequirements, setCustomRequirements] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [showReview, setShowReview] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [prepared, setPrepared] = useState<PreparedSubmission | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const formStartedFired = useRef(false);

  const industryLabel =
    INDUSTRY_LIST.find((i) => i.id === industry)?.name || "Custom Business";

  const fireFormStarted = (solutionOverride?: string) => {
    if (formStartedFired.current) return;
    formStartedFired.current = true;
    trackDemoEvent({
      event: "customization_form_started",
      industry,
      solutionType: solutionOverride || solutionTier,
      leadSlug,
      feature: "customization_form",
    });
  };

  // Restore saved form draft cleanly on client without hydration mismatch
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<CustomizationRequestPayload>;
          if (parsed.customerName) setCustomerName(parsed.customerName);
          if (parsed.businessName) setBusinessName(parsed.businessName);
          if (parsed.phone) setPhone(parsed.phone);
          if (parsed.existingWebsite) setExistingWebsite(parsed.existingWebsite);
          if (parsed.customRequirements) setCustomRequirements(parsed.customRequirements);
          if (parsed.budget) setBudget(parsed.budget);
          if (parsed.timeline) setTimeline(parsed.timeline);
          if (Array.isArray(parsed.selectedFeatures)) {
            setSelectedFeatures(parsed.selectedFeatures);
          }
          if (parsed.solutionType) {
            setInternalSolutionTier(parsed.solutionType);
          }
        }
      } catch {
        // Ignore session storage errors safely
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Persist current form entries so returning from WhatsApp app preserves input
  useEffect(() => {
    if (!hydrated) return;
    try {
      const draft: Partial<CustomizationRequestPayload> = {
        customerName,
        businessName,
        phone,
        existingWebsite,
        industryId: industry,
        solutionType: solutionTier,
        selectedFeatures,
        customRequirements,
        budget,
        timeline,
      };
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore quota errors
    }
  }, [
    budget,
    businessName,
    customRequirements,
    customerName,
    existingWebsite,
    hydrated,
    industry,
    phone,
    selectedFeatures,
    solutionTier,
    timeline,
  ]);

  const toggleFeature = (feat: string) => {
    fireFormStarted();
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const buildPayload = (): CustomizationRequestPayload => ({
    customerName,
    businessName,
    industryId: industry,
    industryLabel,
    phone,
    solutionType: solutionTier,
    selectedFeatures,
    customRequirements,
    budget: budget || undefined,
    timeline: timeline || undefined,
    existingWebsite: existingWebsite || undefined,
    demoCategory: `${industryLabel} (${defaultIndustry === "custom" ? "General" : defaultIndustry} demo)`,
    leadReference: leadSlug || null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    const payload = buildPayload();
    const validation = validateCustomizationRequest(payload);
    if (!validation.valid) {
      setError(validation.error || "Please complete the required fields.");
      return;
    }

    const messageText = buildCustomizationWhatsAppMessage(payload);
    const waUrl = buildWhatsAppClickUrl(messageText);
    const mailtoUrl = buildCustomizationMailtoUrl(payload);

    // Track privacy-safe analytics only (never sends customer name, phone, email, or requirements)
    trackDemoEvent({
      event: "customization_form_completed",
      industry,
      solutionType: solutionTier,
      leadSlug,
      feature: "whatsapp_prefill_prepared",
    });
    trackDemoEvent({
      event: "whatsapp_cta_clicked",
      industry,
      solutionType: solutionTier,
      leadSlug,
      feature: "customization_submit_whatsapp",
    });

    // Open WhatsApp synchronously within user submit gesture to minimize popup blockers
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer");

    setPrepared({
      waUrl,
      mailtoUrl,
      messageText,
      popupBlocked: opened === null,
      industryId: industry,
      solutionType: solutionTier,
    });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard?.writeText(prepared.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetDraft = () => {
    setCustomerName("");
    setBusinessName(leadBusinessName || "");
    setPhone("");
    setExistingWebsite("");
    setCustomRequirements("");
    setBudget("");
    setTimeline("");
    setPrepared(null);
    setError(null);
    formStartedFired.current = false;
    try {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <form
      id="customization-form"
      onSubmit={handleSubmit}
      onFocus={() => fireFormStarted()}
      noValidate
      className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
            Direct WhatsApp Requirement Brief
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">
            Tell Us What You Want Built
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600">
            Your answers format cleanly into a prefilled WhatsApp brief for{" "}
            <strong>{SPARO_CONTACT.brand}</strong> ({SPARO_CONTACT.founder}). No account required.
          </p>
        </div>

        {(customerName || businessName || phone || customRequirements) && (
          <button
            type="button"
            onClick={handleResetDraft}
            className="text-xs font-semibold text-zinc-500 underline hover:text-zinc-900"
          >
            Clear Form
          </button>
        )}
      </div>

      {/* Feedback Banner shown after launching WhatsApp — preserves completed form */}
      {prepared && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-300 bg-emerald-50/90 p-5 text-zinc-900"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="space-y-2 text-xs leading-relaxed">
              <p className="text-sm font-bold text-zinc-950">
                Your request is ready! Please send the prefilled message on WhatsApp to complete
                your enquiry.
              </p>
              {prepared.popupBlocked && (
                <p className="font-medium text-amber-900">
                  Your browser blocked the automatic new tab — tap{" "}
                  <strong>Open WhatsApp Again</strong> below to launch WhatsApp directly.
                </p>
              )}
              <div className="rounded-xl border border-emerald-900/10 bg-white p-3 font-mono-code text-[11px] whitespace-pre-wrap text-zinc-700">
                {prepared.messageText}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={prepared.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackDemoEvent({
                      event: "whatsapp_cta_clicked",
                      industry: prepared.industryId,
                      solutionType: prepared.solutionType,
                      leadSlug,
                      feature: "open_whatsapp_again",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#075E54] px-4 py-2 text-xs font-bold text-white hover:bg-[#064e46]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Open WhatsApp Again
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      Copied Request
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Request
                    </>
                  )}
                </button>

                <a
                  href={prepared.mailtoUrl}
                  onClick={() =>
                    trackDemoEvent({
                      event: "email_cta_clicked",
                      industry: prepared.industryId,
                      solutionType: prepared.solutionType,
                      leadSlug,
                      feature: "fallback_email",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via Email
                </a>

                <a
                  href={SPARO_CONTACT.telHref}
                  onClick={() =>
                    trackDemoEvent({
                      event: "phone_cta_clicked",
                      industry: prepared.industryId,
                      solutionType: prepared.solutionType,
                      leadSlug,
                      feature: "fallback_call",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Us ({SPARO_CONTACT.phoneDisplay})
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1. Required Solution */}
      <div>
        <label className="mb-2 block text-xs font-bold text-zinc-800">
          1. Required Solution *
        </label>
        <div className="grid gap-2.5">
          {SOLUTION_INTERESTS.map((tier) => {
            const selected = solutionTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  fireFormStarted(tier.id);
                  setSolutionTier(tier.id);
                }}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  selected
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-zinc-50/70 text-zinc-900 hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold sm:text-sm">{tier.title}</span>
                  <span
                    className={`h-3.5 w-3.5 rounded-full border ${
                      selected ? "border-amber-400 bg-amber-400" : "border-zinc-400"
                    }`}
                  />
                </div>
                <p
                  className={`mt-1 text-[11px] leading-relaxed ${
                    selected ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {tier.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Contact & Business Info */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="req-customer-name" className="mb-1 block text-xs font-semibold text-zinc-700">
            Customer Name *
          </label>
          <input
            id="req-customer-name"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Ananya Verma"
            className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="req-business-name" className="mb-1 block text-xs font-semibold text-zinc-700">
            Business Name *
          </label>
          <input
            id="req-business-name"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Studio / Clinic / Firm name"
            className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="req-phone" className="mb-1 block text-xs font-semibold text-zinc-700">
            Phone / WhatsApp Number *
          </label>
          <input
            id="req-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="req-industry" className="mb-1 block text-xs font-semibold text-zinc-700">
            Industry *
          </label>
          <select
            id="req-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value as IndustryId | "custom")}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
          >
            {INDUSTRY_LIST.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
            <option value="custom">Other Custom Business</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="req-existing-site" className="mb-1 block text-xs font-semibold text-zinc-700">
            Existing Website (optional)
          </label>
          <input
            id="req-existing-site"
            value={existingWebsite}
            onChange={(e) => setExistingWebsite(e.target.value)}
            placeholder="https://yourbusiness.com (leave blank if none)"
            className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      {/* 3. Selected Features */}
      <div>
        <label className="mb-2 block text-xs font-bold text-zinc-800">2. Selected Features</label>
        <div className="flex flex-wrap gap-1.5">
          {FEATURE_OPTIONS.map((feat) => {
            const on = selectedFeatures.includes(feat);
            return (
              <button
                key={feat}
                type="button"
                onClick={() => toggleFeature(feat)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                  on
                    ? "bg-zinc-900 text-white"
                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {on && <Check className="h-3 w-3 text-emerald-400" />}
                {feat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Optional Budget, Timeline & Custom Requirements */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="req-budget" className="mb-1 block text-xs font-semibold text-zinc-700">
            Approximate Budget (optional)
          </label>
          <select
            id="req-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="">Prefer not to specify / discuss</option>
            <option value="Starter Website Scope">Starter Website Scope</option>
            <option value="Website + Operations Software">Website + Operations Software</option>
            <option value="Custom Enterprise / Multi-Branch">Custom Enterprise / Multi-Branch</option>
          </select>
        </div>
        <div>
          <label htmlFor="req-timeline" className="mb-1 block text-xs font-semibold text-zinc-700">
            Expected Timeline (optional)
          </label>
          <select
            id="req-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="">Flexible / not decided yet</option>
            <option value="Immediate (1–2 weeks)">Immediate (1–2 weeks)</option>
            <option value="Within 3–4 weeks">Within 3–4 weeks</option>
            <option value="1–2 months (Custom Build)">1–2 months (Custom Build)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="req-custom-notes" className="mb-1 block text-xs font-semibold text-zinc-700">
          Custom Requirements (optional)
        </label>
        <textarea
          id="req-custom-notes"
          rows={3}
          value={customRequirements}
          onChange={(e) => setCustomRequirements(e.target.value)}
          placeholder="Tell us about branches, specific workflows, branding preferences, or software integrations..."
          className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm"
        />
      </div>

      {/* Preview summary + Demo reference */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-zinc-900">
            Demo Category: {industryLabel}
            {leadSlug ? ` • Lead Ref: ${leadSlug}` : ""}
          </span>
          <button
            type="button"
            onClick={() => setShowReview((p) => !p)}
            className="font-semibold text-zinc-600 underline"
          >
            {showReview ? "Hide Message Preview" : "Preview WhatsApp Message"}
          </button>
        </div>
        {showReview && (
          <pre className="mt-2.5 overflow-x-auto rounded-xl border border-zinc-200 bg-white p-3 font-mono-code text-[11px] whitespace-pre-wrap text-zinc-700">
            {buildCustomizationWhatsAppMessage({
              customerName: customerName || "[Customer Name]",
              businessName: businessName || "[Business Name]",
              industryId: industry,
              industryLabel,
              phone: phone || "[Phone Number]",
              solutionType: solutionTier,
              selectedFeatures,
              customRequirements,
              budget: budget || undefined,
              timeline: timeline || undefined,
              existingWebsite: existingWebsite || undefined,
              demoCategory: `${industryLabel}`,
              leadReference: leadSlug || null,
            })}
          </pre>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      <div className="space-y-2 text-center">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#075E54] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#064e46]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Send Request via WhatsApp
        </button>
        <p className="text-[11px] text-zinc-600">
          Share your requirements directly with our team on WhatsApp.
        </p>
      </div>
    </form>
  );
}
