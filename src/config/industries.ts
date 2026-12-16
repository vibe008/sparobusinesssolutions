import type { SolutionPathType } from "@/config/sparo-product";

export type IndustryId =
  | "gym"
  | "clinic"
  | "yoga"
  | "coaching"
  | "salon"
  | "barber"
  | "nails"
  | "beauty"
  | "lashes"
  | "medspa"
  | "massage"
  | "spa"
  | "waxing"
  | "tattoo"
  | "tanning"
  | "physiotherapy"
  | "wellness"
  | "pet-grooming"
  | "pet-shop"
  | "architecture"
  | "interior-design";

export type IndustryCategoryGroup =
  | "Beauty & Personal Care"
  | "Health & Wellness"
  | "Fitness & Lifestyle"
  | "Education"
  | "Architecture & Design"
  | "Retail & Pet Care";

export const INDUSTRY_CATEGORY_GROUPS: IndustryCategoryGroup[] = [
  "Architecture & Design",
  "Beauty & Personal Care",
  "Health & Wellness",
  "Retail & Pet Care",
  "Fitness & Lifestyle",
  "Education",
];

export interface IndustryDefinition {
  id: IndustryId;
  name: string;
  categoryGroup: IndustryCategoryGroup;
  brandDefault: string;
  tagline: string;
  shortDesc: string;
  basePath: `/${IndustryId}`;
  solutionModel: SolutionPathType;
  dashboardPath?: string;
  portalPath?: string;
  sparoIntegrated?: boolean;
  heroImage: string;
  subRoutes: { label: string; path: string }[];
  palettePreview: {
    bg: string;
    surface: string;
    accent: string;
    ink: string;
  };
  customerFeatures: string[];
  ownerFeatures: string[];
  journeySteps: {
    id: string;
    label: string;
    side: "website" | "dashboard";
    description: string;
  }[];
}

