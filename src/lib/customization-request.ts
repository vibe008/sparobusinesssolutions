import { SPARO_CONTACT } from "@/config/contact";
import { INDUSTRY_REGISTRY, type IndustryId } from "@/config/industries";

/**
 * Modular customization request model designed for direct WhatsApp lead generation now
 * and clean future compatibility with CRM, admin dashboards, and database storage.
 */
export interface CustomizationRequestPayload {
  customerName: string;
  businessName: string;
  industryId: IndustryId | "custom";
  industryLabel: string;
  phone: string;
  solutionType: string;
  selectedFeatures: string[];
  customRequirements: string;
  budget?: string;
  timeline?: string;
  existingWebsite?: string;
  demoCategory: string;
  leadReference?: string | null;
}

export interface CustomizationValidationResult {
  valid: boolean;
  error?: string;
}

export function validateCustomizationRequest(
  data: CustomizationRequestPayload
): CustomizationValidationResult {
  if (!data.customerName.trim() || data.customerName.trim().length < 2) {
    return { valid: false, error: "Please enter your full name." };
  }
  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    return { valid: false, error: "Please enter your business name." };
  }
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    return { valid: false, error: "Please enter a valid WhatsApp or phone number." };
  }
  if (!data.industryId) {
    return { valid: false, error: "Please choose your business industry." };
  }
  if (!data.solutionType.trim()) {
    return { valid: false, error: "Please select the solution type you need." };
  }
  return { valid: true };
}

export function buildCustomizationWhatsAppMessage(data: CustomizationRequestPayload): string {
  const lines: string[] = [
    "Hello Sparo Team,",
    "",
    "I'm interested in a customized digital solution for my business.",
    "",
    `Name: ${data.customerName.trim()}`,
    `Business: ${data.businessName.trim()}`,
    `Industry: ${data.industryLabel}`,
    `Phone: ${data.phone.trim()}`,
    `Required Solution: ${data.solutionType}`,
  ];

  if (data.selectedFeatures.length > 0) {
    lines.push("Required Features:");
    for (const feat of data.selectedFeatures) {
      lines.push(`- ${feat}`);
    }
  }

  if (data.customRequirements.trim()) {
    lines.push("Additional Requirements:");
    lines.push(data.customRequirements.trim());
  }

  if (data.existingWebsite?.trim()) {
    lines.push(`Existing Website: ${data.existingWebsite.trim()}`);
  }

  if (data.budget?.trim()) {
    lines.push(`Budget: ${data.budget.trim()}`);
  }

  if (data.timeline?.trim()) {
    lines.push(`Timeline: ${data.timeline.trim()}`);
  }

  if (data.demoCategory.trim()) {
    lines.push(`Demo Reference: ${data.demoCategory.trim()}`);
  }

  if (data.leadReference?.trim()) {
    lines.push(`Lead Reference: ${data.leadReference.trim()}`);
  }

  lines.push("");
  lines.push("I would like to discuss the requirements and pricing.");

  return lines.join("\n");
}

