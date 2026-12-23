import type { Metadata } from "next";
import ResearchDashboard from "./research-dashboard";
export const metadata: Metadata = {
  title: "The Invisible Canon — Artist Research | Bård Ionson",
  description:
    "Explore documented artist careers, exhibition connections and institutional contexts. A provisional, source-linked research preview beyond trading volume.",
  alternates: { canonical: "/research" },
};
export default function ResearchPage() {
  return <ResearchDashboard />;
}