export const INDUSTRY_REGISTRY: Record<IndustryId, IndustryDefinition> = {
  // === 1. ARCHITECTURE & DESIGN ===
  architecture: {
    id: "architecture",
    name: "Architecture Firm",
    categoryGroup: "Architecture & Design",
    brandDefault: "Aakar Atelier Architects",
    tagline: "Swiss editorial portfolio, studio operations SaaS & client portal",
    shortDesc:
      "Flagship architectural studio showcase with individual project case studies, interactive floor plans & material palettes, connected practice management software, and a live client portal.",
    basePath: "/architecture",
    solutionModel: "custom-saas",
    dashboardPath: "/architecture/dashboard",
    portalPath: "/architecture/portal",
    heroImage: "/images/architecture/pavilion-hero.jpg",
    subRoutes: [
      { label: "Studio Home", path: "/architecture" },
      { label: "Project Case Study", path: "/architecture/projects/narmada-courtyard-house" },
      { label: "Client Portal", path: "/architecture/portal" },
      { label: "Studio SaaS", path: "/architecture/dashboard" },
    ],
    palettePreview: { bg: "#F5F4F0", surface: "#FFFFFF", accent: "#141413", ink: "#141413" },
    customerFeatures: [
      "Asymmetric Swiss portfolio with typology filtering",
      "Individual project case studies with drawings & floor plans",
      "Interactive material swatches & before/after comparisons",
      "Sustainability ethos, studio process & journal",
      "Project enquiry & consultation booking synced to CRM",
      "Dedicated interactive Client Portal for approvals & invoices",
    ],
    ownerFeatures: [
      "Lead pipeline, consultation scheduling & fee proposals",
      "Project creation, milestones, dependencies & team tasks",
      "Drawing version history, client feedback & approvals",
      "Quotations, milestone billing, expenses & budget reports",
      "Site progress logs, contractor/vendor tracking & checklists",
      "WhatsApp & email notification previews",
    ],
    journeySteps: [
      {
        id: "enquiry",
        label: "Submit Project Enquiry",
        side: "website",
        description: "Submit site details & typology on /architecture",
      },
      {
        id: "proposal",
        label: "Create Proposal, Project & Drawing",
        side: "dashboard",
        description: "Schedule consult, generate proposal & upload drawing in /architecture/dashboard",
      },
      {
        id: "approve",
        label: "Approve Drawing & Bill in Client Portal",
        side: "dashboard",
        description: "Review & approve design in /architecture/portal and issue milestone invoice",
      },
    ],
  },
  "interior-design": {
    id: "interior-design",
    name: "Interior Design",
    categoryGroup: "Architecture & Design",
    brandDefault: "Vastu & Loom Interiors",
    tagline: "Material-led luxury interior storytelling, room planning & client portal",
    shortDesc:
      "Warm travertine & brass editorial portfolio spanning modular kitchens, residences, offices, and renovations — backed by room-wise mood boards, vendor procurement, and client approvals.",
    basePath: "/interior-design",
    solutionModel: "custom-saas",
    dashboardPath: "/interior-design/dashboard",
    portalPath: "/interior-design/portal",
    heroImage: "/images/interior/living-hero.jpg",
    subRoutes: [
      { label: "Studio Showcase", path: "/interior-design" },
      { label: "Client Portal", path: "/interior-design/portal" },
      { label: "Design SaaS", path: "/interior-design/dashboard" },
    ],
    palettePreview: { bg: "#FAF7F2", surface: "#F0E9DD", accent: "#A97D42", ink: "#251E19" },
    customerFeatures: [
      "Residential, commercial, kitchen & office spatial showcases",
      "Interactive material textures & lighting collections",
      "Before-and-after renovation comparison viewer",
      "Curated design packages & consultation booking",
    ],
    ownerFeatures: [
      "Room-wise project planning & client requirement briefs",
      "Mood boards, furniture schedules & material approvals",
      "Vendor management, procurement & installation timelines",
      "Budget tracking & interactive Client Portal sync",
    ],
    journeySteps: [
      {
        id: "brief",
        label: "Submit Interior Design Brief",
        side: "website",
        description: "Choose package or room scope on /interior-design",
      },
      {
        id: "moodboard",
        label: "Curate Room Mood Board & Vendors",
        side: "dashboard",
        description: "Add room items & vendor procurement in /interior-design/dashboard",
      },
      {
        id: "clientApprove",
        label: "Approve Materials in Client Portal",
        side: "dashboard",
        description: "Client approves finishes & reviews installation schedule in /interior-design/portal",
      },
    ],
  },

  // === 2. FITNESS, HEALTH & EDUCATION (EXISTING 4 + NEW PHYSIO/MEDSPA/WELLNESS) ===
  gym: {
    id: "gym",
    name: "Gym & Fitness",
    categoryGroup: "Fitness & Lifestyle",
    brandDefault: "Forge Performance Club",
    tagline: "Strength, conditioning & athletic membership OS",
    shortDesc:
      "High-contrast athletic club website paired with trial conversion, attendance check-ins, PT billing, supplement POS, and expiry WhatsApp reminders.",
    basePath: "/gym",
    solutionModel: "custom-saas",
    dashboardPath: "/gym/dashboard",
    heroImage: "/images/gym/hero-gym.jpg",
    subRoutes: [
      { label: "Club Home", path: "/gym" },
      { label: "Memberships", path: "/gym/membership" },
      { label: "Classes", path: "/gym/classes" },
      { label: "Trial & Store", path: "/gym/booking" },
    ],
    palettePreview: { bg: "#0C0D0F", surface: "#181A1F", accent: "#C8FF3D", ink: "#FFFFFF" },
    customerFeatures: [
      "Training zones & equipment showcase",
      "Transparent membership plans & offers",
      "Trainer profiles & transformation gallery",
      "Group class schedule & instant spot booking",
      "14-day free trial pass booking",
      "Supplements & club apparel storefront",
    ],
    ownerFeatures: [
      "Trial lead to paid member conversion",
      "Daily attendance & QR/desk check-in log",
      "Membership renewal & pending dues tracker",
      "One-click WhatsApp expiry & dues reminders",
      "Expense ledger & supplement order fulfillment",
      "Revenue & retention analytics",
    ],
    journeySteps: [
      {
        id: "trial",
        label: "Book a 14-day Free Trial",
        side: "website",
        description: "Submit trial pass or class spot on /gym or /gym/booking",
      },
      {
        id: "convert",
        label: "Convert Trial → Active Member",
        side: "dashboard",
        description: "Open /gym/dashboard → Members & Trials → Convert with plan & UPI payment",
      },
      {
        id: "remind",
        label: "Renew & Trigger WhatsApp",
        side: "dashboard",
        description: "Log check-in, generate receipt, or preview automated renewal WhatsApp",
      },
    ],
  },
  clinic: {
    id: "clinic",
    name: "Clinic & Healthcare",
    categoryGroup: "Health & Wellness",
    brandDefault: "Aarogya Care Atelier",
    tagline: "Multi-specialty patient experience & clinic operations",
    shortDesc:
      "Calm, editorial healthcare presence connected to live slot booking, doctor availability, digital Rx demo, billing, follow-ups, and clinic pharmacy store.",
    basePath: "/clinic",
    solutionModel: "custom-saas",
    dashboardPath: "/clinic/dashboard",
    heroImage: "/images/clinic/doctor-derma.jpg",
    subRoutes: [
      { label: "Clinic Home", path: "/clinic" },
      { label: "Services", path: "/clinic/services" },
      { label: "Doctors", path: "/clinic/doctors" },
      { label: "Book Slot", path: "/clinic/appointment" },
      { label: "Care Shop", path: "/clinic/shop" },
    ],
    palettePreview: { bg: "#0B1B3B", surface: "#FAFBFD", accent: "#2B59C3", ink: "#0B1B3B" },
    customerFeatures: [
      "Doctor credentials & live availability",
      "Treatment & package guide with articles",
      "Live date/slot appointment booking",
      "Clinic interior gallery & patient FAQs",
      "Curated dermatology & care apothecary",
      "WhatsApp consultation desk enquiry",
    ],
    ownerFeatures: [
      "Multi-branch appointment queue & calendar",
      "Doctor slot & branch schedule control",
      "Fictional patient visit history & digital Rx demo",
      "Consultation invoice & UPI/Card billing",
      "Automated follow-up & feedback WhatsApp preview",
      "Clinic store inventory & order dispatch",
    ],
    journeySteps: [
      {
        id: "book",
        label: "Book Online Slot",
        side: "website",
        description: "Pick doctor, branch & slot on /clinic or /clinic/appointment",
      },
      {
        id: "confirm",
        label: "Confirm & Consult with Digital Rx",
        side: "dashboard",
        description: "Confirm slot in /clinic/dashboard & issue demo prescription",
      },
      {
        id: "invoice",
        label: "Create Invoice & Schedule Follow-Up",
        side: "dashboard",
        description: "Generate bill, mark UPI paid, and preview follow-up WhatsApp",
      },
    ],
  },
  yoga: {
    id: "yoga",
    name: "Yoga & Wellness",
    categoryGroup: "Health & Wellness",
    brandDefault: "Prana Wellness Studio",
    tagline: "Hatha, Yin & Prenatal Yoga scheduling, trials & studio OS",
    shortDesc:
      "Serene botanical wellness experience built around Hatha, Yin, and Prenatal Yoga — with morning/evening batch schedules, sample fees, trial booking, and complete studio management software.",
    basePath: "/yoga",
    solutionModel: "custom-saas",
    dashboardPath: "/yoga/dashboard",
    heroImage: "/images/yoga/hatha-hero.jpg",
    subRoutes: [
      { label: "Home", path: "/yoga" },
      { label: "Yoga Styles", path: "/yoga/classes" },
      { label: "Schedules", path: "/yoga/schedule" },
      { label: "Plans & Shop", path: "/yoga/membership" },
    ],
    palettePreview: { bg: "#FAF8F2", surface: "#FFFFFF", accent: "#6B8E4E", ink: "#1E3523" },
    customerFeatures: [
      "Dedicated Hatha, Yin & Prenatal Yoga guides",
      "Morning & evening studio/online batch schedule",
      "Interactive breath pacer & sample instructor profiles",
      "One-tap mobile trial class booking (WhatsApp-ready)",
      "Sample memberships, promo offers & props store",
    ],
    ownerFeatures: [
      "Trial enquiry capture & 1-click plan conversion",
      "Morning/evening batch & mat capacity management",
      "Student registration, attendance & progress notes",
      "Fee collection, payment history & renewal alerts",
      "Promotional offers & simulated WhatsApp reminders",
    ],
    journeySteps: [
      {
        id: "trial",
        label: "Reserve Trial Class or Batch Seat",
        side: "website",
        description: "Book a free trial or reserve a mat on /yoga or /yoga/schedule",
      },
      {
        id: "enroll",
        label: "Activate Paid Studio Plan",
        side: "dashboard",
        description: "Convert student trial in /yoga/dashboard & record fee",
      },
      {
        id: "attend",
        label: "Mark Attendance & Send Reminder",
        side: "dashboard",
        description: "Log mat attendance and preview WhatsApp class reminder",
      },
    ],
  },
  coaching: {
    id: "coaching",
    name: "Coaching & Education",
    categoryGroup: "Education",
    brandDefault: "Vidya Shikhar Academy",
    tagline: "Admissions CRM, batch attendance & exam analytics",
    shortDesc:
      "Credible academic portal featuring course curricula, faculty, rankers, scholarship planner, and end-to-end admissions, fee installments, tests & parent WhatsApp alerts.",
    basePath: "/coaching",
    solutionModel: "custom-saas",
    dashboardPath: "/coaching/dashboard",
    heroImage: "/images/coaching/faculty-mentor.jpg",
    subRoutes: [
      { label: "Academy Home", path: "/coaching" },
      { label: "Courses & Materials", path: "/coaching/courses" },
      { label: "Admission & Fees", path: "/coaching/admission" },
      { label: "Demo Enquiry", path: "/coaching/enquiry" },
    ],
    palettePreview: { bg: "#FFFFFF", surface: "#F6F4EF", accent: "#B5E443", ink: "#133427" },
    customerFeatures: [
      "Exam-track switcher (Boards, SSC/Bank, UPSC/MPPSC, Nursing)",
      "Detailed curriculum & study material showcase",
      "Faculty credentials & verified student achievements",
      "Scholarship eligibility estimator & fee schedule",
      "Free demo class booking & online admission form",
    ],
    ownerFeatures: [
      "Admission lead pipeline (Enquiry → Demo → Enrolled)",
      "Batch & classroom allocation + attendance alerts",
      "Multi-installment fee tracking & pending reminders",
      "Weekly exam scorecards & rank analytics",
      "Study material distribution & scholarship rules",
      "Parent WhatsApp notification previews",
    ],
    journeySteps: [
      {
        id: "enquiry",
        label: "Book Demo Class or Submit Admission",
        side: "website",
        description: "Submit enquiry on /coaching/enquiry or register on /coaching/admission",
      },
      {
        id: "enroll",
        label: "Enroll into Batch & Fee Schedule",
        side: "dashboard",
        description: "Convert enquiry in /coaching/dashboard with scholarship & installments",
      },
      {
        id: "track",
        label: "Mark Attendance, Fees & Test Scores",
        side: "dashboard",
        description: "Collect installment, mark roll call & preview Parent WhatsApp alert",
      },
    ],
  },

  // === 3. RETAIL & PET CARE ===
  "pet-shop": {
    id: "pet-shop",
    name: "Pet Shop & Boutique Retail",
    categoryGroup: "Retail & Pet Care",
    brandDefault: "Paws & Pantry Co.",
    tagline: "Boutique pet e-commerce, pet profiles & retail inventory OS",
    shortDesc:
      "Full pet retail storefront across food, toys, accessories & grooming supplies with cart checkout, order tracking, pet accounts, and inventory/supplier management.",
    basePath: "/pet-shop",
    solutionModel: "retail-saas",
    dashboardPath: "/pet-shop/dashboard",
    heroImage: "/images/pets/shop-hero.jpg",
    subRoutes: [
      { label: "Boutique Shop", path: "/pet-shop" },
      { label: "Retail SaaS", path: "/pet-shop/dashboard" },
    ],
    palettePreview: { bg: "#FDFBF7", surface: "#F4EFE6", accent: "#D4653B", ink: "#1B3B2B" },
    customerFeatures: [
      "Category catalog: Pet Food, Accessories, Toys, Grooming",
      "Interactive cart drawer & simulated order checkout",
      "Order status tracking & customer pet profiles",
      "Bundle offers & tailored pet recommendations",
    ],
    ownerFeatures: [
      "Product catalog & real-time inventory stock control",
      "Purchase orders, suppliers & order fulfillment flow",
      "Customer pet profiles & repeat-purchase WhatsApp nudges",
      "Sales billing & retail revenue analytics",
    ],
    journeySteps: [
      {
        id: "shop",
        label: "Add Pet Goods & Checkout",
        side: "website",
        description: "Select food, toys or accessories & complete simulated checkout on /pet-shop",
      },
      {
        id: "fulfill",
        label: "Fulfill Order & Update Stock",
        side: "dashboard",
        description: "Advance order status & check stock in /pet-shop/dashboard",
      },
      {
        id: "repeat",
        label: "Send Repeat Refill Reminder",
        side: "dashboard",
        description: "Trigger simulated WhatsApp food refill reminder for pet profile",
      },
    ],
  },
  "pet-grooming": {
    id: "pet-grooming",
    name: "Pet Grooming",
    categoryGroup: "Retail & Pet Care",
    brandDefault: "Velvet Coat Pet Spa",
    tagline: "Calm coat care, breed sizing & Sparo booking",
    shortDesc:
      "Gentle, trustworthy pet grooming experience with interactive breed-size service packages, coat care protocols, and seamless Sparo Business integration.",
    basePath: "/pet-grooming",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/pets/grooming-hero.jpg",
    subRoutes: [{ label: "Grooming Salon", path: "/pet-grooming" }],
    palettePreview: { bg: "#FBF7F0", surface: "#FFFFFF", accent: "#D86E42", ink: "#204032" },
    customerFeatures: [
      "Interactive breed & coat-size package estimator",
      "Fear-free grooming safety & hygiene standards",
      "Stylist profiles & booking request preview",
    ],
    ownerFeatures: [
      "Powered by Sparo Marketplace & Sparo Business OS",
      "Staff commissions, POS billing & WhatsApp alerts",
      "Optional bespoke pet-portal & custom workflow builds",
    ],
    journeySteps: [
      {
        id: "explore",
        label: "Explore Breed Care Website",
        side: "website",
        description: "Test breed-size grooming estimator on /pet-grooming",
      },
      {
        id: "sparo",
        label: "Compare Sparo Business vs Custom",
        side: "website",
        description: "Review official Sparo Marketplace & POS paths or customize",
      },
    ],
  },

  // === 4. SPARO BEAUTY & PERSONAL CARE (14 TOTAL INCL. PET GROOMING & HEALTH/WELLNESS) ===
  salon: {
    id: "salon",
    name: "Hair Salon & Styling",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Maison Atelier Hair",
    tagline: "Contemporary fashion editorial & stylist booking",
    shortDesc:
      "High-fashion hair styling website with director vs senior stylist tier pricing, lookbook transformations, and Sparo Marketplace & Business integration.",
    basePath: "/salon",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/salon.jpg",
    subRoutes: [{ label: "Salon Home", path: "/salon" }],
    palettePreview: { bg: "#FFFFFF", surface: "#F4F1EC", accent: "#121212", ink: "#121212" },
    customerFeatures: [
      "Editorial lookbook hair showcase",
      "Stylist-tier pricing (Creative Director vs Senior)",
      "Service menu & online appointment request",
    ],
    ownerFeatures: [
      "Sparo Marketplace discovery & verified booking",
      "Sparo Business POS, staff payroll commissions & loyalty",
      "Optional white-label or custom integration",
    ],
    journeySteps: [
      {
        id: "style",
        label: "Select Stylist Tier & Service",
        side: "website",
        description: "Inspect lookbook & tier pricing on /salon",
      },
      {
        id: "connect",
        label: "Connect Sparo or Request Custom",
        side: "website",
        description: "Explore Sparo Business OS or custom studio build",
      },
    ],
  },
  barber: {
    id: "barber",
    name: "Barber Shop",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Brass & Blade Barbers",
    tagline: "Vintage-modern grooming & chair booking",
    shortDesc:
      "Masculine dark-slate & brass heritage barbershop featuring fade portfolios, hot-towel shave rituals, master barber chairs, and Sparo Business integration.",
    basePath: "/barber",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/barber.jpg",
    subRoutes: [{ label: "Barber Shop", path: "/barber" }],
    palettePreview: { bg: "#141816", surface: "#1D2320", accent: "#C69749", ink: "#F5F1E8" },
    customerFeatures: [
      "Master barber chair showcase & fade styles",
      "Signature cut & hot-towel beard ritual builder",
      "Walk-in & pre-booked grooming slots",
    ],
    ownerFeatures: [
      "Sparo chair calendar & quick POS checkout",
      "Commission split tracking & automated SMS/WhatsApp",
      "Custom membership & grooming kit retail add-ons",
    ],
    journeySteps: [
      {
        id: "ritual",
        label: "Pick Barber & Grooming Ritual",
        side: "website",
        description: "Customize cut + beard combo on /barber",
      },
      {
        id: "sparo",
        label: "Explore Sparo Chair Operations",
        side: "website",
        description: "Connect to Sparo Business or enquire custom",
      },
    ],
  },
  nails: {
    id: "nails",
    name: "Nail Studio",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Vernis Nail Lounge",
    tagline: "Fashion-forward nail art & shade studio",
    shortDesc:
      "Expressive alabaster & berry editorial experience featuring interactive shade-finish swatches, BIAB/extension guides, sterilization promises, and Sparo booking.",
    basePath: "/nails",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/nails.jpg",
    subRoutes: [{ label: "Nail Studio", path: "/nails" }],
    palettePreview: { bg: "#FAF6F4", surface: "#F0D9DC", accent: "#7B233C", ink: "#2B181E" },
    customerFeatures: [
      "Interactive gel & BIAB shade palette explorer",
      "Artisan nail art tiers & sterilization protocol",
      "Service booking request & loyalty preview",
    ],
    ownerFeatures: [
      "Sparo appointment slots & repeat refill reminders",
      "Technician commissions & polish inventory tracking",
      "Custom subscription packages option",
    ],
    journeySteps: [
      {
        id: "swatch",
        label: "Preview Shade & Manicure Tier",
        side: "website",
        description: "Select finish & length on /nails",
      },
      {
        id: "sparo",
        label: "Launch on Sparo or Custom",
        side: "website",
        description: "Connect Sparo Marketplace & POS",
      },
    ],
  },
  beauty: {
    id: "beauty",
    name: "Beauty Salon & Makeup",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Noor Bridal & Beauty Studio",
    tagline: "Premium cosmetic & bridal artistry editorial",
    shortDesc:
      "Silk-ivory & rose-bronze luxury beauty showcase featuring bridal look packages, skin-prep timelines, artist credentials, and Sparo operations integration.",
    basePath: "/beauty",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/beauty.jpg",
    subRoutes: [{ label: "Beauty Studio", path: "/beauty" }],
    palettePreview: { bg: "#FCF9F5", surface: "#F5ECE8", accent: "#C07A6B", ink: "#2D1B22" },
    customerFeatures: [
      "Bridal, HD & Editorial makeup package configurator",
      "Pre-event skin prep checklist & artist lookbook",
      "Trial consultation & destination booking enquiry",
    ],
    ownerFeatures: [
      "Sparo client profiles, advance deposits & staff payouts",
      "Package tracking & WhatsApp appointment reminders",
      "Custom bridal contract & gallery portal options",
    ],
    journeySteps: [
      {
        id: "package",
        label: "Configure Bridal / Party Package",
        side: "website",
        description: "Select look & event date on /beauty",
      },
      {
        id: "sparo",
        label: "Choose Sparo or Custom",
        side: "website",
        description: "Explore Sparo Business or custom platform",
      },
    ],
  },
  lashes: {
    id: "lashes",
    name: "Eyebrows & Lashes",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Arch & Flutter Studio",
    tagline: "Minimalist precision lash & brow artistry",
    shortDesc:
      "Ultra-clean architectural beauty presence with interactive curl, density, and brow lamination guides paired with Sparo refill & retention automation.",
    basePath: "/lashes",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/salon.jpg",
    subRoutes: [{ label: "Lash & Brow", path: "/lashes" }],
    palettePreview: { bg: "#FFFFFF", surface: "#F5F2ED", accent: "#1E1D1B", ink: "#1E1D1B" },
    customerFeatures: [
      "Classic, Hybrid & Volume curl/density selector",
      "Brow lamination & tint mapping guide",
      "Aftercare timeline & 2–3 week refill reminders",
    ],
    ownerFeatures: [
      "Sparo automated 18-day infill WhatsApp nudges",
      "Technician utilization, POS & prepaid lash packs",
      "Custom intake consent form extensions",
    ],
    journeySteps: [
      {
        id: "curl",
        label: "Select Lash Density & Brow Care",
        side: "website",
        description: "Preview Classic/Hybrid/Volume styles on /lashes",
      },
      {
        id: "sparo",
        label: "Connect Sparo Infill Scheduling",
        side: "website",
        description: "Explore Sparo Business OS or custom build",
      },
    ],
  },
  waxing: {
    id: "waxing",
    name: "Waxing & Hair Removal",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Silken Botanica Studio",
    tagline: "Clean, hygienic personal care & painless formulas",
    shortDesc:
      "Approachable apricot-cream & terracotta studio site featuring gentle botanical hard/strip wax comparisons, body-area session estimates, and Sparo integration.",
    basePath: "/waxing",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/medspa.jpg",
    subRoutes: [{ label: "Waxing Studio", path: "/waxing" }],
    palettePreview: { bg: "#FDF8F5", surface: "#F7EAE2", accent: "#B85A3A", ink: "#231F1E" },
    customerFeatures: [
      "Body-area duration & combo session estimator",
      "Chamomile hard wax vs botanical strip comparison",
      "Pre/post skin soothing guide & hygienic room standards",
    ],
    ownerFeatures: [
      "Sparo repeat 4-week cycle WhatsApp reminders",
      "Membership passes, staff commissions & UPI POS",
      "Custom package subscription builders",
    ],
    journeySteps: [
      {
        id: "areas",
        label: "Estimate Areas & Combo Time",
        side: "website",
        description: "Select treatment areas on /waxing",
      },
      {
        id: "sparo",
        label: "Connect Sparo Membership Flow",
        side: "website",
        description: "Explore Sparo Business or custom request",
      },
    ],
  },
  tattoo: {
    id: "tattoo",
    name: "Tattoo & Piercing",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Obsidian Ink Collective",
    tagline: "Artistic dark-gallery portfolio & custom piece booking",
    shortDesc:
      "Immersive monochrome gallery featuring style-filtered artist portfolios, curated flash sheets, hospital-grade sterilization transparency, and custom tattoo consultation intake.",
    basePath: "/tattoo",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/tattoo.jpg",
    subRoutes: [{ label: "Tattoo Gallery", path: "/tattoo" }],
    palettePreview: { bg: "#0A0A0C", surface: "#151519", accent: "#9E2A2B", ink: "#EAE6DF" },
    customerFeatures: [
      "Filterable artist portfolios (Fine Line, Blackwork, Realism)",
      "Available Flash Sheet concepts & placement guide",
      "Custom piece brief & sterilization safety overview",
    ],
    ownerFeatures: [
      "Sparo artist slot booking, deposits & aftercare alerts",
      "Booth/artist commission splits & inventory logs",
      "Custom reference upload & consent portal options",
    ],
    journeySteps: [
      {
        id: "concept",
        label: "Submit Placement & Size Brief",
        side: "website",
        description: "Explore flash & submit tattoo brief on /tattoo",
      },
      {
        id: "sparo",
        label: "Connect Sparo Studio Calendar",
        side: "website",
        description: "Review Sparo Business or custom artist portal",
      },
    ],
  },
  tanning: {
    id: "tanning",
    name: "Tanning Studio",
    categoryGroup: "Beauty & Personal Care",
    brandDefault: "Solis Bronze Bar",
    tagline: "Sunlit custom airbrush & UV-free glow studio",
    shortDesc:
      "Warm sunlit golden-sand website with interactive bronze shade intensity selector, organic DHA formula transparency, and event-countdown prep booking.",
    basePath: "/tanning",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/tanning.jpg",
    subRoutes: [{ label: "Tanning Studio", path: "/tanning" }],
    palettePreview: { bg: "#FAF3E8", surface: "#F2E5D2", accent: "#8C4E22", ink: "#221810" },
    customerFeatures: [
      "Interactive shade depth guide (Sun-Kissed to Deep Bronze)",
      "Express 2-hr rinse vs Classic 8-hr solution selector",
      "Event countdown prep checklist & spray-booth booking",
    ],
    ownerFeatures: [
      "Sparo package series, memberships & automated pre-visit tips",
      "Solution batch inventory & staff commission splits",
      "Custom pre-event reminder automation",
    ],
    journeySteps: [
      {
        id: "shade",
        label: "Pick Tone Depth & Rinse Speed",
        side: "website",
        description: "Test custom glow shade selector on /tanning",
      },
      {
        id: "sparo",
        label: "Launch on Sparo or Custom",
        side: "website",
        description: "Connect Sparo Business OS",
      },
    ],
  },
  medspa: {
    id: "medspa",
    name: "Medspa & Clinical Aesthetics",
    categoryGroup: "Health & Wellness",
    brandDefault: "Lumiere Clinical Aesthetics",
    tagline: "Medical-grade aesthetics, laser protocols & Sparo OS",
    shortDesc:
      "Clinical pearl & midnight-slate experience featuring concern-to-protocol navigation, clinician safety credentials, treatment packages, and Sparo Business integration.",
    basePath: "/medspa",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/medspa.jpg",
    subRoutes: [{ label: "Medspa Home", path: "/medspa" }],
    palettePreview: { bg: "#F7F9FB", surface: "#FFFFFF", accent: "#A98754", ink: "#16222F" },
    customerFeatures: [
      "Concern-to-protocol explorer (HydraFacial, Toning, Peels)",
      "Clinical practitioner credentials & laser safety cards",
      "Package enquiry & post-care guidance",
    ],
    ownerFeatures: [
      "Sparo treatment packages, UPI POS & client follow-ups",
      "Practitioner commission tracking & multi-location ready",
      "Optional bespoke patient intake & clinical charting",
    ],
    journeySteps: [
      {
        id: "protocol",
        label: "Explore Aesthetic Protocol",
        side: "website",
        description: "Match skin goal to clinical protocol on /medspa",
      },
      {
        id: "sparo",
        label: "Compare Sparo vs Custom EHR",
        side: "website",
        description: "Explore Sparo Business or custom medspa workflows",
      },
    ],
  },
  massage: {
    id: "massage",
    name: "Massage & Body Therapy",
    categoryGroup: "Health & Wellness",
    brandDefault: "Bhoomi Bodywork & Therapy",
    tagline: "Organic textures, pressure calibration & recovery",
    shortDesc:
      "Warm umber & natural olive sanctuary featuring pressure-level & essential oil selectors, modality breakdown (Deep Tissue, Balinese, Lymphatic), and Sparo booking.",
    basePath: "/massage",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/massage.jpg",
    subRoutes: [{ label: "Therapy Studio", path: "/massage" }],
    palettePreview: { bg: "#EFE7DC", surface: "#FAF6F0", accent: "#677355", ink: "#2E2219" },
    customerFeatures: [
      "Interactive Pressure & Botanical Oil blend selector",
      "Duration & target-zone bodywork guides",
      "Quiet suite preview & membership pack options",
    ],
    ownerFeatures: [
      "Sparo room & therapist calendar scheduling",
      "Session packages, gift passes & therapist payouts",
      "WhatsApp pre-session calm check-in preferences",
    ],
    journeySteps: [
      {
        id: "calibrate",
        label: "Select Modality, Pressure & Oil",
        side: "website",
        description: "Personalize massage preferences on /massage",
      },
      {
        id: "sparo",
        label: "Sync With Sparo Operations",
        side: "website",
        description: "Connect Sparo Marketplace & Business OS",
      },
    ],
  },
  spa: {
    id: "spa",
    name: "Day Spa & Sauna",
    categoryGroup: "Health & Wellness",
    brandDefault: "Vana Thermal Spa & Sauna",
    tagline: "Hospitality thermal circuits, cold plunge & retreats",
    shortDesc:
      "Resort-grade travertine & cedarwood spa design walking guests through thermal sauna/plunge circuits, couple suites, half-day rituals, and Sparo booking.",
    basePath: "/spa",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/spa.jpg",
    subRoutes: [{ label: "Spa Sanctuary", path: "/spa" }],
    palettePreview: { bg: "#F3ECE2", surface: "#FAF7F2", accent: "#3D2E25", ink: "#3D2E25" },
    customerFeatures: [
      "Interactive 4-step Thermal Circuit visual guide",
      "Couple suites, scrub rituals & half-day packages",
      "Gift voucher & spa reservation desk",
    ],
    ownerFeatures: [
      "Sparo multi-room scheduling, packages & hospitality POS",
      "Staff attendance, commission splits & feedback loops",
      "Custom resort voucher & room-capacity workflows",
    ],
    journeySteps: [
      {
        id: "circuit",
        label: "Explore Thermal Circuit & Rituals",
        side: "website",
        description: "Select ritual package on /spa",
      },
      {
        id: "sparo",
        label: "Explore Sparo Hospitality Stack",
        side: "website",
        description: "Review Sparo Business or custom spa portal",
      },
    ],
  },
  physiotherapy: {
    id: "physiotherapy",
    name: "Physical Therapy & Sports Rehab",
    categoryGroup: "Health & Wellness",
    brandDefault: "Kinetic Spine & Sports Rehab",
    tagline: "Clinical sports recovery, biomechanics & session care",
    shortDesc:
      "Athletic slate & kinetic teal rehab portal featuring an interactive body-zone recovery protocol explorer, sports injury milestones, and Sparo scheduling.",
    basePath: "/physiotherapy",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/beauty/physio.jpg",
    subRoutes: [{ label: "Physio Clinic", path: "/physiotherapy" }],
    palettePreview: { bg: "#F4F6F8", surface: "#FFFFFF", accent: "#0E8F7B", ink: "#0F1E36" },
    customerFeatures: [
      "Body-zone rehab explorer (Spine, Knee/ACL, Shoulder)",
      "Return-to-sport milestone plans & therapist bios",
      "10-session recovery package enquiry",
    ],
    ownerFeatures: [
      "Sparo appointment calendar, session packs & billing",
      "Automated follow-up & exercise reminder loops",
      "Custom clinic EHR & multi-branch options",
    ],
    journeySteps: [
      {
        id: "zone",
        label: "Inspect Body-Zone Rehab Plan",
        side: "website",
        description: "Select injury zone & rehab protocol on /physiotherapy",
      },
      {
        id: "sparo",
        label: "Connect Sparo or Custom Rehab OS",
        side: "website",
        description: "Choose Sparo booking or custom clinic system",
      },
    ],
  },
  wellness: {
    id: "wellness",
    name: "Holistic Wellness",
    categoryGroup: "Health & Wellness",
    brandDefault: "Prakriti Integrative House",
    tagline: "Natural mind-body balance, Ayurveda & breathwork",
    shortDesc:
      "Thoughtful sunlit linen wellness hub integrating sound healing, breath coaching, lifestyle nutrition, and restorative retreats with Sparo Marketplace visibility.",
    basePath: "/wellness",
    solutionModel: "sparo-ecosystem",
    sparoIntegrated: true,
    heroImage: "/images/yoga/wellness-props.jpg",
    subRoutes: [{ label: "Wellness House", path: "/wellness" }],
    palettePreview: { bg: "#F6F5F0", surface: "#FFFFFF", accent: "#C97B36", ink: "#1B3B2B" },
    customerFeatures: [
      "Interactive Integrative Wellness Modality Compass",
      "Breathwork, Sound Therapy & Nutrition programs",
      "Discovery consultation & seasonal workshop signups",
    ],
    ownerFeatures: [
      "Sparo discovery listing, session packs & WhatsApp nudges",
      "Practitioner calendar & multi-modality revenue reports",
      "Custom member journal & retreat portal options",
    ],
    journeySteps: [
      {
        id: "compass",
        label: "Explore Wellness Modalities",
        side: "website",
        description: "Test integrative compass on /wellness",
      },
      {
        id: "sparo",
        label: "Connect Sparo Ecosystem",
        side: "website",
        description: "Explore Sparo Marketplace & Business OS",
      },
    ],
  },
};

export const INDUSTRY_LIST: IndustryDefinition[] = Object.values(INDUSTRY_REGISTRY);

export function isValidIndustry(value: string): value is IndustryId {
  return value in INDUSTRY_REGISTRY;
}
