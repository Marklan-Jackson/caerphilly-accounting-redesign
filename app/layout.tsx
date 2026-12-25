import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import Header from "@/components/layout/Header";
import CtaBand from "@/components/CtaBand";
import { SITE_URL } from "@/data/site";
import "./globals.css";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Accountants in Caerphilly | Caerphilly Accounting",
    template: "%s | Caerphilly Accounting",
  },
  description:
    "Accountants in Caerphilly for small businesses, landlords and individuals. Bookkeeping, VAT, payroll, company accounts, tax returns and Self Assessment.",
  openGraph: {
    siteName: "Caerphilly Accounting",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={geistSans.variable}>
      <body>
        <Link
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-black focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to main content
        </Link>
        <Header />
        <main id="main">{children}</main>
        <CtaBand />
        <Footer />

      </body>
    </html>
  );
}
