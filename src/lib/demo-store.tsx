"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { IndustryId } from "@/config/industries";
import {
  createClinicSeed,
  createCoachingSeed,
  createGymSeed,
  createYogaSeed,
  type ClinicAppointment,
  type ClinicPrescription,
  type ClinicState,
  type CoachingLead,
  type CoachingState,
  type GymState,
  type YogaState,
} from "@/lib/seed-data";
import {
  createArchitectureSeed,
  createInteriorSeed,
  createPetShopSeed,
  type ArchitectureState,
  type InteriorState,
  type PetShopState,
} from "@/lib/phase2-seed-data";

export type StoreIndustryId =
  | "gym"
  | "clinic"
  | "yoga"
  | "coaching"
  | "architecture"
  | "interior-design"
  | "pet-shop";

export interface AllDemoState {
  gym: GymState;
  clinic: ClinicState;
  yoga: YogaState;
  coaching: CoachingState;
  architecture: ArchitectureState;
  "interior-design": InteriorState;
  "pet-shop": PetShopState;
}

const STORAGE_PREFIX = "sparo_demo_v2";

function buildStorageKey(industry: IndustryId | StoreIndustryId, leadSlug?: string | null): string {
  const safeLead = (leadSlug || "default").toLowerCase().replace(/[^a-z0-9-_]/g, "");
  return `${STORAGE_PREFIX}:${industry}:${safeLead}`;
}

function seedByIndustry(industry: StoreIndustryId) {
  switch (industry) {
    case "gym":
      return createGymSeed();
    case "clinic":
      return createClinicSeed();
    case "yoga":
      return createYogaSeed();
    case "coaching":
      return createCoachingSeed();
    case "architecture":
      return createArchitectureSeed();
    case "interior-design":
      return createInteriorSeed();
    case "pet-shop":
      return createPetShopSeed();
  }
}

function reconcileWithSeed<K extends StoreIndustryId>(
  industry: K,
  candidate: unknown
): AllDemoState[K] {
  const fresh = seedByIndustry(industry) as AllDemoState[K];
  if (!candidate || typeof candidate !== "object") {
    return fresh;
  }
  const record = candidate as Record<string, unknown>;
  const freshRecord = fresh as unknown as Record<string, unknown>;

  for (const [key, seedVal] of Object.entries(freshRecord)) {
    const val = record[key];
    if (Array.isArray(seedVal) && !Array.isArray(val)) {
      return fresh;
    }
    if (seedVal && typeof seedVal === "object" && !Array.isArray(seedVal)) {
      if (!val || typeof val !== "object" || Array.isArray(val)) {
        return fresh;
      }
    }
  }

  if (industry === "yoga") {
    const yoga = record as unknown as Partial<YogaState>;
    if (
      !Array.isArray(yoga.styles) ||
      yoga.styles.length === 0 ||
      (Array.isArray(yoga.batches) && yoga.batches.length > 0 && !yoga.batches[0]?.style) ||
      (Array.isArray(yoga.students) && yoga.students.length > 0 && !yoga.students[0]?.preferredStyle)
    ) {
      return fresh;
    }
  }

  return candidate as AllDemoState[K];
}

export function useIndustryDemoStore<K extends StoreIndustryId>(
  industry: K,
  leadSlug?: string | null
): {
  state: AllDemoState[K];
  setState: React.Dispatch<React.SetStateAction<AllDemoState[K]>>;
  resetDemo: () => void;
  hydrated: boolean;
} {
  const storageKey = useMemo(() => buildStorageKey(industry, leadSlug), [industry, leadSlug]);
  const [state, setState] = useState<AllDemoState[K]>(() => seedByIndustry(industry) as AllDemoState[K]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from isolated browser storage once mounted without synchronous effect setState
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) {
          setState(reconcileWithSeed(industry, JSON.parse(saved)));
        } else {
          setState(seedByIndustry(industry) as AllDemoState[K]);
        }
      } catch {
        setState(seedByIndustry(industry) as AllDemoState[K]);
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [industry, storageKey]);

  // Persist updates to localStorage and sync across browser tabs
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, state, storageKey]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey && event.newValue) {
        try {
          setState(reconcileWithSeed(industry, JSON.parse(event.newValue)));
        } catch {
          // Ignore malformed JSON
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [industry, storageKey]);

  const resetDemo = useCallback(() => {
    const fresh = seedByIndustry(industry) as AllDemoState[K];
    setState(fresh);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, [industry, storageKey]);

  return { state, setState, resetDemo, hydrated };
}

// ======================= CONVENIENCE MUTATION HELPERS =======================
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function futureIsoDays(days: number): string {
  return new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
}

let demoSeq = 500;
export function nextDemoId(prefix: string): string {
  demoSeq += 1;
  return `${prefix}-${demoSeq}`;
}

export function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

interface WhatsAppPreviewContextValue {
  openWhatsAppPreview: (entry: { recipient: string; templateName: string; message: string }) => void;
}

const WhatsAppPreviewContext = createContext<WhatsAppPreviewContextValue>({
  openWhatsAppPreview: () => {},
});

export function WhatsAppPreviewProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preview, setPreview] = useState<{
    recipient: string;
    templateName: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const openWhatsAppPreview = useCallback(
    (entry: { recipient: string; templateName: string; message: string }) => {
      setCopied(false);
      setPreview(entry);
    },
    []
  );

  return (
    <WhatsAppPreviewContext.Provider value={{ openWhatsAppPreview }}>
      {children}
      {preview && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Automation Preview"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
            <div className="flex items-center justify-between bg-[#075E54] px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-widest text-emerald-200">
                  Simulated WhatsApp Automation
                </p>
                <h3 className="text-base font-semibold">{preview.templateName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-lg px-2.5 py-1 text-sm text-emerald-100 hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="bg-[#ECE5DD] p-5">
              <p className="mb-2 text-xs font-medium text-zinc-600">To: {preview.recipient}</p>
              <div className="rounded-xl rounded-tl-none bg-[#DCF8C6] p-4 text-sm leading-relaxed text-zinc-900 shadow-sm">
                {preview.message}
                <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-emerald-800">
                  <span>{nowTimeLabel()}</span>
                  <span>✓✓ Simulated</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50 px-5 py-3.5">
              <span className="text-xs text-zinc-500">
                Demo mode: logged in dashboard without external dispatch.
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(preview.message);
                    setCopied(true);
                  }}
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                >
                  {copied ? "Copied!" : "Copy Text"}
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="rounded-lg bg-[#075E54] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#064e46]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </WhatsAppPreviewContext.Provider>
  );
}

export function useWhatsAppPreview() {
  return useContext(WhatsAppPreviewContext);
}

export type { ClinicAppointment, ClinicPrescription, CoachingLead };