export function buildWhatsAppClickUrl(message: string): string {
  return `https://wa.me/${SPARO_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildCustomizationMailtoUrl(data: CustomizationRequestPayload): string {
  const businessTitle = data.businessName.trim() || "New Business";
  const subject = `Custom Business Solution Enquiry — ${businessTitle}`;
  const body = buildCustomizationWhatsAppMessage(data);
  return `${SPARO_CONTACT.mailtoHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildDirectEmailUrl(subject = "Custom Business Solution Enquiry — Sparo"): string {
  return `${SPARO_CONTACT.mailtoHref}?subject=${encodeURIComponent(subject)}`;
}

export const INDUSTRY_WHATSAPP_MESSAGES: Record<IndustryId | "sparo" | "custom", string> = {
  architecture:
    "Hello Sparo Team, I explored your architecture website and management software demo. I would like to discuss a customized solution for my architecture firm.",
  "interior-design":
    "Hello Sparo Team, I explored your interior design website, client portal, and room planner demo. I would like to discuss a customized solution for my interior design studio.",
  gym:
    "Hello Sparo Team, I explored your gym website and fitness management software demo. I would like to discuss a customized solution for my gym or fitness club.",
  clinic:
    "Hello Sparo Team, I explored your clinic website and healthcare management software demo. I would like to discuss a customized solution for my clinic.",
  yoga:
    "Hello Sparo Team, I explored your yoga classes website and studio management demo. I would like to discuss a customized solution for my yoga studio.",
  coaching:
    "Hello Sparo Team, I explored your coaching institute website and education management demo. I would like to discuss a customized solution for my coaching institute.",
  salon:
    "Hello Sparo Team, I explored your hair salon website demo and Sparo platform options. I would like to discuss a customized solution for my salon.",
  barber:
    "Hello Sparo Team, I explored your barber shop website demo and Sparo platform options. I would like to discuss a customized solution for my barbershop.",
  nails:
    "Hello Sparo Team, I explored your nail studio website demo and Sparo platform options. I would like to discuss a customized solution for my nail studio.",
  beauty:
    "Hello Sparo Team, I explored your beauty salon and makeup studio website demo. I would like to discuss a customized solution for my beauty business.",
  lashes:
    "Hello Sparo Team, I explored your eyebrows and lashes studio website demo. I would like to discuss a customized solution for my lash and brow studio.",
  medspa:
    "Hello Sparo Team, I explored your medspa and clinical aesthetics website demo. I would like to discuss a customized solution for my medspa clinic.",
  massage:
    "Hello Sparo Team, I explored your massage therapy website demo and Sparo platform options. I would like to discuss a customized solution for my massage studio.",
  spa:
    "Hello Sparo Team, I explored your day spa and sauna website demo. I would like to discuss a customized solution for my spa.",
  waxing:
    "Hello Sparo Team, I explored your waxing and hair removal studio website demo. I would like to discuss a customized solution for my studio.",
  tattoo:
    "Hello Sparo Team, I explored your tattoo and piercing studio website demo. I would like to discuss a customized solution for my tattoo studio.",
  tanning:
    "Hello Sparo Team, I explored your tanning studio website demo. I would like to discuss a customized solution for my tanning business.",
  physiotherapy:
    "Hello Sparo Team, I explored your physiotherapy and sports rehab website demo. I would like to discuss a customized solution for my clinic.",
  wellness:
    "Hello Sparo Team, I explored your holistic wellness website demo. I would like to discuss a customized solution for my wellness center.",
  "pet-grooming":
    "Hello Sparo Team, I explored your pet grooming salon website demo. I would like to discuss a customized solution for my pet grooming business.",
  "pet-shop":
    "Hello Sparo Team, I explored your pet shop e-commerce website and retail management demo. I would like to discuss a customized solution for my pet store.",
  sparo:
    "Hello Sparo Team, I explored the Sparo multi-industry demo platform. I would like to discuss a custom website, Sparo software, or tailored digital solution for my business.",
  custom:
    "Hello Sparo Team, I would like to discuss a customized website or business management software solution.",
};

export function getContextualWhatsAppMessage(
  industry: IndustryId | "sparo" | "custom",
  leadSlug?: string | null
): string {
  const base = INDUSTRY_WHATSAPP_MESSAGES[industry] || INDUSTRY_WHATSAPP_MESSAGES.sparo;
  if (leadSlug && industry !== "sparo" && industry !== "custom") {
    const label = INDUSTRY_REGISTRY[industry]?.name || industry;
    return `${base} (Preview reference: ${leadSlug} / ${label})`;
  }
  return base;
}

export function getContextualWhatsAppUrl(
  industry: IndustryId | "sparo" | "custom",
  leadSlug?: string | null
): string {
  return buildWhatsAppClickUrl(getContextualWhatsAppMessage(industry, leadSlug));
}
