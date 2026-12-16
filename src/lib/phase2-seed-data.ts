import type { WhatsAppLogEntry } from "@/lib/seed-data";

// ======================= ARCHITECTURE TYPES & SEED =======================
export type ArchTypology =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Landscape"
  | "Interior Architecture";

export interface ArchMaterialSwatch {
  name: string;
  code: string;
  finish: string;
  origin: string;
  colorHex: string;
}

export interface ArchPortfolioProject {
  slug: string;
  title: string;
  typology: ArchTypology;
  location: string;
  areaSqFt: string;
  year: string;
  heroImage: string;
  interiorImage: string;
  constructionImage: string;
  blueprintImage: string;
  summary: string;
  conceptNarrative: string;
  sustainabilityNotes: string[];
  materials: ArchMaterialSwatch[];
  evolutionSteps: { phase: string; note: string }[];
}

export interface ArchLead {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  typology: ArchTypology;
  location: string;
  areaSqFt: string;
  budgetInr: string;
  stage: "New Enquiry" | "Consult Scheduled" | "Proposal Sent" | "Converted";
  consultDate?: string;
  notes: string;
  date: string;
}

export interface ArchProjectRecord {
  id: string;
  title: string;
  clientName: string;
  typology: ArchTypology;
  location: string;
  stage: "Concept Design" | "Working Drawings" | "Site Execution" | "Handover";
  progressPct: number;
  budgetEstimatedInr: number;
  actualSpentInr: number;
  leadArchitect: string;
  nextMilestone: string;
  deadline: string;
}

export interface ArchDrawing {
  id: string;
  projectId: string;
  title: string;
  version: string;
  sheetCode: string;
  uploadedDate: string;
  status: "Pending Client Approval" | "Approved" | "Revision Requested";
  clientComment?: string;
}

export interface ArchInvoice {
  id: string;
  projectId: string;
  clientName: string;
  milestone: string;
  amountInr: number;
  status: "Pending" | "Paid";
  dueDate: string;
}

export interface ArchSiteLog {
  id: string;
  projectId: string;
  date: string;
  author: string;
  contractor: string;
  summary: string;
  checklistDone: boolean;
  issueFlag?: string;
  issueResolved?: boolean;
  photoUrl: string;
}

export interface ArchClientMessage {
  id: string;
  sender: "Client" | "Studio Architect";
  text: string;
  timestamp: string;
}

export interface ArchitectureState {
  portfolio: ArchPortfolioProject[];
  leads: ArchLead[];
  projects: ArchProjectRecord[];
  drawings: ArchDrawing[];
  invoices: ArchInvoice[];
  siteLogs: ArchSiteLog[];
  clientMessages: ArchClientMessage[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    enquirySubmitted: boolean;
    proposalAndProjectCreated: boolean;
    clientApprovedAndBilled: boolean;
  };
}

// ======================= INTERIOR DESIGN TYPES & SEED =======================
export type InteriorCategory =
  | "Residential Interiors"
  | "Commercial Interiors"
  | "Modular Kitchens"
  | "Living Spaces"
  | "Bedrooms"
  | "Office Interiors"
  | "Renovation";

export interface InteriorProject {
  id: string;
  title: string;
  category: InteriorCategory;
  location: string;
  areaSqFt: string;
  styleTag: string;
  image: string;
  materials: string[];
  description: string;
}

export interface InteriorRoomPlan {
  id: string;
  roomName: string;
  projectTitle: string;
  budgetInr: number;
  spentInr: number;
  moodTitle: string;
  furnitureItems: string[];
  materialFinishes: string[];
  approvalStatus: "Pending Approval" | "Approved" | "Revision Requested";
  installDate: string;
  progressPct: number;
}

export interface InteriorVendor {
  id: string;
  name: string;
  category: "Joinery & Kitchen" | "Stone & Marble" | "Lighting" | "Soft Furnishings";
  leadTime: string;
  activeOrderInr: number;
  status: "In Fabrication" | "Dispatched" | "Installed";
}

