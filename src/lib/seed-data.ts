export interface WhatsAppLogEntry {
  id: string;
  recipient: string;
  templateName: string;
  message: string;
  timestamp: string;
  status: "simulated";
}

// ======================= GYM TYPES & SEED =======================
export interface GymPlan {
  id: string;
  name: string;
  durationMonths: number;
  priceInr: number;
  badge?: string;
  features: string[];
  active: boolean;
}

export interface GymTrainer {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  ptRateInr: number;
  activeClients: number;
  bio: string;
  image: string;
}

export interface GymClass {
  id: string;
  title: string;
  zone: "Power Zone" | "Cardio Zone" | "Mobility & Yoga" | "Combat & HIIT";
  trainerId: string;
  scheduleTime: string;
  days: string;
  capacity: number;
  enrolledCount: number;
  durationMin: number;
}

export interface GymMember {
  id: string;
  name: string;
  phone: string;
  planId: string;
  status: "active" | "trial" | "expiring" | "expired";
  joinDate: string;
  expiryDate: string;
  checkInsThisMonth: number;
  trainerId?: string;
  pendingDueInr: number;
  goal: string;
}

export interface GymCheckIn {
  id: string;
  memberId: string;
  memberName: string;
  timestamp: string;
  zone: string;
}

export interface GymInvoice {
  id: string;
  memberId: string;
  memberName: string;
  item: string;
  amountInr: number;
  paidInr: number;
  mode: "UPI" | "Card" | "Cash";
  status: "paid" | "pending";
  date: string;
}

export interface GymExpense {
  id: string;
  title: string;
  category: "Equipment" | "Rent" | "Payroll" | "Utilities";
  amountInr: number;
  date: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  priceInr: number;
  stock: number;
  soldCount: number;
  description: string;
  image: string;
}

export interface StoreOrder {
  id: string;
  customerName: string;
  phone: string;
  items: { productId: string; name: string; qty: number; priceInr: number }[];
  totalInr: number;
  status: "placed" | "dispatched" | "delivered";
  date: string;
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  discountLabel: string;
  active: boolean;
  redemptions: number;
}

export interface GymState {
  plans: GymPlan[];
  trainers: GymTrainer[];
  classes: GymClass[];
  members: GymMember[];
  checkIns: GymCheckIn[];
  invoices: GymInvoice[];
  expenses: GymExpense[];
  products: StoreProduct[];
  orders: StoreOrder[];
  offers: PromoOffer[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    trialBooked: boolean;
    memberConverted: boolean;
    reminderSent: boolean;
  };
}

// ======================= CLINIC TYPES & SEED =======================
export interface ClinicBranch {
  id: string;
  name: string;
  address: string;
  timings: string;
}

export interface ClinicDoctor {
  id: string;
  name: string;
  specialty: string;
  qualifications: string;
  experienceYears: number;
  branchId: string;
  feeInr: number;
  availableToday: boolean;
  slots: string[];
  bio: string;
  image: string;
}

export interface ClinicService {
  id: string;
  title: string;
  category: "Skin & Hair" | "Dental" | "Physiotherapy" | "Packages";
  durationMin: number;
  priceInr: number;
  description: string;
  isPackage?: boolean;
}

export interface ClinicPatient {
  id: string;
  name: string;
  age: number;
  phone: string;
  branchId: string;
  lastVisit: string;
  tags: string[];
  medicalNote: string;
}

export interface ClinicAppointment {
  id: string;
  patientId: string;
  patientName: string;
  phone: string;
  doctorId: string;
  doctorName: string;
  serviceTitle: string;
  branchId: string;
  date: string;
  slot: string;
  status: "requested" | "confirmed" | "checked-in" | "completed" | "cancelled";
  notes: string;
}

export interface ClinicPrescription {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  vitals: string;
  medicines: { name: string; dosage: string; duration: string }[];
  followUpDays: number;
  followUpDate: string;
}

export interface ClinicInvoice {
  id: string;
  patientId: string;
  patientName: string;
  branchId: string;
  items: string[];
  totalInr: number;
  paidInr: number;
  mode: "UPI" | "Card" | "Cash";
  status: "paid" | "pending";
  date: string;
}

export interface ClinicFollowUp {
  id: string;
  patientId: string;
  patientName: string;
  phone: string;
  dueDate: string;
  reason: string;
  status: "scheduled" | "reminded" | "completed";
}

export interface ClinicCampaign {
  id: string;
  title: string;
  offerCode: string;
  discountText: string;
  active: boolean;
  reachCount: number;
}

export interface ClinicStaff {
  id: string;
  name: string;
  role: string;
  branchId: string;
  shift: string;
}

export interface ClinicState {
  branches: ClinicBranch[];
  doctors: ClinicDoctor[];
  services: ClinicService[];
  patients: ClinicPatient[];
  appointments: ClinicAppointment[];
  prescriptions: ClinicPrescription[];
  invoices: ClinicInvoice[];
  followUps: ClinicFollowUp[];
  products: StoreProduct[];
  orders: StoreOrder[];
  campaigns: ClinicCampaign[];
  staff: ClinicStaff[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    appointmentBooked: boolean;
    consultRecorded: boolean;
    invoiceAndFollowUpCreated: boolean;
  };
}

// ======================= YOGA TYPES & SEED =======================
export type YogaStyleName = "Hatha Yoga" | "Yin Yoga" | "Prenatal Yoga";

export interface YogaStyleDetail {
  id: string;
  name: YogaStyleName;
  sanskritOrSubtitle: string;
  durationMin: number;
  level: string;
  pace: string;
  summary: string;
  benefits: string[];
  idealFor: string;
  sampleScheduleNote: string;
  image: string;
}

export interface YogaPlan {
  id: string;
  name: string;
  cadence: "Monthly" | "Quarterly" | "Class Pack";
  priceInr: number;
  classesIncluded: string;
  perks: string[];
  active: boolean;
  isSample?: boolean;
}

export interface YogaInstructor {
  id: string;
  name: string;
  lineage: string;
  specialty: YogaStyleName;
  experienceYears: number;
  bio: string;
  image: string;
  isSample?: boolean;
}

export interface YogaBatch {
  id: string;
  title: string;
  style: YogaStyleName;
  shift: "Morning" | "Evening";
  mode: "Studio" | "Online" | "Hybrid";
  time: string;
  days: string;
  instructorId: string;
  level: "Gentle" | "All Levels" | "Trimester Safe";
  capacity: number;
  bookedCount: number;
  meetingLink?: string;
  description: string;
}

export interface YogaStudent {
  id: string;
  name: string;
  phone: string;
  preferredStyle: YogaStyleName;
  preferredShift: "Morning" | "Evening";
  planId: string;
  status: "active" | "trial" | "renewal-due";
  joinDate: string;
  renewalDate: string;
  classesAttended: number;
  focusGoal: string;
  progressNote: string;
  source?: "Website Trial Form" | "Timetable Booking" | "Front Desk";
}

export interface YogaRetreat {
  id: string;
  title: string;
  dateRange: string;
  location: string;
  priceInr: number;
  seatsLeft: number;
  registeredNames: string[];
}

