import type { Metadata } from "next";
import { AnalyticsClientView } from "@/components/sparo/AnalyticsClientView";

export const metadata: Metadata = {
  title: "Demo Engagement Analytics",
  robots: { index: false, follow: false },
};

export default function AnalyticsPage() {
  return <AnalyticsClientView />;
}
