import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Send us a message or request a quote for bookkeeping, accounts, tax and payroll. We reply within one working day.",
  alternates: { canonical: "/contact/" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
