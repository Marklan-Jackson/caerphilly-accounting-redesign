import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "Services",
  robots: { index: false },
};

export default function ServicesPage() {
  return <PlaceholderPage title="Services" />;
}
