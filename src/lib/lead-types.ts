import type { IndustryId } from "@/config/industries";

export interface LeadCustomization {
  slug: string;
  industry: IndustryId;
  businessName: string;
  shortName: string;
  monogram: string;
  location: string;
  specialtyFocus: string;
  welcomeMessage: string;
  tagline: string;
  ratingBadge?: string;
  contactDisplay: string;
  brandColors: {
    primary: string;
    accent: string;
    accentText: string;
  };
  highlightedFeatures: string[];
}