export interface CorporateEnquiry {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  teamSize: string;
  preference: string;
  status: "new" | "proposal-sent" | "confirmed";
  date: string;
}

export interface YogaPayment {
  id: string;
  studentId: string;
  studentName: string;
  planName: string;
  amountInr: number;
  mode: "UPI" | "Card" | "Cash";
  status: "paid" | "due";
  date: string;
}

export interface YogaState {
  styles: YogaStyleDetail[];
  plans: YogaPlan[];
  instructors: YogaInstructor[];
  batches: YogaBatch[];
  students: YogaStudent[];
  retreats: YogaRetreat[];
  corporateEnquiries: CorporateEnquiry[];
  payments: YogaPayment[];
  products: StoreProduct[];
  orders: StoreOrder[];
  offers: PromoOffer[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    trialOrBatchBooked: boolean;
    planActivated: boolean;
    attendanceAndReminderDone: boolean;
  };
}

// ======================= COACHING TYPES & SEED =======================
export interface CoachingCourse {
  id: string;
  title: string;
  track: "School Boards" | "Govt Exams" | "UPSC & MPPSC" | "Nursing";
  duration: string;
  feeInr: number;
  batchTiming: string;
  seatsLeft: number;
  syllabusModules: string[];
  highlights: string[];
}

export interface CoachingFaculty {
  id: string;
  name: string;
  subject: string;
  credentials: string;
  experienceYears: number;
  bio: string;
  image: string;
}

export interface CoachingBatch {
  id: string;
  name: string;
  track: string;
  classroom: string;
  facultyId: string;
  timing: string;
  studentCount: number;
  capacity: number;
}

export interface CoachingLead {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  track: CoachingCourse["track"];
  courseId: string;
  source: "Demo Class Booking" | "Admission Registration" | "Walk-in Counselling";
  stage: "new" | "demo-booked" | "demo-attended" | "enrolled";
  preferredSlot: string;
  date: string;
}

export interface CoachingStudent {
  id: string;
  name: string;
  parentPhone: string;
  batchId: string;
  courseTitle: string;
  totalFeeInr: number;
  scholarshipPct: number;
  paidFeeInr: number;
  attendancePct: number;
  lastScorePct: number;
  status: "active" | "fee-due";
}

export interface CoachingInstallment {
  id: string;
  studentId: string;
  studentName: string;
  dueDate: string;
  amountInr: number;
  status: "paid" | "pending" | "overdue";
  mode?: "UPI" | "Card" | "Cash";
}

export interface CoachingTest {
  id: string;
  title: string;
  batchId: string;
  date: string;
  maxMarks: number;
  averageScore: number;
  topperName: string;
  topperScore: number;
  published: boolean;
}

export interface CoachingMaterial {
  id: string;
  title: string;
  track: CoachingCourse["track"];
  format: "PDF Booklet" | "Mock Series" | "Answer Bank";
  pagesOrCount: string;
  downloads: number;
}

export interface CoachingScholarship {
  id: string;
  name: string;
  criteria: string;
  discountPct: number;
  active: boolean;
  awardedCount: number;
}

export interface CoachingState {
  courses: CoachingCourse[];
  faculty: CoachingFaculty[];
  batches: CoachingBatch[];
  leads: CoachingLead[];
  students: CoachingStudent[];
  installments: CoachingInstallment[];
  tests: CoachingTest[];
  materials: CoachingMaterial[];
  scholarships: CoachingScholarship[];
  whatsappLog: WhatsAppLogEntry[];
  journeyFlags: {
    enquirySubmitted: boolean;
    studentEnrolled: boolean;
    feeAndReportTracked: boolean;
  };
}

