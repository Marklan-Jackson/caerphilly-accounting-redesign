import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const commitments = [
  "Registered agent with HMRC and Companies House (ACSP)",
  "Supervised by HMRC for anti-money laundering",
  "Annual agent training completed for Xero and FreeAgent",
];

export const metadata: Metadata = {
  title: "About us",
  description:
    "Caerphilly Accounting is the trading name of JJBS Bookkeeping Solutions Ltd. Accountants in Caerphilly providing bookkeeping, accounts, tax returns and payroll for small businesses, charities, landlords and sole traders.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      {/* Page introduction */}
      <section
        aria-labelledby="about-heading"
        className="bg-white px-4 py-12 text-[var(--ink)] sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-[var(--muted)]"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">About</li>
            </ol>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            About
          </p>

          <h1
            id="about-heading"
            className="mt-3 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
          >
            Accounting and bookkeeping for small businesses.
          </h1>

          <p className="mt-4 max-w-4xl text-lg leading-8 text-[var(--ink-2)]">
            Caerphilly Accounting is the trading name of JJBS Bookkeeping
            Solutions Ltd and is run by Marklan Jackson. We provide
            bookkeeping, accounts, tax returns and payroll for small limited
            companies, community interest companies, charities, sole traders,
            partnerships, landlords and subcontractors.
          </p>
        </div>
      </section>

      {/* Our approach */}
      <section
        aria-labelledby="approach-heading"
        className="bg-[var(--paper)] px-4 py-14 text-[var(--ink)] sm:px-6 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/about-team.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 544px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <h2
              id="approach-heading"
              className="text-2xl font-semibold leading-tight sm:text-3xl"
            >
              Prices you can check first
            </h2>

            <p className="mt-4 text-lg leading-8 text-[var(--ink-2)]">
              Our fee estimator shows a monthly price before you contact us.
              Once we have looked at your records, we confirm a fixed fee in a
              letter of engagement.
            </p>

            <p className="mt-4 text-base leading-7 text-[var(--ink-2)]">
              You can hand over your bookkeeping and tax on a monthly or
              quarterly basis, or ask us to deal with a single job such as a
              tax return.
            </p>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section
        aria-labelledby="services-heading"
        className="bg-white px-4 py-14 text-[var(--ink)] sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              What we offer
            </p>

            <h2
              id="services-heading"
              className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl"
            >
              Services for individuals and limited companies
            </h2>

            <p className="mt-4 text-lg leading-8 text-[var(--ink-2)]">
              We prepare bookkeeping, year-end accounts (including charity
              accounts under the Charities SORP), Self Assessment returns,
              corporation tax returns, VAT returns, payroll and Making Tax
              Digital submissions. We can also prepare a business plan if you
              ask for one. The services pages give the details on the main
              services.
            </p>
          </div>
        </div>
      </section>

      {/* Cloud accounting */}
      <section
        aria-labelledby="cloud-heading"
        className="bg-[var(--paper)] px-4 py-14 text-[var(--ink)] sm:px-6 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--line)] bg-white lg:order-2">
            <Image
              src="/about-changing-accountant.jpg"
              alt="Two folders of paperwork on a desk beside a laptop showing an accounting dashboard"
              fill
              sizes="(min-width: 1280px) 544px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 lg:order-1">
            <h2
              id="cloud-heading"
              className="text-2xl font-semibold leading-tight sm:text-3xl"
            >
              Changing accountant
            </h2>

            <p className="mt-4 text-lg leading-8 text-[var(--ink-2)]">
              If you already have an accountant, we can take over from them. We
              work in the accounting software you already use, including Xero,
              FreeAgent, QuickFile, KashFlow and Wave, or we can help you move
              to one. Cloud software also lets you see your own figures at any
              time.
            </p>

          </div>
        </div>
      </section>

      {/* Commitment and contact */}
      <section
        aria-labelledby="commitment-heading"
        className="bg-white px-4 py-14 text-[var(--ink)] sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Registrations
            </p>

            <h2
              id="commitment-heading"
              className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl"
            >
              Registered and supervised
            </h2>

            <p className="mt-4 text-lg leading-8 text-[var(--ink-2)]">
              Our registration numbers are shown at the bottom of every page.
            </p>
          </div>

          <ul className="mt-6 max-w-2xl space-y-4">
            {commitments.map((commitment) => (
              <li key={commitment} className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 size-5 shrink-0 text-[var(--accent)]"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>

                <span className="text-base leading-7 text-[var(--ink-2)]">
                  {commitment}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact"
              className="btn-primary inline-flex max-w-full items-center justify-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Contact us about your accounts
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}