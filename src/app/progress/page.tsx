import type { Metadata } from "next";
import ProgressDashboard from "@/components/ProgressDashboard";

export const metadata: Metadata = { title: "Progress · Crab Pulsar Tutor" };

export default function ProgressPage() {
  return <ProgressDashboard />;
}
