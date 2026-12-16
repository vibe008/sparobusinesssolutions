import { SPARO_CONTACT } from "@/config/contact";

export const SPARO_OFFICIAL_URLS = {
  marketplace: SPARO_CONTACT.website,
  marketplaceListing: SPARO_CONTACT.website,
  business: SPARO_CONTACT.businessUrl,
} as const;

export const SPARO_PLATFORM_CAPABILITIES = [
  {
    title: "Business Discovery & Marketplace Listing",
    detail: "Publish services, photos, hours, and verified booking links on sparoconnects.com.",
  },
  {
    title: "Appointment Management & Online Booking",
    detail: "Live service-duration slot scheduling with staff assignment and client booking portal.",
  },
  {
    title: "POS, Billing & UPI Gateway",
    detail: "Fast front-desk checkout, service/product receipts, and integrated UPI settlement.",
  },
  {
    title: "Staff Management, Attendance & Payroll Commissions",
    detail: "Employee workspace for shift calendars, service splits, and automated commission payouts.",
  },
  {
    title: "Inventory, Memberships & Loyalty Programs",
    detail: "Track salon retail stock, prepaid service packages, and recurring client retention.",
  },
  {
    title: "WhatsApp Automation, Feedback & Multi-Location",
    detail: "Automated booking reminders, customer review collection, analytics, and branch control.",
  },
] as const;

export type SolutionPathType =
  | "custom-saas"
  | "sparo-ecosystem"
  | "retail-saas";