export interface InteriorEnquiry {
  id: string;
  clientName: string;
  phone: string;
  category: InteriorCategory;
  packageName: string;
  areaSqFt: string;
  status: "New Brief" | "Moodboard Shared" | "Active Project";
  date: string;
}

export interface InteriorState {
  showcase: InteriorProject[];
  enquiries: InteriorEnquiry[];
  rooms: InteriorRoomPlan[];
  vendors: InteriorVendor[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    briefSubmitted: boolean;
    roomPlanned: boolean;
    moodboardApproved: boolean;
  };
}

// ======================= PET SHOP TYPES & SEED =======================
export type PetCategory = "Pet Food" | "Accessories" | "Toys" | "Grooming Products";

export interface PetProduct {
  id: string;
  name: string;
  category: PetCategory;
  petType: "Dog" | "Cat" | "All Pets";
  priceInr: number;
  stock: number;
  soldCount: number;
  supplier: string;
  badge?: string;
  description: string;
  image: string;
}

export interface PetProfile {
  id: string;
  ownerName: string;
  phone: string;
  petName: string;
  breed: string;
  ageYears: number;
  favoriteCategory: PetCategory;
  lastOrderDate: string;
  nextRefillDue: string;
}

export interface PetOrder {
  id: string;
  customerName: string;
  phone: string;
  petName: string;
  items: { productId: string; name: string; qty: number; priceInr: number }[];
  totalInr: number;
  status: "Placed" | "Packed" | "Shipped" | "Delivered";
  date: string;
}

export interface PetPurchaseOrder {
  id: string;
  supplier: string;
  itemSummary: string;
  amountInr: number;
  status: "Ordered" | "Received";
  date: string;
}

export interface PetShopState {
  products: PetProduct[];
  profiles: PetProfile[];
  orders: PetOrder[];
  purchaseOrders: PetPurchaseOrder[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    orderPlaced: boolean;
    orderFulfilled: boolean;
    refillReminded: boolean;
  };
}