// ======================= SEED FACTORIES =======================
export function createGymSeed(): GymState {
  return {
    plans: [
      {
        id: "plan-flex",
        name: "Strength & Turf Monthly",
        durationMonths: 1,
        priceInr: 2499,
        features: ["Unlimited Power & Cardio zones", "Locker & steam access", "InBody monthly scan"],
        active: true,
      },
      {
        id: "plan-quarter",
        name: "Performance Quarterly",
        durationMonths: 3,
        priceInr: 6499,
        badge: "Most Popular",
        features: ["All zones + 12 group HIIT classes", "2 PT calibration sessions", "Guest pass (2/month)"],
        active: true,
      },
      {
        id: "plan-annual",
        name: "Forge Black Annual",
        durationMonths: 12,
        priceInr: 18999,
        badge: "Best Value",
        features: ["All-access 365 days + Recovery suite", "Dedicated coach check-ins", "15% off supplements & apparel"],
        active: true,
      },
    ],
    trainers: [
      {
        id: "tr-arjun",
        name: "Arjun Rathore",
        specialty: "Barbell Strength & Hypertrophy",
        experienceYears: 8,
        rating: 4.9,
        ptRateInr: 8500,
        activeClients: 14,
        bio: "CSCS-certified strength coach specializing in posterior chain mechanics and body recomposition.",
        image: "/images/gym/trainer-coaching.jpg",
      },
      {
        id: "tr-meera",
        name: "Meera Deshmukh",
        specialty: "Metabolic HIIT & Athletic Mobility",
        experienceYears: 6,
        rating: 4.9,
        ptRateInr: 7500,
        activeClients: 11,
        bio: "Former track sprinter guiding fat-loss blocks, sled conditioning, and joint-safe mobility.",
        image: "/images/gym/cardio-zone.jpg",
      },
      {
        id: "tr-kabir",
        name: "Kabir Solanki",
        specialty: "Powerlifting & Functional Turf",
        experienceYears: 7,
        rating: 4.8,
        ptRateInr: 8000,
        activeClients: 9,
        bio: "National-level powerlifting medalist coaching squat/bench/deadlift progression.",
        image: "/images/gym/power-zone.jpg",
      },
    ],
    classes: [
      {
        id: "cls-barbell",
        title: "Morning Barbell Foundations",
        zone: "Power Zone",
        trainerId: "tr-arjun",
        scheduleTime: "6:30 AM",
        days: "Mon / Wed / Fri",
        capacity: 14,
        enrolledCount: 11,
        durationMin: 60,
      },
      {
        id: "cls-metcon",
        title: "Turf Sled & Metcon 45",
        zone: "Combat & HIIT",
        trainerId: "tr-meera",
        scheduleTime: "7:30 AM",
        days: "Tue / Thu / Sat",
        capacity: 18,
        enrolledCount: 14,
        durationMin: 45,
      },
      {
        id: "cls-cardio",
        title: "Evening Engine & SkiErg Burn",
        zone: "Cardio Zone",
        trainerId: "tr-meera",
        scheduleTime: "6:30 PM",
        days: "Mon to Fri",
        capacity: 16,
        enrolledCount: 12,
        durationMin: 50,
      },
      {
        id: "cls-mobility",
        title: "Spine & Hip Decompression",
        zone: "Mobility & Yoga",
        trainerId: "tr-kabir",
        scheduleTime: "7:45 PM",
        days: "Tue / Thu",
        capacity: 15,
        enrolledCount: 9,
        durationMin: 45,
      },
    ],
    members: [
      {
        id: "mem-101",
        name: "Rohan Verma",
        phone: "+91 98260 11204",
        planId: "plan-annual",
        status: "active",
        joinDate: "2026-09-10",
        expiryDate: "2027-09-10",
        checkInsThisMonth: 16,
        trainerId: "tr-arjun",
        pendingDueInr: 0,
        goal: "Lean Strength (+4kg Muscle)",
      },
      {
        id: "mem-102",
        name: "Ananya Chaturvedi",
        phone: "+91 98930 44812",
        planId: "plan-quarter",
        status: "expiring",
        joinDate: "2026-09-20",
        expiryDate: "2026-12-20",
        checkInsThisMonth: 14,
        trainerId: "tr-meera",
        pendingDueInr: 0,
        goal: "10K Pace & Core Conditioning",
      },
      {
        id: "mem-103",
        name: "Siddharth Tiwari",
        phone: "+91 97520 88219",
        planId: "plan-flex",
        status: "trial",
        joinDate: "2026-12-14",
        expiryDate: "2026-12-28",
        checkInsThisMonth: 2,
        pendingDueInr: 0,
        goal: "14-Day Free Trial — Fat Loss",
      },
      {
        id: "mem-104",
        name: "Neha Saxena",
        phone: "+91 94250 77310",
        planId: "plan-quarter",
        status: "active",
        joinDate: "2026-11-01",
        expiryDate: "2027-02-01",
        checkInsThisMonth: 12,
        trainerId: "tr-kabir",
        pendingDueInr: 1500,
        goal: "Mobility & Strength PT",
      },
      {
        id: "mem-105",
        name: "Vikramaditya Joshi",
        phone: "+91 99811 23094",
        planId: "plan-flex",
        status: "expiring",
        joinDate: "2026-11-18",
        expiryDate: "2026-12-18",
        checkInsThisMonth: 9,
        pendingDueInr: 2499,
        goal: "Evening Strength Maintenance",
      },
    ],
    checkIns: [
      { id: "chk-1", memberId: "mem-101", memberName: "Rohan Verma", timestamp: "Today, 6:42 AM", zone: "Power Zone" },
      { id: "chk-2", memberId: "mem-102", memberName: "Ananya Chaturvedi", timestamp: "Today, 7:28 AM", zone: "Combat & HIIT" },
      { id: "chk-3", memberId: "mem-104", memberName: "Neha Saxena", timestamp: "Today, 8:15 AM", zone: "Power Zone" },
    ],
    invoices: [
      {
        id: "INV-G-401",
        memberId: "mem-101",
        memberName: "Rohan Verma",
        item: "Forge Black Annual + 8 PT Sessions",
        amountInr: 27499,
        paidInr: 27499,
        mode: "UPI",
        status: "paid",
        date: "2026-12-02",
      },
      {
        id: "INV-G-402",
        memberId: "mem-104",
        memberName: "Neha Saxena",
        item: "Performance Quarterly + PT Balance",
        amountInr: 7999,
        paidInr: 6499,
        mode: "Card",
        status: "pending",
        date: "2026-12-08",
      },
      {
        id: "INV-G-403",
        memberId: "mem-105",
        memberName: "Vikramaditya Joshi",
        item: "Strength & Turf Renewal",
        amountInr: 2499,
        paidInr: 0,
        mode: "UPI",
        status: "pending",
        date: "2026-12-15",
      },
    ],
    expenses: [
      { id: "exp-1", title: "Club Floor Rent (December)", category: "Rent", amountInr: 68000, date: "2026-12-01" },
      { id: "exp-2", title: "Coach Payroll & PT Commissions", category: "Payroll", amountInr: 54000, date: "2026-12-05" },
      { id: "exp-3", title: "Eleiko Bumper Plates & Cable Service", category: "Equipment", amountInr: 14500, date: "2026-12-10" },
    ],
    products: [
      {
        id: "gprod-whey",
        name: "Forge Grass-Fed Whey Isolate (1 kg)",
        category: "Supplements",
        priceInr: 2899,
        stock: 24,
        soldCount: 41,
        description: "27g pure isolate protein per scoop, digestive enzymes, unflavored/cacao.",
        image: "/images/gym/supplement-merch.jpg",
      },
      {
        id: "gprod-shaker",
        name: "Brushed Steel Insulated Shaker (750 ml)",
        category: "Gear",
        priceInr: 899,
        stock: 38,
        soldCount: 64,
        description: "Leak-proof matte slate insulated steel shaker with silent ice whisk.",
        image: "/images/gym/supplement-merch.jpg",
      },
      {
        id: "gprod-tee",
        name: "Heavyweight Training Drop-Shoulder Tee",
        category: "Merch",
        priceInr: 1199,
        stock: 19,
        soldCount: 28,
        description: "240 GSM combed cotton charcoal training tee with breathable mesh back.",
        image: "/images/gym/power-zone.jpg",
      },
    ],
    orders: [
      {
        id: "ORD-G-91",
        customerName: "Rohan Verma",
        phone: "+91 98260 11204",
        items: [{ productId: "gprod-whey", name: "Forge Grass-Fed Whey Isolate (1 kg)", qty: 1, priceInr: 2899 }],
        totalInr: 2899,
        status: "delivered",
        date: "2026-12-12",
      },
    ],
    offers: [
      { id: "off-1", code: "BHOPAL14", title: "14-Day Free Trial Pass", discountLabel: "100% Free Trial", active: true, redemptions: 29 },
      { id: "off-2", code: "BUDDY15", title: "Member Referral Dual Bonus", discountLabel: "15% Off Quarterly", active: true, redemptions: 12 },
    ],
    whatsappLog: [
      {
        id: "wa-g-1",
        recipient: "Ananya Chaturvedi (+91 98930 44812)",
        templateName: "Membership Renewal Reminder",
        message: "Hi Ananya, your Performance Quarterly plan expires on 20 Dec. Renew early with code BUDDY15 for 2 free guest passes!",
        timestamp: "Today, 9:05 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      trialBooked: false,
      memberConverted: false,
      reminderSent: false,
    },
  };
}

export function createClinicSeed(): ClinicState {
  return {
    branches: [
      {
        id: "br-mpnagar",
        name: "MP Nagar Zone-II (Main)",
        address: "Plot 14, Jyoti Cineplex Lane, MP Nagar Zone-II, Bhopal",
        timings: "Mon–Sat • 10:00 AM – 8:00 PM",
      },
      {
        id: "br-kolar",
        name: "Kolar Road Atelier",
        address: "2nd Floor, Signature Plaza, Kolar Road, Bhopal",
        timings: "Mon–Sat • 10:30 AM – 7:30 PM",
      },
    ],
    doctors: [
      {
        id: "doc-nidhi",
        name: "Dr. Nidhi Deshpande",
        specialty: "Dermatology & Hair Aesthetics",
        qualifications: "MD (Dermatology), Fellowship in Laser Science",
        experienceYears: 11,
        branchId: "br-mpnagar",
        feeInr: 700,
        availableToday: true,
        slots: ["10:30 AM", "11:15 AM", "12:30 PM", "4:30 PM", "6:00 PM"],
        bio: "Specializes in clinical acne protocols, pigment correction, and evidence-backed PRP hair restoration.",
        image: "/images/clinic/doctor-derma.jpg",
      },
      {
        id: "doc-arjun",
        name: "Dr. Arjun Kulkarni",
        specialty: "Restorative Dental & Implants",
        qualifications: "MDS (Prosthodontics & Implantology)",
        experienceYears: 9,
        branchId: "br-kolar",
        feeInr: 500,
        availableToday: true,
        slots: ["10:00 AM", "11:30 AM", "2:00 PM", "5:15 PM", "6:45 PM"],
        bio: "Known for gentle single-sitting root canals, digital smile design, and minimally invasive ceramic crowns.",
        image: "/images/clinic/doctor-care.jpg",
      },
      {
        id: "doc-kavya",
        name: "Dr. Kavya Nair",
        specialty: "Spine & Sports Physiotherapy",
        qualifications: "MPT (Musculoskeletal & Manual Therapy)",
        experienceYears: 8,
        branchId: "br-mpnagar",
        feeInr: 600,
        availableToday: true,
        slots: ["9:30 AM", "11:00 AM", "3:30 PM", "5:00 PM"],
        bio: "Guides ergonomic spine recovery, frozen shoulder mobilization, and post-ACL athletic rehabilitation.",
        image: "/images/clinic/clinic-room.jpg",
      },
    ],
    services: [
      {
        id: "srv-skin",
        title: "Clinical Dermatology Consultation",
        category: "Skin & Hair",
        durationMin: 25,
        priceInr: 700,
        description: "Comprehensive skin & scalp analysis using dermoscopy with tailored topical plans.",
      },
      {
        id: "srv-dental",
        title: "Painless Dental Check-up & Scaling",
        category: "Dental",
        durationMin: 35,
        priceInr: 950,
        description: "Ultrasonic plaque removal, digital intraoral screening, and preventive polishing.",
      },
      {
        id: "srv-physio",
        title: "Spine & Joint Physiotherapy Assessment",
        category: "Physiotherapy",
        durationMin: 40,
        priceInr: 600,
        description: "Postural biomechanics assessment, manual release, and customized home mobility plan.",
      },
      {
        id: "pkg-glow",
        title: "4-Session Barrier Repair & Peel Package",
        category: "Packages",
        durationMin: 45,
        priceInr: 7800,
        isPackage: true,
        description: "Medical-grade gentle mandelic peels paired with barrier repair LED therapy.",
      },
      {
        id: "pkg-rehab",
        title: "10-Session Back & Knee Recovery Plan",
        category: "Packages",
        durationMin: 45,
        priceInr: 5200,
        isPackage: true,
        description: "Structured 10-visit rehabilitation with electro-modality and progressive loading.",
      },
    ],
    patients: [
      {
        id: "pat-201",
        name: "Priya Shrivastava",
        age: 29,
        phone: "+91 98262 10492",
        branchId: "br-mpnagar",
        lastVisit: "2026-12-10",
        tags: ["Dermatology", "Follow-up Due"],
        medicalNote: "Fictional Demo Record: Mild rosacea sensitivity; no known drug allergies.",
      },
      {
        id: "pat-202",
        name: "Amitabh Dubey",
        age: 42,
        phone: "+91 94250 31982",
        branchId: "br-kolar",
        lastVisit: "2026-12-12",
        tags: ["Dental Care", "Aligner Consult"],
        medicalNote: "Fictional Demo Record: Completed ultrasonic scaling; scheduled bite scan.",
      },
      {
        id: "pat-203",
        name: "Sunita Agarwal",
        age: 54,
        phone: "+91 98932 55410",
        branchId: "br-mpnagar",
        lastVisit: "2026-12-14",
        tags: ["Physiotherapy", "10-Session Pack"],
        medicalNote: "Fictional Demo Record: Cervical stiffness improvement 60% by session 4.",
      },
    ],
    appointments: [
      {
        id: "APT-301",
        patientId: "pat-201",
        patientName: "Priya Shrivastava",
        phone: "+91 98262 10492",
        doctorId: "doc-nidhi",
        doctorName: "Dr. Nidhi Deshpande",
        serviceTitle: "Clinical Dermatology Consultation",
        branchId: "br-mpnagar",
        date: "2026-12-16",
        slot: "11:15 AM",
        status: "confirmed",
        notes: "Barrier sensitivity review after 3 weeks",
      },
      {
        id: "APT-302",
        patientId: "pat-202",
        patientName: "Amitabh Dubey",
        phone: "+91 94250 31982",
        doctorId: "doc-arjun",
        doctorName: "Dr. Arjun Kulkarni",
        serviceTitle: "Painless Dental Check-up & Scaling",
        branchId: "br-kolar",
        date: "2026-12-16",
        slot: "5:15 PM",
        status: "requested",
        notes: "Requested evening slot post work",
      },
      {
        id: "APT-303",
        patientId: "pat-203",
        patientName: "Sunita Agarwal",
        phone: "+91 98932 55410",
        doctorId: "doc-kavya",
        doctorName: "Dr. Kavya Nair",
        serviceTitle: "Spine & Joint Physiotherapy Assessment",
        branchId: "br-mpnagar",
        date: "2026-12-17",
        slot: "11:00 AM",
        status: "checked-in",
        notes: "Session 5 cervical mobilization",
      },
    ],
    prescriptions: [
      {
        id: "RX-901",
        appointmentId: "APT-301",
        patientId: "pat-201",
        patientName: "Priya Shrivastava",
        doctorName: "Dr. Nidhi Deshpande",
        date: "2026-12-10",
        diagnosis: "Demo Rx: Mild epidermal dehydration & sun sensitivity",
        vitals: "BP 116/76 mmHg • Pulse 72 bpm",
        medicines: [
          { name: "Ceramide Barrier Lotion (Demo)", dosage: "Apply twice daily", duration: "21 days" },
          { name: "Mineral Zinc SPF 50 Gel (Demo)", dosage: "Every morning 20 min pre-sun", duration: "Ongoing" },
        ],
        followUpDays: 14,
        followUpDate: "2026-12-24",
      },
    ],
    invoices: [
      {
        id: "INV-C-501",
        patientId: "pat-201",
        patientName: "Priya Shrivastava",
        branchId: "br-mpnagar",
        items: ["Clinical Dermatology Consultation", "Ceramide Barrier Gel"],
        totalInr: 1450,
        paidInr: 1450,
        mode: "UPI",
        status: "paid",
        date: "2026-12-10",
      },
      {
        id: "INV-C-502",
        patientId: "pat-203",
        patientName: "Sunita Agarwal",
        branchId: "br-mpnagar",
        items: ["10-Session Back & Knee Recovery Plan"],
        totalInr: 5200,
        paidInr: 2600,
        mode: "Card",
        status: "pending",
        date: "2026-12-14",
      },
    ],
    followUps: [
      {
        id: "fu-1",
        patientId: "pat-201",
        patientName: "Priya Shrivastava",
        phone: "+91 98262 10492",
        dueDate: "2026-12-24",
        reason: "Skin barrier hydration progress check",
        status: "scheduled",
      },
    ],
    products: [
      {
        id: "cprod-serum",
        name: "Niacinamide 5% + Panthenol Barrier Serum",
        category: "Dermatology",
        priceInr: 790,
        stock: 32,
        soldCount: 48,
        description: "Fragrance-free dermatologist-formulated calming serum for daily hydration.",
        image: "/images/clinic/apothecary-products.jpg",
      },
      {
        id: "cprod-spf",
        name: "Matte Mineral Daily Sunscreen SPF 50",
        category: "Dermatology",
        priceInr: 680,
        stock: 27,
        soldCount: 55,
        description: "Zero white-cast broad spectrum protection suited for humid Indian summers.",
        image: "/images/clinic/apothecary-products.jpg",
      },
      {
        id: "cprod-oral",
        name: "Hydroxyapatite Sensitivity Repair Paste",
        category: "Oral Care",
        priceInr: 420,
        stock: 41,
        soldCount: 33,
        description: "SLS-free remineralizing toothpaste recommended post dental scaling.",
        image: "/images/clinic/clinic-room.jpg",
      },
    ],
    orders: [
      {
        id: "ORD-C-18",
        customerName: "Priya Shrivastava",
        phone: "+91 98262 10492",
        items: [{ productId: "cprod-serum", name: "Niacinamide 5% + Panthenol Barrier Serum", qty: 1, priceInr: 790 }],
        totalInr: 790,
        status: "delivered",
        date: "2026-12-10",
      },
    ],
    campaigns: [
      {
        id: "cmp-1",
        title: "Winter Skin & Hydration Checkup Drive",
        offerCode: "WINTERCARE",
        discountText: "15% Off Dermatology Peel Packages",
        active: true,
        reachCount: 184,
      },
      {
        id: "cmp-2",
        title: "Annual Dental Scaling Family Camp",
        offerCode: "SMILE20",
        discountText: "20% Off Second Family Member",
        active: true,
        reachCount: 112,
      },
    ],
    staff: [
      { id: "stf-1", name: "Ritu Malviya", role: "Front-Desk Coordinator", branchId: "br-mpnagar", shift: "10 AM – 6 PM" },
      { id: "stf-2", name: "Deepak Sen", role: "Dental Assistant & Sterilization", branchId: "br-kolar", shift: "10 AM – 7 PM" },
      { id: "stf-3", name: "Pooja Chauhan", role: "Pharmacy & Billing Executive", branchId: "br-mpnagar", shift: "12 PM – 8 PM" },
    ],
    whatsappLog: [
      {
        id: "wa-c-1",
        recipient: "Priya Shrivastava (+91 98262 10492)",
        templateName: "Appointment Confirmation",
        message: "Hello Priya, your appointment with Dr. Nidhi Deshpande at MP Nagar Zone-II is confirmed for 16 Dec at 11:15 AM.",
        timestamp: "Today, 9:20 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      appointmentBooked: false,
      consultRecorded: false,
      invoiceAndFollowUpCreated: false,
    },
  };
}

export function createYogaSeed(): YogaState {
  return {
    styles: [
      {
        id: "style-hatha",
        name: "Hatha Yoga",
        sanskritOrSubtitle: "Classical Posture, Breath & Alignment",
        durationMin: 60,
        level: "Beginner Friendly • All Levels",
        pace: "Steady & Mindful",
        summary:
          "Foundational postures held with conscious breathing to build functional core strength, upright spinal posture, and calm mental stamina.",
        benefits: [
          "Improves posture, shoulder mobility, and core stability",
          "Regulates nervous system tension through Pranayama",
          "Accessible pacing tailored for working professionals & beginners",
        ],
        idealFor: "Daily strength, posture correction, and holistic fitness",
        sampleScheduleNote: "Sample Batches: 6:15 AM, 7:30 AM & 6:00 PM",
        image: "/images/yoga/hatha-hero.jpg",
      },
      {
        id: "style-yin",
        name: "Yin Yoga",
        sanskritOrSubtitle: "Deep Connective Tissue & Restorative Stillness",
        durationMin: 60,
        level: "Gentle • Deep Release",
        pace: "Slow, 3–5 Min Supported Holds",
        summary:
          "Floor-based, bolster-supported postures held quietly for several minutes to nourish joints, release deep hip/lumbar fascia, and quiet an overactive mind.",
        benefits: [
          "Releases chronic hip, pelvic, and lower-back stiffness",
          "Activates deep parasympathetic rest & better sleep quality",
          "Pairs organically with strength workouts or desk-heavy routines",
        ],
        idealFor: "Stress recovery, joint flexibility, and evening decompression",
        sampleScheduleNote: "Sample Batches: 8:45 AM & 7:15 PM",
        image: "/images/yoga/yin-yoga.jpg",
      },
      {
        id: "style-prenatal",
        name: "Prenatal Yoga",
        sanskritOrSubtitle: "Trimester-Safe Movement & Maternal Breath",
        durationMin: 50,
        level: "Gentle • 1st–3rd Trimester Safe",
        pace: "Nurturing & Prop-Supported",
        summary:
          "Thoughtfully adapted postures, pelvic-floor awareness, and calming breath practices crafted specifically for expecting mothers in every trimester.",
        benefits: [
          "Eases lower-back ache, hip tightness, and swelling",
          "Builds pelvic mobility and calming breath rhythm for labor",
          "Fosters a warm, supportive small circle of expecting mothers",
        ],
        idealFor: "Expecting mothers seeking safe movement & emotional calm",
        sampleScheduleNote: "Sample Batches: 10:00 AM & 4:45 PM",
        image: "/images/yoga/prenatal-yoga.jpg",
      },
    ],
    plans: [
      {
        id: "yplan-drop",
        name: "8-Class Flex Pack (Sample)",
        cadence: "Class Pack",
        priceInr: 1800,
        classesIncluded: "8 Studio or Hybrid classes (Hatha / Yin)",
        perks: ["Sample validity: 45 days", "Mats & cork bolsters provided", "Pause anytime"],
        active: true,
        isSample: true,
      },
      {
        id: "yplan-month",
        name: "Unlimited Sanctuary Monthly (Sample)",
        cadence: "Monthly",
        priceInr: 2500,
        classesIncluded: "Unlimited Morning & Evening Hatha + Yin",
        perks: ["Includes Sunday Pranayama circle", "Zoom hybrid replay option", "10% off studio props"],
        active: true,
        isSample: true,
      },
      {
        id: "yplan-prenatal",
        name: "Prenatal Care 12-Session Plan (Sample)",
        cadence: "Quarterly",
        priceInr: 3600,
        classesIncluded: "12 guided trimester-safe sessions",
        perks: ["Small group cap (max 8 mats)", "Cushion & bolster props sanitized", "Partner breath session"],
        active: true,
        isSample: true,
      },
    ],
    instructors: [
      {
        id: "yins-aditi",
        name: "Aditi Joshi (Sample Profile)",
        lineage: "Classical Hatha & Pranayama • RYT-500",
        specialty: "Hatha Yoga",
        experienceYears: 9,
        bio: "Sample bio: Guides unhurried, breath-led Hatha foundations calibrated for beginners and busy Bhopal professionals.",
        image: "/images/yoga/yoga-instructor.jpg",
        isSample: true,
      },
      {
        id: "yins-shreya",
        name: "Shreya Menon (Sample Profile)",
        lineage: "Restorative Yin & Meditation Teacher",
        specialty: "Yin Yoga",
        experienceYears: 7,
        bio: "Sample bio: Specializes in prop-supported Yin sequences, myofascial release, and evening nervous-system decompression.",
        image: "/images/yoga/yin-yoga.jpg",
        isSample: true,
      },
      {
        id: "yins-kavita",
        name: "Kavita Tiwari (Sample Profile)",
        lineage: "Certified Prenatal & Women's Wellness Educator",
        specialty: "Prenatal Yoga",
        experienceYears: 8,
        bio: "Sample bio: Supports expecting mothers through safe trimester transitions, pelvic awareness, and calm birth breathing.",
        image: "/images/yoga/prenatal-yoga.jpg",
        isSample: true,
      },
    ],
    batches: [
      {
        id: "ybat-1",
        title: "Sunrise Hatha Yoga & Pranayama",
        style: "Hatha Yoga",
        shift: "Morning",
        mode: "Hybrid",
        time: "6:15 AM",
        days: "Mon – Sat",
        instructorId: "yins-aditi",
        level: "All Levels",
        capacity: 14,
        bookedCount: 10,
        meetingLink: "https://meet.yoga-demo.example/sunrise-hatha",
        description: "Classical sun salutations, alignment postures, and 15 min guided breathing.",
      },
      {
        id: "ybat-2",
        title: "Morning Hatha Strength & Flexibility",
        style: "Hatha Yoga",
        shift: "Morning",
        mode: "Studio",
        time: "7:30 AM",
        days: "Mon – Fri",
        instructorId: "yins-aditi",
        level: "All Levels",
        capacity: 12,
        bookedCount: 9,
        description: "Steady posture holds designed to build spinal strength and balanced energy.",
      },
      {
        id: "ybat-3",
        title: "Gentle Prenatal Care Circle",
        style: "Prenatal Yoga",
        shift: "Morning",
        mode: "Hybrid",
        time: "10:00 AM",
        days: "Mon / Wed / Fri",
        instructorId: "yins-kavita",
        level: "Trimester Safe",
        capacity: 8,
        bookedCount: 5,
        meetingLink: "https://meet.yoga-demo.example/prenatal-circle",
        description: "Safe bolster-supported hip opening, back relief, and gentle pelvic breathing.",
      },
      {
        id: "ybat-4",
        title: "Evening Hatha Unwind",
        style: "Hatha Yoga",
        shift: "Evening",
        mode: "Studio",
        time: "6:00 PM",
        days: "Mon – Sat",
        instructorId: "yins-aditi",
        level: "All Levels",
        capacity: 14,
        bookedCount: 11,
        description: "Post-work posture reset relieving neck, shoulder, and lower-back tightness.",
      },
      {
        id: "ybat-5",
        title: "Candlelight Yin Yoga & Stillness",
        style: "Yin Yoga",
        shift: "Evening",
        mode: "Hybrid",
        time: "7:15 PM",
        days: "Tue / Thu / Sat",
        instructorId: "yins-shreya",
        level: "Gentle",
        capacity: 12,
        bookedCount: 9,
        meetingLink: "https://meet.yoga-demo.example/evening-yin",
        description: "Deep 4-minute supported floor postures melting joint stiffness before sleep.",
      },
      {
        id: "ybat-6",
        title: "Evening Prenatal Breath & Ease",
        style: "Prenatal Yoga",
        shift: "Evening",
        mode: "Studio",
        time: "4:45 PM",
        days: "Tue / Thu / Sat",
        instructorId: "yins-kavita",
        level: "Trimester Safe",
        capacity: 8,
        bookedCount: 4,
        description: "Calm late-afternoon session crafted for working expecting mothers.",
      },
    ],
    students: [
      {
        id: "ystu-1",
        name: "Meenakshi Bhargava",
        phone: "+91 98261 90431",
        preferredStyle: "Hatha Yoga",
        preferredShift: "Morning",
        planId: "yplan-month",
        status: "active",
        joinDate: "2026-10-05",
        renewalDate: "2027-01-05",
        classesAttended: 24,
        focusGoal: "Posture strength & morning breath clarity",
        progressNote: "Sample note: Consistent in 6:15 AM Hatha; improved thoracic mobility.",
        source: "Front Desk",
      },
      {
        id: "ystu-2",
        name: "Karanveer Singh",
        phone: "+91 97542 18820",
        preferredStyle: "Yin Yoga",
        preferredShift: "Evening",
        planId: "yplan-drop",
        status: "renewal-due",
        joinDate: "2026-11-08",
        renewalDate: "2026-12-19",
        classesAttended: 7,
        focusGoal: "Hip release & deep sleep recovery",
        progressNote: "Sample note: 1 class left in 8-Class Pack; ideal for Monthly Unlimited renewal.",
        source: "Front Desk",
      },
      {
        id: "ystu-3",
        name: "Rashi Deshmukh",
        phone: "+91 99260 66214",
        preferredStyle: "Prenatal Yoga",
        preferredShift: "Morning",
        planId: "yplan-prenatal",
        status: "trial",
        joinDate: "2026-12-15",
        renewalDate: "2026-12-22",
        classesAttended: 1,
        focusGoal: "2nd Trimester back ease & breathing",
        progressNote: "Sample note: Attended complimentary Prenatal mat trial; comfortable with props.",
        source: "Website Trial Form",
      },
      {
        id: "ystu-4",
        name: "Ananya Patidar",
        phone: "+91 98931 54112",
        preferredStyle: "Yin Yoga",
        preferredShift: "Evening",
        planId: "yplan-month",
        status: "active",
        joinDate: "2026-11-12",
        renewalDate: "2026-12-21",
        classesAttended: 15,
        focusGoal: "Evening anxiety & neck decompression",
        progressNote: "Sample note: Regular in 7:15 PM Candlelight Yin batch.",
        source: "Timetable Booking",
      },
    ],
    retreats: [
      {
        id: "ret-pachmarhi",
        title: "Weekend Hatha & Yin Silence Immersion (Sample)",
        dateRange: "16 – 18 Jan 2027",
        location: "Satpura Eco Lodge (Sample Retreat)",
        priceInr: 11500,
        seatsLeft: 6,
        registeredNames: ["Meenakshi Bhargava", "Ananya Patidar"],
      },
      {
        id: "ret-prenatal-partner",
        title: "Prenatal Breath & Partner Support Workshop (Sample)",
        dateRange: "28 Dec 2026 • 11:00 AM",
        location: "Bhopal Studio Shala",
        priceInr: 950,
        seatsLeft: 5,
        registeredNames: ["Rashi Deshmukh"],
      },
    ],
    corporateEnquiries: [
      {
        id: "corp-1",
        companyName: "Bhopal Lakeview Design Co. (Sample)",
        contactName: "Shruti Pathak",
        phone: "+91 98270 11223",
        teamSize: "25–40 employees",
        preference: "Twice-weekly evening Yin & desk Hatha session",
        status: "proposal-sent",
        date: "2026-12-13",
      },
    ],
    payments: [
      {
        id: "YPAY-201",
        studentId: "ystu-1",
        studentName: "Meenakshi Bhargava",
        planName: "Unlimited Sanctuary Monthly (Sample)",
        amountInr: 2500,
        mode: "UPI",
        status: "paid",
        date: "2026-12-05",
      },
      {
        id: "YPAY-202",
        studentId: "ystu-2",
        studentName: "Karanveer Singh",
        planName: "8-Class Flex Pack Renewal (Sample)",
        amountInr: 1800,
        mode: "Card",
        status: "due",
        date: "2026-12-15",
      },
      {
        id: "YPAY-203",
        studentId: "ystu-4",
        studentName: "Ananya Patidar",
        planName: "Unlimited Sanctuary Monthly (Sample)",
        amountInr: 2500,
        mode: "UPI",
        status: "paid",
        date: "2026-12-12",
      },
    ],
    products: [
      {
        id: "yprod-mat",
        name: "Natural Cork & Tree Rubber Mat (Sample)",
        category: "Mats",
        priceInr: 2450,
        stock: 18,
        soldCount: 34,
        description: "Antimicrobial cork grip ideal for steady Hatha and Yin sessions.",
        image: "/images/yoga/wellness-props.jpg",
      },
      {
        id: "yprod-blocks",
        name: "Organic Bolster & Cork Block Set (Sample)",
        category: "Props",
        priceInr: 1650,
        stock: 22,
        soldCount: 29,
        description: "Supportive bolster and beveled cork blocks for Yin & Prenatal practice.",
        image: "/images/yoga/wellness-props.jpg",
      },
      {
        id: "yprod-copper",
        name: "Hammered Pure Copper Hydration Vessel (Sample)",
        category: "Wellness",
        priceInr: 1390,
        stock: 20,
        soldCount: 22,
        description: "Artisan copper bottle for mindful morning hydration rituals.",
        image: "/images/yoga/yoga-class.jpg",
      },
    ],
    orders: [
      {
        id: "ORD-Y-41",
        customerName: "Meenakshi Bhargava",
        phone: "+91 98261 90431",
        items: [{ productId: "yprod-mat", name: "Natural Cork & Tree Rubber Mat (Sample)", qty: 1, priceInr: 2450 }],
        totalInr: 2450,
        status: "delivered",
        date: "2026-12-11",
      },
    ],
    offers: [
      { id: "yoff-1", code: "FIRSTTRIAL", title: "Complimentary First Trial Class", discountLabel: "Free Hatha, Yin or Prenatal Trial", active: true, redemptions: 41 },
      { id: "yoff-2", code: "MORNING15", title: "Early Morning Batch Welcome (Sample)", discountLabel: "15% Off First Month", active: true, redemptions: 9 },
      { id: "yoff-3", code: "MAMACARE", title: "Prenatal Continuity Grant (Sample)", discountLabel: "Complimentary Bolster Kit", active: true, redemptions: 6 },
    ],
    whatsappLog: [
      {
        id: "wa-y-1",
        recipient: "Karanveer Singh (+91 97542 18820)",
        templateName: "Membership Renewal Reminder",
        message: "Namaste Karanveer! 1 session remains in your Yin Yoga 8-Class Pack. Renew before 19 Dec with code MORNING15 for priority mat booking.",
        timestamp: "Today, 8:40 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      trialOrBatchBooked: false,
      planActivated: false,
      attendanceAndReminderDone: false,
    },
  };
}

export function createCoachingSeed(): CoachingState {
  return {
    courses: [
      {
        id: "crs-boards",
        title: "Board Mastery Cohort (Classes 9–12)",
        track: "School Boards",
        duration: "10 Months",
        feeInr: 28000,
        batchTiming: "4:15 PM – 6:30 PM",
        seatsLeft: 8,
        syllabusModules: [
          "NCERT Concept Foundation & Derivations",
          "Weekly Chapter Objective + Subjective Drills",
          "Pre-Board 3-Cycle Full Mock Evaluation",
          "Daily 1-on-1 Evening Doubt Counter",
        ],
        highlights: ["Max 35 students per classroom", "Parent monthly report card", "Printed formula handbooks"],
      },
      {
        id: "crs-ssc",
        title: "Bank, SSC CGL & Railway Integrated",
        track: "Govt Exams",
        duration: "8 Months",
        feeInr: 18500,
        batchTiming: "8:00 AM – 11:00 AM",
        seatsLeft: 11,
        syllabusModules: [
          "Quantitative Aptitude Speed Mechanics",
          "Reasoning Puzzles & Data Interpretation",
          "General Awareness & Daily Current Briefs",
          "60 Full-Length CBT Mock Simulators",
        ],
        highlights: ["Bilingual classroom + notes", "Daily 30-min speed math sprint", "Interview & Tier-II drills"],
      },
      {
        id: "crs-upsc",
        title: "UPSC CSE & MPPSC Foundation",
        track: "UPSC & MPPSC",
        duration: "12 Months",
        feeInr: 48000,
        batchTiming: "10:00 AM – 1:30 PM",
        seatsLeft: 6,
        syllabusModules: [
          "GS Papers I–IV + MP Special Coverage",
          "Daily Mains Answer Writing Evaluation",
          "CSAT & Prelims Elimination Workshops",
          "1-on-1 Bureaucracy Mentor Reviews",
        ],
        highlights: ["Evaluated answer sheets in 48 hrs", "Current affairs monthly magazine", "Mock interview board"],
      },
      {
        id: "crs-nursing",
        title: "NORCET & Staff Nurse Ranker Batch",
        track: "Nursing",
        duration: "6 Months",
        feeInr: 16000,
        batchTiming: "2:00 PM – 4:45 PM",
        seatsLeft: 9,
        syllabusModules: [
          "Medical-Surgical & Pediatric Nursing",
          "Image-Based & Clinical Scenario MCQs",
          "Anatomy, Pharmacology & Community Health",
          "Weekly OMR & CBT Practice Exams",
        ],
        highlights: ["Hospital clinical scenario drills", "Previous 10-yr paper bank", "Installment friendly"],
      },
    ],
    faculty: [
      {
        id: "fac-shukla",
        name: "Prof. Arvind Shukla",
        subject: "General Studies & MPPSC Mains",
        credentials: "M.A. Pol. Science • 3x UPSC Interview Mentor",
        experienceYears: 14,
        bio: "Mentored over 400 MPPSC & civil services qualifiers across Madhya Pradesh with structured answer frameworks.",
        image: "/images/coaching/faculty-mentor.jpg",
      },
      {
        id: "fac-neha",
        name: "Dr. Neha Bansal",
        subject: "Science Foundations & Nursing Clinicals",
        credentials: "M.Sc. Clinical Sciences • 11 yrs Teaching",
        experienceYears: 11,
        bio: "Breaks down complex anatomy, biology, and board physics into visual memory anchors.",
        image: "/images/coaching/study-group.jpg",
      },
      {
        id: "fac-sandeep",
        name: "Sandeep Chaturvedi",
        subject: "Quantitative Aptitude & Reasoning",
        credentials: "Cleared SBI PO & SSC CGL • 9 yrs Coaching",
        experienceYears: 9,
        bio: "Known in Bhopal for fast calculation mental models and timed CBT test-taking psychology.",
        image: "/images/coaching/hero-coaching.jpg",
      },
    ],
    batches: [
      { id: "bat-upsc-a", name: "Sankalp UPSC/MPPSC Morning", track: "UPSC & MPPSC", classroom: "Hall A-1", facultyId: "fac-shukla", timing: "10:00 AM", studentCount: 28, capacity: 35 },
      { id: "bat-ssc-a", name: "Pragati SSC & Banking", track: "Govt Exams", classroom: "Hall B-2", facultyId: "fac-sandeep", timing: "8:00 AM", studentCount: 31, capacity: 40 },
      { id: "bat-brd-a", name: "Board Excellence Class 12", track: "School Boards", classroom: "Room C-1", facultyId: "fac-neha", timing: "4:15 PM", studentCount: 24, capacity: 30 },
      { id: "bat-nur-a", name: "Ayushman Nursing Afternoon", track: "Nursing", classroom: "Room B-1", facultyId: "fac-neha", timing: "2:00 PM", studentCount: 26, capacity: 35 },
    ],
    leads: [
      {
        id: "lead-c-1",
        studentName: "Aarav Patidar",
        parentName: "Rajesh Patidar",
        phone: "+91 98265 40123",
        track: "UPSC & MPPSC",
        courseId: "crs-upsc",
        source: "Demo Class Booking",
        stage: "demo-booked",
        preferredSlot: "Tomorrow, 10:00 AM",
        date: "2026-12-15",
      },
      {
        id: "lead-c-2",
        studentName: "Muskan Tomar",
        parentName: "Mahesh Tomar",
        phone: "+91 97524 19844",
        track: "Govt Exams",
        courseId: "crs-ssc",
        source: "Walk-in Counselling",
        stage: "demo-attended",
        preferredSlot: "Morning 8:00 AM",
        date: "2026-12-14",
      },
    ],
    students: [
      {
        id: "cstu-1",
        name: "Ishita Tripathi",
        parentPhone: "+91 98930 72110",
        batchId: "bat-upsc-a",
        courseTitle: "UPSC CSE & MPPSC Foundation",
        totalFeeInr: 48000,
        scholarshipPct: 15,
        paidFeeInr: 28000,
        attendancePct: 94,
        lastScorePct: 86,
        status: "active",
      },
      {
        id: "cstu-2",
        name: "Pranav Chouhan",
        parentPhone: "+91 94251 89032",
        batchId: "bat-ssc-a",
        courseTitle: "Bank, SSC CGL & Railway Integrated",
        totalFeeInr: 18500,
        scholarshipPct: 0,
        paidFeeInr: 10000,
        attendancePct: 88,
        lastScorePct: 79,
        status: "fee-due",
      },
      {
        id: "cstu-3",
        name: "Riya Kushwaha",
        parentPhone: "+91 99931 44012",
        batchId: "bat-brd-a",
        courseTitle: "Board Mastery Cohort (Classes 9–12)",
        totalFeeInr: 28000,
        scholarshipPct: 10,
        paidFeeInr: 25200,
        attendancePct: 96,
        lastScorePct: 91,
        status: "active",
      },
      {
        id: "cstu-4",
        name: "Ankit Solanki",
        parentPhone: "+91 97550 22911",
        batchId: "bat-nur-a",
        courseTitle: "NORCET & Staff Nurse Ranker Batch",
        totalFeeInr: 16000,
        scholarshipPct: 0,
        paidFeeInr: 8000,
        attendancePct: 82,
        lastScorePct: 74,
        status: "fee-due",
      },
    ],
    installments: [
      { id: "INS-701", studentId: "cstu-1", studentName: "Ishita Tripathi", dueDate: "2026-12-28", amountInr: 12800, status: "pending" },
      { id: "INS-702", studentId: "cstu-2", studentName: "Pranav Chouhan", dueDate: "2026-12-14", amountInr: 8500, status: "overdue" },
      { id: "INS-703", studentId: "cstu-3", studentName: "Riya Kushwaha", dueDate: "2026-12-05", amountInr: 12600, status: "paid", mode: "UPI" },
      { id: "INS-704", studentId: "cstu-4", studentName: "Ankit Solanki", dueDate: "2026-12-20", amountInr: 8000, status: "pending" },
    ],
    tests: [
      { id: "tst-1", title: "MPPSC Prelims GS Mock #09", batchId: "bat-upsc-a", date: "2026-12-13", maxMarks: 200, averageScore: 148, topperName: "Ishita Tripathi", topperScore: 174, published: true },
      { id: "tst-2", title: "SSC Quantitative Speed Drill #14", batchId: "bat-ssc-a", date: "2026-12-14", maxMarks: 100, averageScore: 71, topperName: "Pranav Chouhan", topperScore: 88, published: true },
      { id: "tst-3", title: "Class 12 Physics Full Unit Test", batchId: "bat-brd-a", date: "2026-12-15", maxMarks: 70, averageScore: 56, topperName: "Riya Kushwaha", topperScore: 66, published: true },
    ],
    materials: [
      { id: "mat-1", title: "MP Geography & Polity Compendium (2027 Ed.)", track: "UPSC & MPPSC", format: "PDF Booklet", pagesOrCount: "184 Pages", downloads: 214 },
      { id: "mat-2", title: "Quantitative Arithmetic 600 Shortcut Bank", track: "Govt Exams", format: "Mock Series", pagesOrCount: "600 Problems", downloads: 342 },
      { id: "mat-3", title: "NORCET Clinical Scenario Flashcards", track: "Nursing", format: "Answer Bank", pagesOrCount: "320 Cards", downloads: 168 },
      { id: "mat-4", title: "Class 12 Board Topper Answer Scripts", track: "School Boards", format: "PDF Booklet", pagesOrCount: "96 Pages", downloads: 279 },
    ],
    scholarships: [
      { id: "sch-1", name: "Merit Ranker Grant", criteria: "90%+ in 10th/12th Boards or Institute Scholarship Test", discountPct: 25, active: true, awardedCount: 18 },
      { id: "sch-2", name: "Early Bird Batch Scholarship", criteria: "Enrollment 15 days prior to cohort start", discountPct: 10, active: true, awardedCount: 34 },
    ],
    whatsappLog: [
      {
        id: "wa-ed-1",
        recipient: "Pranav Chouhan Parent (+91 94251 89032)",
        templateName: "Installment Due & Test Update",
        message: "Namaste! Pranav scored 88/100 in SSC Speed Drill #14. Gentle reminder: 2nd fee installment of ₹8,500 was due 14 Dec. Pay via UPI link.",
        timestamp: "Today, 10:15 AM",
        status: "simulated",
      },
    ],
    journeyFlags: {
      enquirySubmitted: false,
      studentEnrolled: false,
      feeAndReportTracked: false,
    },
  };
}
