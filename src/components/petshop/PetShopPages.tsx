"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BellRing,
  Check,
  Heart,
  Package,
  PawPrint,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
} from "lucide-react";
import type { LeadCustomization } from "@/lib/lead-types";
import {
  formatInr,
  nextDemoId,
  nowTimeLabel,
  todayIso,
  useIndustryDemoStore,
  useWhatsAppPreview,
} from "@/lib/demo-store";
import { withLeadQuery } from "@/lib/metadata-helpers";
import { LeadBanner } from "@/components/shared/LeadBanner";
import { DemoNavigationBar } from "@/components/shared/DemoNavigationBar";
import { SparoStudioFooterStrip } from "@/components/shared/SparoContactElements";
import { DashboardShell, type DashboardTab } from "@/components/shared/DashboardShell";
import { BarTrendChart } from "@/components/shared/SimpleCharts";
import { trackDemoEvent } from "@/lib/analytics";
import type { PetCategory } from "@/lib/phase2-seed-data";

// ======================== /pet-shop STOREFRONT ========================
export function PetShopHomeClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("pet-shop", lead?.slug);
  const [category, setCategory] = useState<"All" | PetCategory>("All");
  const [petFilter, setPetFilter] = useState<"All" | "Dog" | "Cat">("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [checkout, setCheckout] = useState({ name: "", phone: "", petName: "" });
  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);

  const brandName = lead?.businessName || "Paws & Pantry Co.";
  const completedSteps: string[] = [];
  if (store.state.journeyFlags.orderPlaced) completedSteps.push("shop");
  if (store.state.journeyFlags.orderFulfilled) completedSteps.push("fulfill");
  if (store.state.journeyFlags.refillReminded) completedSteps.push("repeat");

  const visibleProducts = store.state.products.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchPet = petFilter === "All" || p.petType === petFilter || p.petType === "All Pets";
    return matchCat && matchPet;
  });

  const cartItems = store.state.products
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({ product: p, qty: cart[p.id] }));
  const subtotal = cartItems.reduce((s, i) => s + i.product.priceInr * i.qty, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || !checkout.name.trim() || !checkout.phone.trim()) return;
    const ordId = nextDemoId("PS-ORD");
    const petLabel = checkout.petName.trim() || "Family Pet";

    store.setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        const qty = cart[p.id] || 0;
        return qty > 0 ? { ...p, stock: Math.max(0, p.stock - qty), soldCount: p.soldCount + qty } : p;
      }),
      orders: [
        {
          id: ordId,
          customerName: checkout.name.trim(),
          phone: checkout.phone.trim(),
          petName: petLabel,
          items: cartItems.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            qty: i.qty,
            priceInr: i.product.priceInr,
          })),
          totalInr: subtotal,
          status: "Placed",
          date: todayIso(),
        },
        ...prev.orders,
      ],
      profiles: [
        {
          id: nextDemoId("prof"),
          ownerName: checkout.name.trim(),
          phone: checkout.phone.trim(),
          petName: petLabel,
          breed: "Customer Account (Demo)",
          ageYears: 2,
          favoriteCategory: cartItems[0].product.category,
          lastOrderDate: todayIso(),
          nextRefillDue: "In 21 days",
        },
        ...prev.profiles,
      ],
      journeyFlags: { ...prev.journeyFlags, orderPlaced: true },
    }));

    trackDemoEvent({
      event: "feature_interacted",
      industry: "pet-shop",
      leadSlug: lead?.slug,
      feature: "pet_shop_checkout",
    });

    setCart({});
    setCheckout({ name: "", phone: "", petName: "" });
    setOrderPlaced(ordId);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-24 font-yoga-sans text-[#1B3B2B]">
      <LeadBanner lead={lead} dashboardPath="/pet-shop/dashboard" variant="warm" />

      <header className="sticky top-0 z-30 border-b border-[#1B3B2B]/10 bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link href={withLeadQuery("/pet-shop", lead?.slug)} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4653B] text-white">
              <PawPrint className="h-4 w-4" />
            </span>
            <div>
              <span className="block font-yoga-serif text-xl font-semibold leading-none">{brandName}</span>
              <span className="text-[10px] font-medium text-[#5A6E58]">Clean Pet Nutrition & Boutique Care</span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href={withLeadQuery("/pet-grooming", lead?.slug)}
              className="hidden rounded-full border border-[#1B3B2B]/20 px-3.5 py-2 text-xs font-semibold sm:inline-block"
            >
              Need Pet Grooming?
            </Link>
            <Link
              href={withLeadQuery("/pet-shop/dashboard", lead?.slug)}
              className="rounded-full bg-[#1B3B2B] px-4 py-2 text-xs font-bold text-white"
            >
              Retail Store SaaS →
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-12 px-4 pt-8 sm:px-6">
        {/* Boutique Hero */}
        <section className="grid items-center gap-8 rounded-[32px] bg-[#F4EFE6] p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#D4653B]">
              <Sparkles className="h-3.5 w-3.5" />
              Sample Pet E-Commerce • Simulated Checkout
            </span>
            <h1 className="mt-4 font-yoga-serif text-4xl font-medium leading-[1.06] sm:text-5xl">
              Thoughtful nutrition, botanical washes & honest pet goods.
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4C5F4B]">
              {lead?.welcomeMessage ||
                "Filter by Dog or Cat, add natural pet food, toys, or grooming products to your cart, and place a simulated order to test live inventory deduction & pet refill reminders."}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white px-3 py-1.5">Code PAWS10: 10% Off First Bag (Sample)</span>
              <span className="rounded-full bg-white px-3 py-1.5">Same-Day Bhopal Dispatch (Demo)</span>
            </div>
          </div>

          <div className="relative aspect-[1.35] overflow-hidden rounded-3xl">
            <Image src="/images/pets/shop-hero.jpg" alt="Boutique pet shop goods" fill priority className="object-cover" />
          </div>
        </section>

        {/* Catalog + Live Cart & Order Tracker */}
        <section className="grid gap-8 lg:grid-cols-[1.45fr_0.55fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(["All", "Pet Food", "Accessories", "Toys", "Grooming Products"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      category === c ? "bg-[#1B3B2B] text-white" : "bg-white text-[#5A6E58] ring-1 ring-[#1B3B2B]/15"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                {(["All", "Dog", "Cat"] as const).map((pt) => (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => setPetFilter(pt)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      petFilter === pt ? "bg-[#D4653B] text-white" : "bg-[#F4EFE6] text-[#1B3B2B]"
                    }`}
                  >
                    {pt}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((prod) => (
                <div key={prod.id} className="flex flex-col justify-between rounded-3xl border border-[#1B3B2B]/10 bg-white p-4">
                  <div>
                    <div className="relative h-40 w-full overflow-hidden rounded-2xl">
                      <Image src={prod.image} alt={prod.name} fill className="object-cover" />
                      {prod.badge && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#D4653B]">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[10px] font-bold uppercase text-[#5A6E58]">
                      {prod.category} • {prod.petType}
                    </p>
                    <h2 className="mt-1 font-yoga-serif text-lg leading-snug">{prod.name}</h2>
                    <p className="mt-1 text-xs text-[#5A6E58]">{prod.description}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#1B3B2B]/10 pt-3">
                    <div>
                      <span className="text-sm font-extrabold">{formatInr(prod.priceInr)}</span>
                      <span className="block text-[10px] text-[#5A6E58]">{prod.stock} left in stock</span>
                    </div>
                    <button
                      type="button"
                      disabled={prod.stock <= 0}
                      onClick={() => setCart((p) => ({ ...p, [prod.id]: (p[prod.id] || 0) + 1 }))}
                      className="rounded-full bg-[#1B3B2B] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-40"
                    >
                      + Add ({cart[prod.id] || 0})
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart + Order Tracking Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-3xl border border-[#1B3B2B]/15 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-yoga-serif text-xl">
                  <ShoppingBag className="h-4 w-4 text-[#D4653B]" />
                  Boutique Bag
                </h2>
                <span className="text-xs font-bold">{cartItems.reduce((s, i) => s + i.qty, 0)} items</span>
              </div>

              {orderPlaced && (
                <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-xs text-emerald-950">
                  <p className="font-bold">Simulated Order {orderPlaced} Placed!</p>
                  <p className="mt-1">No real payment processed. Stock & pet profile synced to Retail SaaS.</p>
                  <Link href={withLeadQuery("/pet-shop/dashboard", lead?.slug)} className="mt-2 inline-block font-bold underline">
                    Fulfill in Pet Shop Dashboard →
                  </Link>
                </div>
              )}

              {cartItems.length === 0 ? (
                <p className="mt-4 text-xs text-[#5A6E58]">
                  Add kibble, bowls, or toys to test simulated checkout and inventory updates.
                </p>
              ) : (
                <form onSubmit={handleCheckout} className="mt-4 space-y-2.5 text-xs">
                  {cartItems.map((i) => (
                    <div key={i.product.id} className="flex justify-between">
                      <span>
                        {i.product.name} ×{i.qty}
                      </span>
                      <span className="font-bold">{formatInr(i.product.priceInr * i.qty)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-[#1B3B2B]/10 pt-2.5 text-sm font-extrabold">
                    <span>Simulated Total</span>
                    <span>{formatInr(subtotal)}</span>
                  </div>
                  <input
                    required
                    value={checkout.name}
                    onChange={(e) => setCheckout((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Pet parent name"
                    className="w-full rounded-xl border border-zinc-200 bg-[#FDFBF7] px-3 py-2"
                  />
                  <input
                    required
                    type="tel"
                    value={checkout.phone}
                    onChange={(e) => setCheckout((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="WhatsApp phone"
                    className="w-full rounded-xl border border-zinc-200 bg-[#FDFBF7] px-3 py-2"
                  />
                  <input
                    value={checkout.petName}
                    onChange={(e) => setCheckout((p) => ({ ...p, petName: e.target.value }))}
                    placeholder="Pet's name & breed (optional)"
                    className="w-full rounded-xl border border-zinc-200 bg-[#FDFBF7] px-3 py-2"
                  />
                  <button type="submit" className="w-full rounded-full bg-[#D4653B] py-3 font-bold text-white">
                    Complete Simulated Order
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-3xl border border-[#1B3B2B]/15 bg-[#F4EFE6] p-5 text-xs">
              <h3 className="font-bold">Live Order Tracker (Demo)</h3>
              <div className="mt-3 space-y-2">
                {store.state.orders.slice(0, 3).map((o) => (
                  <div key={o.id} className="rounded-xl bg-white p-3">
                    <div className="flex justify-between font-bold">
                      <span>{o.id} ({o.petName})</span>
                      <span className="text-[#D4653B]">{o.status}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#5A6E58]">{formatInr(o.totalInr)} • {o.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <footer className="border-t border-[#1B3B2B]/12 pt-6 text-xs text-[#5A6E58]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>
              <strong className="text-[#1B3B2B]">{brandName}</strong> • Retail e-commerce & inventory simulation demo.
            </p>
            <Link href={withLeadQuery("/pet-shop/dashboard", lead?.slug)} className="font-bold text-[#1B3B2B] underline">
              Store Inventory OS →
            </Link>
          </div>
          <SparoStudioFooterStrip industryId="pet-shop" leadSlug={lead?.slug} tone="warm" />
        </footer>
      </main>

      <DemoNavigationBar
        industry="pet-shop"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </div>
  );
}

// ======================== /pet-shop/dashboard ========================
export function PetShopDashboardClient({ lead }: { lead: LeadCustomization | null }) {
  const store = useIndustryDemoStore("pet-shop", lead?.slug);
  const { openWhatsAppPreview } = useWhatsAppPreview();
  const [activeTab, setActiveTab] = useState("orders");
  const [search, setSearch] = useState("");
  const [newProd, setNewProd] = useState({ name: "", price: "790", stock: "20" });

  const { state, setState } = store;
  const totalSales = state.orders.reduce((s, o) => s + o.totalInr, 0);

  const tabs: DashboardTab[] = [
    { id: "orders", label: "Orders & Fulfillment", badge: state.orders.length, icon: <Truck className="h-4 w-4" /> },
    { id: "inventory", label: "Products & Suppliers", badge: state.products.length, icon: <Package className="h-4 w-4" /> },
    { id: "pets", label: "Pet Profiles & Refills", badge: state.profiles.length, icon: <Heart className="h-4 w-4" /> },
    { id: "analytics", label: "Revenue Analytics", icon: <TrendingUp className="h-4 w-4" /> },
  ];

  const completedSteps: string[] = [];
  if (state.journeyFlags.orderPlaced) completedSteps.push("shop");
  if (state.journeyFlags.orderFulfilled) completedSteps.push("fulfill");
  if (state.journeyFlags.refillReminded) completedSteps.push("repeat");

  return (
    <>
      <DashboardShell
        industry="pet-shop"
        brandName={lead?.businessName || "Paws & Pantry Co."}
        subtitle="Pet Retail Inventory, Suppliers, Pet Profiles & Refill Automation OS"
        lead={lead}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={search}
        onSearchChange={setSearch}
        accentColor="#1B3B2B"
        onResetDemo={store.resetDemo}
      >
        <div className="grid gap-3 sm:grid-cols-4">
          {[
            { label: "Retail Orders", value: state.orders.length, sub: "Synced from storefront" },
            { label: "Gross Demo Sales", value: formatInr(totalSales), sub: "Simulated checkout" },
            { label: "Catalog SKUs", value: state.products.length, sub: `${state.purchaseOrders.length} active POs` },
            { label: "Registered Pets", value: state.profiles.length, sub: "Auto refill tracking" },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase text-zinc-500">{k.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold">{k.value}</p>
              <p className="text-xs text-zinc-500">{k.sub}</p>
            </div>
          ))}
        </div>

        {activeTab === "orders" && (
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Order Fulfillment Pipeline</h2>
            {state.orders
              .filter((o) => o.customerName.toLowerCase().includes(search.toLowerCase()) || o.petName.toLowerCase().includes(search.toLowerCase()))
              .map((ord) => (
                <div key={ord.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs">
                  <div>
                    <p className="font-bold">
                      {ord.id} — {ord.customerName} (Pet: {ord.petName})
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {ord.items.map((i) => `${i.name} ×${i.qty}`).join(", ")} • {formatInr(ord.totalInr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        orders: prev.orders.map((o) =>
                          o.id === ord.id
                            ? {
                                ...o,
                                status:
                                  o.status === "Placed"
                                    ? "Packed"
                                    : o.status === "Packed"
                                    ? "Shipped"
                                    : "Delivered",
                              }
                            : o
                        ),
                        journeyFlags: { ...prev.journeyFlags, orderFulfilled: true },
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1B3B2B] px-3 py-1.5 font-bold text-white"
                  >
                    <Check className="h-3 w-3" /> {ord.status} → Advance
                  </button>
                </div>
              ))}
          </div>
        )}

        {activeTab === "inventory" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Product Catalog & Stock</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newProd.name.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    products: [
                      {
                        id: nextDemoId("pet-sku"),
                        name: newProd.name.trim(),
                        category: "Accessories",
                        petType: "All Pets",
                        priceInr: Number(newProd.price) || 790,
                        stock: Number(newProd.stock) || 20,
                        soldCount: 0,
                        supplier: "Crafted Tails India",
                        description: "Added from Pet Shop Inventory SaaS.",
                        image: "/images/pets/shop-hero.jpg",
                      },
                      ...prev.products,
                    ],
                  }));
                  setNewProd({ name: "", price: "790", stock: "20" });
                }}
                className="grid gap-2 sm:grid-cols-4"
              >
                <input
                  required
                  value={newProd.name}
                  onChange={(e) => setNewProd((p) => ({ ...p, name: e.target.value }))}
                  placeholder="New SKU name"
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs sm:col-span-2"
                />
                <input
                  type="number"
                  value={newProd.price}
                  onChange={(e) => setNewProd((p) => ({ ...p, price: e.target.value }))}
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs"
                />
                <button type="submit" className="rounded-lg bg-[#1B3B2B] px-3 py-1.5 text-xs font-bold text-white">
                  + Add SKU
                </button>
              </form>

              <div className="space-y-2">
                {state.products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">{p.name}</p>
                      <p className="text-[11px] text-zinc-500">
                        {formatInr(p.priceInr)} • Supplier: {p.supplier}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 font-bold ring-1 ring-zinc-200">
                      {p.stock} units
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-sm font-bold">Supplier Purchase Orders</h2>
              <div className="mt-3 space-y-2">
                {state.purchaseOrders.map((po) => (
                  <div key={po.id} className="flex justify-between rounded-xl bg-zinc-50 p-3 text-xs">
                    <div>
                      <p className="font-bold">
                        {po.id} — {po.supplier}
                      </p>
                      <p className="text-[11px] text-zinc-500">{po.itemSummary}</p>
                    </div>
                    <span className="font-bold">{formatInr(po.amountInr)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pets" && (
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Customer Pet Profiles & Repeat Purchase Nudges</h2>
            {state.profiles.map((prof) => (
              <div key={prof.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 p-3.5 text-xs">
                <div>
                  <p className="font-bold">
                    {prof.petName} — Owner: {prof.ownerName} ({prof.phone})
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Favorite: {prof.favoriteCategory} • Next Refill Due: {prof.nextRefillDue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const msg = `Hi ${prof.ownerName}! ${prof.petName}'s favorite ${prof.favoriteCategory} is due for refill. Reply REORDER for quick home delivery!`;
                    setState((prev) => ({
                      ...prev,
                      whatsappLog: [
                        {
                          id: nextDemoId("wa-pet"),
                          recipient: `${prof.ownerName} (${prof.phone})`,
                          templateName: "Pet Refill Reminder",
                          message: msg,
                          timestamp: nowTimeLabel(),
                          status: "simulated",
                        },
                        ...prev.whatsappLog,
                      ],
                      journeyFlags: { ...prev.journeyFlags, refillReminded: true },
                    }));
                    openWhatsAppPreview({
                      recipient: `${prof.ownerName} (${prof.phone})`,
                      templateName: "Repeat Purchase Reminder",
                      message: msg,
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#075E54] px-3 py-1.5 font-bold text-white"
                >
                  <BellRing className="h-3 w-3" /> Send Refill WhatsApp
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-bold">Units Sold by SKU</h2>
            <BarTrendChart
              accentColor="#D4653B"
              data={state.products.map((p) => ({
                label: p.name.split(" ")[0],
                value: p.soldCount,
              }))}
            />
          </div>
        )}
      </DashboardShell>

      <DemoNavigationBar
        industry="pet-shop"
        leadSlug={lead?.slug}
        onResetDemo={store.resetDemo}
        completedStepIds={completedSteps}
      />
    </>
  );
}