// ======================= FACTORIES =======================
export function createArchitectureSeed(): ArchitectureState {
  return {
    portfolio: [
      {
        slug: "narmada-courtyard-house",
        title: "Narmada Courtyard Residence (Sample)",
        typology: "Residential",
        location: "Shahpura, Bhopal (Sample)",
        areaSqFt: "4,850 sq.ft",
        year: "2026",
        heroImage: "/images/architecture/pavilion-hero.jpg",
        interiorImage: "/images/interior/atrium.jpg",
        constructionImage: "/images/architecture/site-construction.jpg",
        blueprintImage: "/images/architecture/blueprint-materials.jpg",
        summary:
          "A climate-responsive concrete and reclaimed Burma teak residence organized around a shaded water court and cross-ventilated veranda.",
        conceptNarrative:
          "Sample Concept Brief: Designed to mitigate Central India's peak May heat through deep cantilevered overhangs, breathable lime-plaster interiors, and a central rainwater court that cools prevailing south-west breezes before they enter living volumes.",
        sustainabilityNotes: [
          "60% natural daytime illumination via north-facing clerestory slits",
          "45,000L subterranean rainwater harvesting & greywater garden recharge",
          "Locally quarried Dholpur & basalt masonry reducing transport footprint",
        ],
        materials: [
          { name: "Board-Formed Concrete", code: "MAT-01", finish: "Matte Raw Seal", origin: "Site Cast", colorHex: "#8C8A84" },
          { name: "Reclaimed Burma Teak", code: "MAT-02", finish: "Natural Oil Rub", origin: "Central India Salvage", colorHex: "#8B5E3C" },
          { name: "Honed Kota Limestone", code: "MAT-03", finish: "River-Washed", origin: "Rajasthan Quarry", colorHex: "#626B64" },
          { name: "Unlacquered Brass", code: "MAT-04", finish: "Aged Patina", origin: "Artisan Cast", colorHex: "#B58D4C" },
        ],
        evolutionSteps: [
          { phase: "01. Massing & Solar Study", note: "Split north/south volumes around an open thermal court." },
          { phase: "02. Structural Frame", note: "Exposed RCC cantilevers poured using precision pine shuttering." },
          { phase: "03. Material Envelope", note: "Timber louvers & stone flooring calibrated for glare-free living." },
        ],
      },
      {
        slug: "arera-monolith-studio",
        title: "Arera Monolith Workspace (Sample)",
        typology: "Commercial",
        location: "Arera Colony, Bhopal (Sample)",
        areaSqFt: "6,200 sq.ft",
        year: "2026",
        heroImage: "/images/interior/atrium.jpg",
        interiorImage: "/images/interior/living-hero.jpg",
        constructionImage: "/images/architecture/site-construction.jpg",
        blueprintImage: "/images/architecture/blueprint-materials.jpg",
        summary:
          "Double-height daylight office gallery combining acoustic timber baffles, exposed structural concrete ribs, and quiet meeting courtyards.",
        conceptNarrative:
          "Sample Concept Brief: Breaks away from sealed glass office towers by turning circulation corridors into sunlit exhibition walkways lined with native ficus planters.",
        sustainabilityNotes: [
          "Double-glazed low-E facade reducing HVAC tonnage by 32%",
          "Acoustic PET & teak slats crafted from recycled post-industrial felt",
        ],
        materials: [
          { name: "Architectural Concrete", code: "MAT-05", finish: "Satin Micro-Topping", origin: "Site Cast", colorHex: "#A4A29C" },
          { name: "Smoked White Oak", code: "MAT-06", finish: "Brushed Matte", origin: "FSC Certified", colorHex: "#7A5B42" },
        ],
        evolutionSteps: [
          { phase: "01. Structural Grid", note: "Column-free 9m span studio floor plate." },
          { phase: "02. Acoustic Envelope", note: "Suspended timber fins integrating concealed linear lighting." },
        ],
      },
      {
        slug: "vindhya-lake-pavilion",
        title: "Vindhya Horizon Retreat (Sample)",
        typology: "Hospitality",
        location: "Upper Lake Ridge, Bhopal (Sample)",
        areaSqFt: "9,400 sq.ft",
        year: "2025",
        heroImage: "/images/architecture/blueprint-materials.jpg",
        interiorImage: "/images/interior/bedroom.jpg",
        constructionImage: "/images/architecture/site-construction.jpg",
        blueprintImage: "/images/architecture/pavilion-hero.jpg",
        summary:
          "Stepped stone hospitality pavilions overlooking water contours, weaving dry-stack basalt walls with serene minimalist guest suites.",
        conceptNarrative:
          "Sample Concept Brief: Low-slung pavilions hug the natural contour ridge so every guest suite opens silently onto framed water vistas.",
        sustainabilityNotes: [
          "Zero tree-felling site geometry preserving mature neem & banyan canopy",
          "Passive cross-ventilation & solar thermal water heating",
        ],
        materials: [
          { name: "Dry-Stack Basalt", code: "MAT-07", finish: "Split-Face", origin: "Malwa Plateau", colorHex: "#4D4D4A" },
          { name: "Raw Limewash", code: "MAT-08", finish: "Breathable Mineral", origin: "Traditional Slaked", colorHex: "#EAE4D8" },
        ],
        evolutionSteps: [
          { phase: "01. Contour Survey", note: "Stepped foundations anchored along natural basalt rock." },
          { phase: "02. Pavilion Framing", note: "Thin steel & timber roof decks floating above stone walls." },
        ],
      },
    ],
    leads: [
      {
        id: "arch-lead-1",
        clientName: "Vikramaditya Mehta",
        phone: "+91 98260 44120",
        email: "vikram.sample@example.com",
        typology: "Residential",
        location: "Kolar Road, Bhopal",
        areaSqFt: "4,200 sq.ft",
        budgetInr: "₹2.4 Cr",
        stage: "Consult Scheduled",
        consultDate: "2026-12-18",
        notes: "Corner east-facing plot; seeking contemporary courtyard villa with basement studio.",
        date: "2026-12-15",
      },
      {
        id: "arch-lead-2",
        clientName: "Rhea Kapoor (Hospitality Group)",
        phone: "+91 98932 10884",
        email: "rhea.sample@example.com",
        typology: "Hospitality",
        location: "Kerwa Dam Rd, Bhopal",
        areaSqFt: "11,500 sq.ft",
        budgetInr: "₹6.0 Cr",
        stage: "New Enquiry",
        notes: "Boutique 10-cottage wellness retreat looking for full architectural & landscape scope.",
        date: "2026-12-16",
      },
    ],
    projects: [
      {
        id: "PRJ-ARCH-01",
        title: "Narmada Courtyard Residence",
        clientName: "Devansh & Meera Deshmukh (Demo Client)",
        typology: "Residential",
        location: "Shahpura, Bhopal",
        stage: "Working Drawings",
        progressPct: 68,
        budgetEstimatedInr: 2250000,
        actualSpentInr: 1480000,
        leadArchitect: "Ar. Siddharth Rao",
        nextMilestone: "Plinth Beam Reinforcement Inspection & GFC Joinery Release",
        deadline: "2027-01-12",
      },
      {
        id: "PRJ-ARCH-02",
        title: "Arera Monolith Workspace",
        clientName: "Kriti Ventures",
        typology: "Commercial",
        location: "Arera Colony, Bhopal",
        stage: "Site Execution",
        progressPct: 82,
        budgetEstimatedInr: 1850000,
        actualSpentInr: 1590000,
        leadArchitect: "Ar. Nandini Verma",
        nextMilestone: "Acoustic Timber Baffle Ceiling Sign-Off",
        deadline: "2026-12-29",
      },
    ],
    drawings: [
      {
        id: "DRW-101",
        projectId: "PRJ-ARCH-01",
        title: "Ground Floor Plan & Courtyard Axis",
        version: "Rev 2.4",
        sheetCode: "A-101-GFC",
        uploadedDate: "2026-12-14",
        status: "Pending Client Approval",
        clientComment: "Updated north veranda depth to 9 ft per last review.",
      },
      {
        id: "DRW-102",
        projectId: "PRJ-ARCH-01",
        title: "Section AA — Double Height Atrium & Clerestory",
        version: "Rev 1.8",
        sheetCode: "A-204-SEC",
        uploadedDate: "2026-12-11",
        status: "Approved",
        clientComment: "Approved by client for structural steel detailing.",
      },
      {
        id: "DRW-103",
        projectId: "PRJ-ARCH-01",
        title: "External Timber Louver & Facade Detail",
        version: "Rev 1.2",
        sheetCode: "A-402-DET",
        uploadedDate: "2026-12-15",
        status: "Pending Client Approval",
      },
    ],
    invoices: [
      {
        id: "INV-ARC-301",
        projectId: "PRJ-ARCH-01",
        clientName: "Devansh & Meera Deshmukh",
        milestone: "Stage 2: Schematic Design & 3D Massing Sign-Off",
        amountInr: 350000,
        status: "Paid",
        dueDate: "2026-11-30",
      },
      {
        id: "INV-ARC-302",
        projectId: "PRJ-ARCH-01",
        clientName: "Devansh & Meera Deshmukh",
        milestone: "Stage 3: GFC Working Drawings & Structural Package",
        amountInr: 425000,
        status: "Pending",
        dueDate: "2026-12-24",
      },
    ],
    siteLogs: [
      {
        id: "LOG-01",
        projectId: "PRJ-ARCH-01",
        date: "2026-12-15",
        author: "Ar. Siddharth Rao",
        contractor: "Malwa Structural Builders",
        summary: "Completed first-floor shuttering alignment for cantilevered balcony; concrete pour scheduled post rebar check.",
        checklistDone: true,
        photoUrl: "/images/architecture/site-construction.jpg",
      },
      {
        id: "LOG-02",
        projectId: "PRJ-ARCH-01",
        date: "2026-12-13",
        author: "Site Engineer Kabir",
        contractor: "Narmada Stone Works",
        summary: "Kota slab batch #2 delivered; slight shade variation flagged on 4 pieces — replacement requested.",
        checklistDone: false,
        issueFlag: "4 Kota stone crates awaiting shade match swap",
        issueResolved: false,
        photoUrl: "/images/architecture/blueprint-materials.jpg",
      },
    ],
    clientMessages: [
      {
        id: "msg-1",
        sender: "Studio Architect",
        text: "Welcome to your Client Portal. Sheet A-101-GFC (Rev 2.4) is uploaded for your review with the wider 9 ft veranda.",
        timestamp: "Yesterday, 5:15 PM",
      },
    ],
    whatsappLog: [
      {
        id: "wa-arc-1",
        recipient: "Devansh Deshmukh (+91 98260 12009)",
        templateName: "Drawing Approval Request",
        message: "Namaste Devansh, Sheet A-101-GFC (Rev 2.4) for Narmada Courtyard Residence is ready in your Client Portal for sign-off.",
        timestamp: "Today, 9:30 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      enquirySubmitted: false,
      proposalAndProjectCreated: false,
      clientApprovedAndBilled: false,
    },
  };
}

export function createInteriorSeed(): InteriorState {
  return {
    showcase: [
      {
        id: "int-1",
        title: "Travertine & Walnut Residence (Sample)",
        category: "Living Spaces",
        location: "Arera Colony, Bhopal",
        areaSqFt: "3,400 sq.ft",
        styleTag: "Warm Tactile Luxury",
        image: "/images/interior/living-hero.jpg",
        materials: ["Honed Travertine", "Belgian Linen", "Smoked Walnut", "Aged Brass"],
        description: "Soft plaster walls and sculpted stone hearth paired with low-slung organic seating.",
      },
      {
        id: "int-2",
        title: "Fluted Oak & Calacatta Kitchen (Sample)",
        category: "Modular Kitchens",
        location: "Gulmohar Colony, Bhopal",
        areaSqFt: "420 sq.ft",
        styleTag: "Bespoke Culinary",
        image: "/images/interior/kitchen.jpg",
        materials: ["Fluted Walnut Veneer", "Veined Marble Waterfall", "Brushed Bronze"],
        description: "Concealed appliance pantry, soft-close German hardware, and warm task illumination.",
      },
      {
        id: "int-3",
        title: "Quiet Linen Primary Suite (Sample)",
        category: "Bedrooms",
        location: "Shahpura, Bhopal",
        areaSqFt: "540 sq.ft",
        styleTag: "Restorative Sanctuary",
        image: "/images/interior/bedroom.jpg",
        materials: ["Bouclé Upholstery", "Limewash Plaster", "Woven Jute"],
        description: "Warm diffused cove lighting and bespoke oak joinery crafted for calm sleep.",
      },
      {
        id: "int-4",
        title: "Executive Studio & Boardroom (Sample)",
        category: "Office Interiors",
        location: "MP Nagar, Bhopal",
        areaSqFt: "2,100 sq.ft",
        styleTag: "Warm Commercial",
        image: "/images/interior/atrium.jpg",
        materials: ["Acoustic Felt", "Terrazzo", "Teak Louvers"],
        description: "Daylight-balanced meeting studio built for focused client workshops.",
      },
    ],
    enquiries: [
      {
        id: "INT-ENQ-1",
        clientName: "Niharika Joshi",
        phone: "+91 98261 44510",
        category: "Residential Interiors",
        packageName: "Turnkey Luxury Residence (Sample)",
        areaSqFt: "2,800 sq.ft",
        status: "Moodboard Shared",
        date: "2026-12-15",
      },
    ],
    rooms: [
      {
        id: "RM-101",
        roomName: "Living & Formal Dining",
        projectTitle: "Joshi Residence (Sample)",
        budgetInr: 850000,
        spentInr: 620000,
        moodTitle: "Warm Travertine & Smoked Oak",
        furnitureItems: ["Linen 4-Seater Sectional", "Live-Edge Walnut Coffee Table", "Alabaster Pendant"],
        materialFinishes: ["Natural Honed Travertine", "Belgian Oat Linen", "Brushed Brass Trim"],
        approvalStatus: "Pending Approval",
        installDate: "2027-01-18",
        progressPct: 72,
      },
      {
        id: "RM-102",
        roomName: "Modular Kitchen & Pantry",
        projectTitle: "Joshi Residence (Sample)",
        budgetInr: 640000,
        spentInr: 580000,
        moodTitle: "Fluted Walnut & Quartz Island",
        furnitureItems: ["3m Waterfall Island", "Tall Pull-Out Larder", "Brass Bar Stools ×3"],
        materialFinishes: ["Matte Acrylic Champagne", "Fluted Walnut", "Calacatta Quartz"],
        approvalStatus: "Approved",
        installDate: "2027-01-06",
        progressPct: 88,
      },
      {
        id: "RM-103",
        roomName: "Master Bedroom Sanctuary",
        projectTitle: "Joshi Residence (Sample)",
        budgetInr: 490000,
        spentInr: 240000,
        moodTitle: "Limewash & Bouclé Stillness",
        furnitureItems: ["Channelled Headboard Bed", "Walk-In Glass Wardrobe", "Warm Bedside Sconces"],
        materialFinishes: ["Warm Mineral Limewash", "Ivory Bouclé", "Tinted Bronze Glass"],
        approvalStatus: "Pending Approval",
        installDate: "2027-01-25",
        progressPct: 45,
      },
    ],
    vendors: [
      { id: "VND-1", name: "Central Craft Joinery", category: "Joinery & Kitchen", leadTime: "18 days", activeOrderInr: 410000, status: "In Fabrication" },
      { id: "VND-2", name: "Kishangarh Marble House", category: "Stone & Marble", leadTime: "10 days", activeOrderInr: 285000, status: "Dispatched" },
      { id: "VND-3", name: "Loom & Brass Studio", category: "Lighting", leadTime: "12 days", activeOrderInr: 145000, status: "Installed" },
    ],
    whatsappLog: [
      {
        id: "wa-int-1",
        recipient: "Niharika Joshi (+91 98261 44510)",
        templateName: "Room Moodboard Ready",
        message: "Hi Niharika, the Travertine & Smoked Oak moodboard for your Living & Dining is live in the Client Portal for approval.",
        timestamp: "Today, 10:10 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      briefSubmitted: false,
      roomPlanned: false,
      moodboardApproved: false,
    },
  };
}

export function createPetShopSeed(): PetShopState {
  return {
    products: [
      {
        id: "pet-food-1",
        name: "Salmon & Sweet Potato Grain-Free Kibble (4 kg)",
        category: "Pet Food",
        petType: "Dog",
        priceInr: 1850,
        stock: 28,
        soldCount: 64,
        supplier: "Himalayan Paws Nutrition",
        badge: "Bestseller",
        description: "Cold-pressed omega-rich dog nutrition crafted without corn, soy, or artificial fillers.",
        image: "/images/pets/shop-hero.jpg",
      },
      {
        id: "pet-food-2",
        name: "Wild Tuna & Pumpkin Indoor Cat Formula (2 kg)",
        category: "Pet Food",
        petType: "Cat",
        priceInr: 1290,
        stock: 19,
        soldCount: 41,
        supplier: "PurrPure Foods",
        badge: "Hairball Control",
        description: "High-taurine digestible cat blend enriched with prebiotic pumpkin fiber.",
        image: "/images/pets/cat-wellness.jpg",
      },
      {
        id: "pet-acc-1",
        name: "Elevated Ceramic Bowl & Bamboo Stand",
        category: "Accessories",
        petType: "All Pets",
        priceInr: 1150,
        stock: 15,
        soldCount: 33,
        supplier: "Crafted Tails India",
        description: "Lead-free heavy ceramic bowls supporting neck-friendly feeding posture.",
        image: "/images/pets/shop-hero.jpg",
      },
      {
        id: "pet-toy-1",
        name: "Organic Braided Hemp & Rope Tug Toy",
        category: "Toys",
        petType: "Dog",
        priceInr: 490,
        stock: 42,
        soldCount: 87,
        supplier: "EcoChew Co.",
        badge: "Plastic-Free",
        description: "Unbleached cotton-hemp chew rope safe for teething puppies and daily fetch.",
        image: "/images/pets/grooming-hero.jpg",
      },
      {
        id: "pet-groom-1",
        name: "Oatmeal & Chamomile Soothing Coat Wash (300 ml)",
        category: "Grooming Products",
        petType: "All Pets",
        priceInr: 680,
        stock: 26,
        soldCount: 52,
        supplier: "Velvet Coat Botanicals",
        badge: "pH Balanced",
        description: "Soap-free colloidal oatmeal shampoo calming itchy skin and leaving coats glossy.",
        image: "/images/pets/grooming-hero.jpg",
      },
      {
        id: "pet-acc-2",
        name: "Full-Grain Soft Leather Collar & Brass Tag",
        category: "Accessories",
        petType: "Dog",
        priceInr: 950,
        stock: 14,
        soldCount: 27,
        supplier: "Crafted Tails India",
        description: "Hand-stitched vegetable-tanned collar padded for comfort on long walks.",
        image: "/images/pets/shop-hero.jpg",
      },
    ],
    profiles: [
      {
        id: "prof-1",
        ownerName: "Aarti Malhotra",
        phone: "+91 98262 77812",
        petName: "Bruno (Golden Retriever)",
        breed: "Golden Retriever",
        ageYears: 3,
        favoriteCategory: "Pet Food",
        lastOrderDate: "2026-11-28",
        nextRefillDue: "2026-12-20",
      },
      {
        id: "prof-2",
        ownerName: "Kabir Sengupta",
        phone: "+91 99812 33091",
        petName: "Milo (Indie Tabby)",
        breed: "Domestic Shorthair",
        ageYears: 2,
        favoriteCategory: "Grooming Products",
        lastOrderDate: "2026-12-09",
        nextRefillDue: "2027-01-05",
      },
    ],
    orders: [
      {
        id: "PS-ORD-201",
        customerName: "Aarti Malhotra",
        phone: "+91 98262 77812",
        petName: "Bruno",
        items: [{ productId: "pet-food-1", name: "Salmon & Sweet Potato Grain-Free Kibble (4 kg)", qty: 1, priceInr: 1850 }],
        totalInr: 1850,
        status: "Delivered",
        date: "2026-11-28",
      },
      {
        id: "PS-ORD-202",
        customerName: "Kabir Sengupta",
        phone: "+91 99812 33091",
        petName: "Milo",
        items: [{ productId: "pet-food-2", name: "Wild Tuna & Pumpkin Indoor Cat Formula (2 kg)", qty: 1, priceInr: 1290 }],
        totalInr: 1290,
        status: "Packed",
        date: "2026-12-15",
      },
    ],
    purchaseOrders: [
      {
        id: "PO-PET-81",
        supplier: "Himalayan Paws Nutrition",
        itemSummary: "20 × 4kg Salmon Grain-Free Kibble",
        amountInr: 22400,
        status: "Ordered",
        date: "2026-12-14",
      },
    ],
    whatsappLog: [
      {
        id: "wa-pet-1",
        recipient: "Aarti Malhotra (+91 98262 77812)",
        templateName: "Food Bag Refill Reminder",
        message: "Hi Aarti! Bruno's 4kg Salmon Kibble bag is due for refill around 20 Dec. Reply REORDER for same-day Bhopal delivery with 10% loyalty savings.",
        timestamp: "Today, 9:15 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      orderPlaced: false,
      orderFulfilled: false,
      refillReminded: false,
    },
  };
}
