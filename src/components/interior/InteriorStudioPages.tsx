"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderKanban,
  LayoutDashboard,
  Palette,
  Sofa,
  Truck,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  futureIsoDays,
  nextDemoId,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview,
} from "@/lib/demo-store";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { DashboardShell, type DashboardTab } from "@/components/shared/DashboardShell";
import { trackDemoEvent } from "@/lib/analytics";
import type { InteriorCategory } from "@/lib/phase2-seed-data";

const MATERIAL_COLLECTION = [
  { name: "Honed Roman Travertine", note: "Matte open-pore limestone for hearths & dining islands", hex: "#E4D9C8" },
  { name: "Fluted Smoked Walnut", note: "Hand-rubbed timber millwork for modular kitchens", hex: "#6B4C35" },
  { name: "Belgian Oat Linen", note: "Breathable natural upholstery for warm living lounges", hex: "#EFECE4" },
  { name: "Unlacquered Aged Brass", note: "Living patina hardware & sculptural lighting pendants", hex: "#B68B4C" },
  { name: "Mineral Limewash Plaster", note: "Zero-VOC textured wall finish diffusing afternoon sun", hex: "#D9D0C1" },
];

const DESIGN_PACKAGES = [
  {
    name: "Modular Kitchen & Joinery Suite",
    scope: "3D Millwork + Hardware + Stone Fabrication (Sample Scope)",
    price: "Sample Estimate: ₹4.5L – ₹8.5L",
  },
  {
    name: "Turnkey Residence Styling",
    scope: "Full Rooms + Mood Boards + Custom Furniture + Site Execution",
    price: "Sample Estimate: ₹16L – ₹38L",
  },
  {
    name: "Commercial & Executive Studio",
    scope: "Acoustic Lounge, Reception, Lighting & Boardroom Fit-Out",
    price: "Sample Estimate: ₹12L – ₹25L",
  },
];

