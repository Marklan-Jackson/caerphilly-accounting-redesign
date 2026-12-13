import type { NavItem } from "@/types";
import { services } from "./services";
import { BOOKING_URL } from "./site";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = {
  label: "Estimate my fee",
  href: "/pricing",
};

export type HeaderAction = { label: string; href: string; external?: boolean };

/** The Meeting button only appears when BOOKING_URL is set in data/site.ts. */
export const headerActions: HeaderAction[] = [
  { label: "Quote", href: "/pricing" },
  ...(BOOKING_URL
    ? [{ label: "Meeting", href: BOOKING_URL, external: true }]
    : []),
];