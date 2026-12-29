import type { Metadata } from "next";
import {
  getMonitorConfigStatus,
  isMonitorRequestAuthenticated,
} from "@/lib/monitor/auth";
import MonitorDashboard from "@/components/monitor/MonitorDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Art & Wallet Monitor | Bård Ionson",
  description: "Private studio dashboard for monitoring art listings, sales, offers, and bids.",
  robots: { index: false, follow: false },
};

export default function MonitorPage() {
  const authenticated = isMonitorRequestAuthenticated();
  const config = getMonitorConfigStatus();

  return (
    <MonitorDashboard
      initialAuthenticated={authenticated}
      initialConfig={config}
    />
  );
}