function InteriorPublicShell({
  lead,
  store,
  children,
}: {
  lead: LeadCustomization | null;
  store: ReturnType<typeof useIndustryDemoStore<"interior-design">>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const brandName = lead?.businessName || "Vastu & Loom Interiors";

  const completedSteps: string[] = [];
  if (store.state.journeyFlags.briefSubmitted) completedSteps.push("brief");
  if (store.state.journeyFlags.roomPlanned) completedSteps.push("moodboard");
  if (store.state.journeyFlags.moodboardApproved) completedSteps.push("clientApprove");

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24 text-[#251E19]">
      <LeadBanner lead={lead} dashboardPath="/interior-design/dashboard" variant="warm" />

      <header className="sticky top-0 z-30 border-b border-[#251E19]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href={withLeadQuery("/interior-design", lead?.slug)} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#251E19] font-sparo-serif text-base italic text-[#FAF7F2]">
              V
            </span>
            <div>
              <span className="block font-sparo-serif text-xl leading-none">{brandName}</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#7D6E63]">
                Material Luxury & Spatial Design
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-[#63564C] md:flex">
            <Link href={withLeadQuery("/interior-design#spaces", lead?.slug)} className="hover:text-[#251E19]">
              Spaces
            </Link>
            <Link href={withLeadQuery("/interior-design#materials", lead?.slug)} className="hover:text-[#251E19]">
              Materials
            </Link>
            <Link href={withLeadQuery("/interior-design#packages", lead?.slug)} className="hover:text-[#251E19]">
              Packages
            </Link>
            <Link
              href={withLeadQuery("/interior-design/portal", lead?.slug)}
              className={`inline-flex items-center gap-1 ${pathname?.includes("/portal") ? "font-bold text-[#251E19] underline" : ""}`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              Client Portal
            </Link>
            <Link
              href={withLeadQuery("/interior-design/dashboard", lead?.slug)}
              className="inline-flex items-center gap-1 hover:text-[#251E19]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Design SaaS
            </Link>
          </nav>

          <a
            href="#interior-consult"
            className="rounded-full bg-[#251E19] px-5 py-2 text-xs font-bold text-[#FAF7F2] hover:bg-[#3A3029]"
          >
            Book Consultation
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-14 px-4 pt-8 sm:px-6">{children}</main>

      <footer className="mx-auto mt-16 max-w-7xl border-t border-[#251E19]/12 px-4 py-8 text-xs text-[#63564C] sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>
            <strong className="text-[#251E19]">{brandName}</strong> • {lead?.location || "Bhopal & Central India"} • Fictional demonstration projects & sample package estimates.
          </p>
          <div className="flex gap-4 font-semibold">
            <Link href={withLeadQuery("/interior-design/portal", lead?.slug)} className="underline text-[#251E19]">
              Client Portal
            </Link>
            <Link href={withLeadQuery("/interior-design/dashboard", lead?.slug)} className="underline text-[#251E19]">
              Room Planner SaaS →
            </Link>
          </div>
        </div>
        <SparoStudioFooterStrip industryId="interior-design" leadSlug={lead?.slug} tone="warm" />
      </footer>

      <DemoNavigationBar
        industry="interior-design"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}

// ======================== /interior-design PUBLIC PAGE ========================
export function InteriorHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("interior-design", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [catFilter, setCatFilter] = useState<"All" | InteriorCategory>("All");
  const [sliderPct, setSliderPct] = useState(55);
  const [activeMat, setActiveMat] = useState(0);
  const [briefForm, setBriefForm] = useState({
    clientName: "",
    phone: "",
    category: "Residential Interiors" as InteriorCategory,
    packageName: DESIGN_PACKAGES[1].name,
    areaSqFt: "",
  });
  const [briefId, setBriefId] = useState<string | null>(null);

  const visibleSpaces =
    catFilter === "All"
      ? store.state.showcase
      : store.state.showcase.filter((s) => s.category === catFilter);

  const submitBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefForm.clientName.trim() || !briefForm.phone.trim()) return;
    const id = nextDemoId("INT-ENQ");
    store.setState((prev) => ({
      ...prev,
      enquiries: [
        {
          id,
          clientName: briefForm.clientName.trim(),
          phone: briefForm.phone.trim(),
          category: briefForm.category,
          packageName: briefForm.packageName,
          areaSqFt: briefForm.areaSqFt.trim() || "2,400 sq.ft",
          status: "New Brief",
          date: todayIso(),
        },
        ...prev.enquiries,
      ],
      journeyFlags: { ...prev.journeyFlags, briefSubmitted: true },
    }));
    trackDemoEvent({
      event: "appointment_completed",
      industry: "interior-design",
      leadSlug: lead?.slug,
      feature: "interior_consult_brief",
    });
    setBriefId(id);
    setBriefForm({
      clientName: "",
      phone: "",
      category: "Residential Interiors",
      packageName: DESIGN_PACKAGES[1].name,
      areaSqFt: "",
    });
  };

  return (
    <InteriorPublicShell lead={lead} store={store}>
      {/* Material Monograph Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="inline-block rounded-full bg-[#F0E9DD] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#8B6431]">
            Warm Material Storytelling • Sample Portfolio
          </span>
          <h1 className="mt-4 font-sparo-serif text-4xl font-normal leading-[1.03] tracking-tight sm:text-6xl">
            Rooms composed with <span className="italic text-[#A97D42]">travertine, oak,</span> and quiet light.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#63564C] sm:text-base">
            {lead?.welcomeMessage ||
              "Tailored residential interiors, fluted walnut modular kitchens, and restorative bedrooms crafted around material honesty — backed by room-by-room mood boards and procurement portals."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#interior-consult"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#251E19] px-6 py-3 text-xs font-bold text-[#FAF7F2]"
            >
              Schedule Design Walkthrough <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href={withLeadQuery("/interior-design/portal", lead?.slug)}
              className="rounded-full border border-[#251E19]/30 bg-white px-6 py-3 text-xs font-bold text-[#251E19]"
            >
              Explore Client Moodboard Portal
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-3xl bg-[#E8DFD0]">
            <Image src="/images/interior/living-hero.jpg" alt="Travertine living room" fill priority className="object-cover" />
          </div>
          <div className="grid gap-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#E8DFD0]">
              <Image src="/images/interior/kitchen.jpg" alt="Modular walnut kitchen" fill className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#E8DFD0]">
              <Image src="/images/interior/bedroom.jpg" alt="Linen master suite" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Spatial Filter Showcase */}
      <section id="spaces" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#8B6431]">
              Residential • Commercial • Kitchens • Renovations
            </p>
            <h2 className="mt-1 font-sparo-serif text-3xl sm:text-4xl">Curated Interior Spaces</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Living Spaces", "Modular Kitchens", "Bedrooms", "Office Interiors"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  catFilter === c ? "bg-[#251E19] text-[#FAF7F2]" : "bg-[#F0E9DD] text-[#63564C]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleSpaces.map((sp) => (
            <div key={sp.id} className="overflow-hidden rounded-3xl border border-[#251E19]/10 bg-white">
              <div className="relative h-64 w-full">
                <Image src={sp.image} alt={sp.title} fill className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[#FAF7F2]/95 px-3 py-1 text-[11px] font-bold">
                  {sp.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between text-xs text-[#7D6E63]">
                  <span>{sp.location}</span>
                  <span>{sp.areaSqFt}</span>
                </div>
                <h3 className="mt-1.5 font-sparo-serif text-2xl">{sp.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#63564C]">{sp.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sp.materials.map((m) => (
                    <span key={m} className="rounded-full bg-[#FAF7F2] px-2.5 py-1 text-[10px] font-semibold ring-1 ring-[#251E19]/10">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After Renovation Slider + Material Textures */}
      <section id="materials" className="grid gap-8 rounded-3xl bg-[#F0E9DD] p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-sparo-serif text-2xl sm:text-3xl">Renovation Before & After</h2>
            <input
              type="range"
              min={15}
              max={85}
              value={sliderPct}
              onChange={(e) => setSliderPct(Number(e.target.value))}
              aria-label="Renovation comparison slider"
              className="w-32 accent-[#251E19]"
            />
          </div>
          <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/interior/living-hero.jpg" alt="Finished travertine room" fill className="object-cover" />
            <div className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white" style={{ width: `${sliderPct}%` }}>
              <div className="relative h-full w-[560px]">
                <Image src="/images/architecture/site-construction.jpg" alt="Bare interior shell" fill className="object-cover" />
              </div>
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold text-white">
              Bare Shell
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold">
              Styled Living
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-white p-6">
          <div>
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#A97D42]">
              Material & Finish Library
            </span>
            <h2 className="mt-1 font-sparo-serif text-2xl">Tactile Swatch Palette</h2>
            <div className="mt-4 space-y-2">
              {MATERIAL_COLLECTION.map((mat, i) => (
                <button
                  key={mat.name}
                  type="button"
                  onClick={() => setActiveMat(i)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left text-xs transition ${
                    activeMat === i ? "bg-[#251E19] text-[#FAF7F2]" : "bg-[#FAF7F2] text-[#251E19]"
                  }`}
                >
                  <span className="h-7 w-7 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: mat.hex }} />
                  <div>
                    <p className="font-bold">{mat.name}</p>
                    <p className={`text-[11px] ${activeMat === i ? "text-zinc-300" : "text-[#63564C]"}`}>{mat.note}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Packages & Consultation Brief */}
      <section id="packages" className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-sparo-serif text-3xl">Design & Turnkey Packages (Sample)</h2>
          {DESIGN_PACKAGES.map((pkg) => (
            <div key={pkg.name} className="rounded-2xl border border-[#251E19]/10 bg-white p-5">
              <h3 className="font-sparo-serif text-xl">{pkg.name}</h3>
              <p className="mt-1 text-xs text-[#63564C]">{pkg.scope}</p>
              <p className="mt-2 text-xs font-bold text-[#A97D42]">{pkg.price}</p>
            </div>
          ))}
        </div>

        <div id="interior-consult" className="rounded-3xl bg-[#251E19] p-6 text-[#FAF7F2] sm:p-8">
          <h2 className="font-sparo-serif text-3xl">Book an Interior Consultation</h2>
          <p className="mt-1 text-xs text-zinc-300">
            Submits your room brief straight into <strong>/interior-design/dashboard</strong>.
          </p>
          {briefId ? (
            <div className="mt-5 space-y-3 rounded-2xl bg-white p-5 text-[#251E19]">
              <p className="text-sm font-bold text-emerald-800">Brief {briefId} Logged!</p>
              <div className="flex flex-wrap gap-2">
                <Link href={withLeadQuery("/interior-design/dashboard", lead?.slug)} className="rounded-full bg-[#251E19] px-4 py-2 text-xs font-bold text-white">
                  Open Room Planner SaaS →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppPreview({
                      recipient: "Demo Interior Client",
                      templateName: "Design Brief Logged",
                      message: `Namaste! Your interior brief (${briefId}) has been received by Vastu & Loom.`,
                    })
                  }
                  className="rounded-full border border-[#251E19]/30 px-4 py-2 text-xs font-bold"
                >
                  Preview WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submitBrief} className="mt-5 space-y-3 text-xs text-[#251E19]">
              <input
                required
                value={briefForm.clientName}
                onChange={(e) => setBriefForm((p) => ({ ...p, clientName: e.target.value }))}
                placeholder="Your full name"
                className="w-full rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <input
                required
                type="tel"
                value={briefForm.phone}
                onChange={(e) => setBriefForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="WhatsApp number"
                className="w-full rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={briefForm.category}
                  onChange={(e) => setBriefForm((p) => ({ ...p, category: e.target.value as InteriorCategory }))}
                  className="rounded-xl bg-[#FAF7F2] px-3 py-3 text-sm"
                >
                  <option value="Residential Interiors">Residential Interiors</option>
                  <option value="Modular Kitchens">Modular Kitchens</option>
                  <option value="Office Interiors">Office Interiors</option>
                  <option value="Renovation">Renovation</option>
                </select>
                <input
                  value={briefForm.areaSqFt}
                  onChange={(e) => setBriefForm((p) => ({ ...p, areaSqFt: e.target.value }))}
                  placeholder="Approx. area (sq.ft)"
                  className="rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm"
                />
              </div>
              <button type="submit" className="w-full rounded-full bg-[#A97D42] py-3.5 text-xs font-bold text-white">
                Send Interior Design Brief
              </button>
            </form>
          )}
        </div>
      </section>
    </InteriorPublicShell>
  );
}

// ======================== /interior-design/dashboard ========================
export function InteriorDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("interior-design", lead?.slug);
  const [activeTab, setActiveTab] = useState("rooms");
  const [search, setSearch] = useState("");
  const [newRoom, setNewRoom] = useState({ roomName: "", moodTitle: "", budget: "500000" });

  const { state, setState } = store;

  const tabs: DashboardTab[] = [
    { id: "rooms", label: "Room Plans & Moodboards", badge: state.rooms.length, icon: <Sofa className="h-4 w-4" /> },
    { id: "enquiries", label: "Client Briefs", badge: state.enquiries.length, icon: <Palette className="h-4 w-4" /> },
    { id: "vendors", label: "Vendors & Installation", badge: state.vendors.length, icon: <Truck className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.briefSubmitted) completedSteps.push("brief");
  if (state.journeyFlags.roomPlanned) completedSteps.push("moodboard");
  if (state.journeyFlags.moodboardApproved) completedSteps.push("clientApprove");

  return (
    <>
      <DashboardShell
        industry="interior-design"
        brandName={lead?.businessName || "Vastu & Loom Interiors"}
        subtitle="Room-Wise Mood Boards, Procurement & Installation OS"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        accentColor="#A97D42"
        onResetDemo={store.resetDemo}
        topRightExtra={
          <Link
            href={withLeadQuery("/interior-design/portal", lead?.slug)}
            className="rounded-xl bg-[#F0E9DD] px-3 py-1.5 text-xs font-bold text-[#251E19]"
          >
            Client Portal →
          </Link>
        }
      >
        {activeTab === "rooms" && (
          <div className="space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newRoom.roomName.trim()) return;
                setState((prev) => ({
                  ...prev,
                  rooms: [
                    {
                      id: nextDemoId("RM"),
                      roomName: newRoom.roomName.trim(),
                      projectTitle: "Joshi Residence (Sample)",
                      budgetInr: Number(newRoom.budget) || 500000,
                      spentInr: 120000,
                      moodTitle: newRoom.moodTitle.trim() || "Warm Linen & Oak",
                      furnitureItems: ["Custom Cabinetry", "Ambient Sconce Pair"],
                      materialFinishes: ["Matte Oak Veneer", "Travertine Top"],
                      approvalStatus: "Pending Approval",
                      installDate: futureIsoDays(30),
                      progressPct: 25,
                    },
                    ...prev.rooms,
                  ],
                  journeyFlags: { ...prev.journeyFlags, roomPlanned: true },
                }));
                setNewRoom({ roomName: "", moodTitle: "", budget: "500000" });
              }}
              className="grid gap-2 rounded-2xl border border-zinc-200 bg-white p-4 sm:grid-cols-4"
            >
              <input
                required
                value={newRoom.roomName}
                onChange={(e) => setNewRoom((p) => ({ ...p, roomName: e.target.value }))}
                placeholder="Room name (e.g. Guest Suite)"
                className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
              />
              <input
                value={newRoom.moodTitle}
                onChange={(e) => setNewRoom((p) => ({ ...p, moodTitle: e.target.value }))}
                placeholder="Mood palette title"
                className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
              />
              <input
                type="number"
                value={newRoom.budget}
                onChange={(e) => setNewRoom((p) => ({ ...p, budget: e.target.value }))}
                className="rounded-xl border border-zinc-300 px-3 py-2 text-xs"
              />
              <button type="submit" className="rounded-xl bg-[#251E19] px-3 py-2 text-xs font-bold text-white">
                + Add Room Scope
              </button>
            </form>

            <div className="grid gap-4 md:grid-cols-3">
              {state.rooms
                .filter((r) => r.roomName.toLowerCase().includes(search.toLowerCase()))
                .map((rm) => (
                  <div key={rm.id} className="rounded-2xl border border-zinc-200 bg-white p-5 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>{rm.roomName}</span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] text-amber-900">
                        {rm.approvalStatus}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-[#A97D42]">{rm.moodTitle}</p>
                    <p className="mt-2 text-zinc-600">
                      Budget: {formatInr(rm.budgetInr)} • Spent: {formatInr(rm.spentInr)}
                    </p>
                    <p className="mt-1 text-zinc-500">Furniture: {rm.furnitureItems.join(", ")}</p>
                    <p className="mt-1 text-zinc-500">Install Date: {rm.installDate}</p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5">
            {state.enquiries.map((enq) => (
              <div key={enq.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs">
                <div>
                  <p className="font-bold">
                    {enq.clientName} ({enq.phone})
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    {enq.category} • {enq.packageName} • {enq.areaSqFt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      enquiries: prev.enquiries.map((item) =>
                        item.id === enq.id ? { ...item, status: "Active Project" } : item
                      ),
                      journeyFlags: { ...prev.journeyFlags, roomPlanned: true },
                    }))
                  }
                  className="rounded-lg bg-[#251E19] px-3 py-1.5 text-[11px] font-bold text-white"
                >
                  {enq.status === "Active Project" ? "Active ✓" : "Activate Room Project"}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "vendors" && (
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5">
            {state.vendors.map((v) => (
              <div key={v.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 p-3.5 text-xs">
                <div>
                  <p className="font-bold">
                    {v.name} — {v.category}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Lead time: {v.leadTime} • Order Value: {formatInr(v.activeOrderInr)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      vendors: prev.vendors.map((item) =>
                        item.id === v.id
                          ? {
                              ...item,
                              status:
                                item.status === "In Fabrication"
                                  ? "Dispatched"
                                  : "Installed",
                            }
                          : item
                      ),
                    }))
                  }
                  className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase text-emerald-900"
                >
                  {v.status}
                </button>
              </div>
            ))}
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="interior-design"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}

// ======================== /interior-design/portal ========================
export function InteriorPortalClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("interior-design", lead?.slug);
  const { state, setState } = store;

  return (
    <InteriorPublicShell lead={lead} store={store}>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#251E19] p-6 text-[#FAF7F2]">
          <div>
            <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#D6B07A]">
              Interior Design Client Portal (Live Sync)
            </span>
            <h1 className="mt-1 font-sparo-serif text-3xl">Joshi Residence — Room Mood Boards</h1>
          </div>
          <Link
            href={withLeadQuery("/interior-design/dashboard", lead?.slug)}
            className="rounded-full bg-[#FAF7F2] px-5 py-2.5 text-xs font-bold text-[#251E19]"
          >
            Designer Dashboard →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {state.rooms.map((rm) => (
            <div key={rm.id} className="flex flex-col justify-between rounded-3xl border border-[#251E19]/12 bg-white p-6 text-xs">
              <div>
                <div className="flex justify-between font-bold">
                  <span className="font-sparo-serif text-xl">{rm.roomName}</span>
                  <span className="rounded-full bg-[#F0E9DD] px-2.5 py-0.5 text-[10px]">
                    {rm.progressPct}%
                  </span>
                </div>
                <p className="mt-1 font-semibold text-[#A97D42]">{rm.moodTitle}</p>
                <p className="mt-3 font-bold uppercase text-[#63564C]">Selected Finishes</p>
                <ul className="mt-1 space-y-1 text-[#63564C]">
                  {rm.materialFinishes.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <p className="mt-3 font-bold uppercase text-[#63564C]">Furniture Schedule</p>
                <ul className="mt-1 space-y-1 text-[#63564C]">
                  {rm.furnitureItems.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#251E19]/10 pt-4">
                {rm.approvalStatus === "Approved" ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> Moodboard Approved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        rooms: prev.rooms.map((item) =>
                          item.id === rm.id ? { ...item, approvalStatus: "Approved" } : item
                        ),
                        journeyFlags: { ...prev.journeyFlags, moodboardApproved: true },
                      }))
                    }
                    className="w-full rounded-full bg-[#251E19] py-2.5 font-bold text-white"
                  >
                    Approve Room Selection
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </InteriorPublicShell>
  );
}
