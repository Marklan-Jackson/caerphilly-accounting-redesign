import type { Metadata } from "next";
import Link from "next/link";
import FeeEstimator from "./FeeEstimator";
import QuoteRequestForm from "./QuoteRequestForm";


const oneOffServices = [
  {
    title: "Accounts and CT600 only",
    description:
      "One set of company accounts and the corporation tax return, prepared and filed as a single piece of work. This includes an initial consultation to discuss your accounts, the fee and how we will approach the work. If there is a problem with the submission, contact us and we will deal with it.",
  },
  {
    title: "Self Assessment return only",
    description:
      "A single personal tax return, prepared and submitted. This includes an initial consultation to discuss your accounts, the fee and how we will approach the work. If there is a problem with the submission, contact us and we will deal with it.",
  },
  {
    title: "Capital Gains Tax",
    description: "Gains calculated and reported after a sale.",
  },
  {
    title: "Landlord Self-Assessment",
    description: "Rental income and expenses entered into your Self Assessment return.",
  },
  {
    title: "R&D tax reliefs",
    description: "Claims are prepared by a specialist adviser, and we add the figures to your CT600.",
  },
  {
    title: "Cloud accounting setup",
    description: "Setup of your accounting software, with ongoing support.",
  },
];

export const metadata: Metadata = {
  title: "Fees and fee estimator",
  description:
    "Our fees are set individually. Use the fee estimator for a guide to what you might pay, then contact us and we will agree a fee based on your business.",
  alternates: { canonical: "/pricing/" },
};

export default function PricingPage() {
  return (
    <div className="bg-[var(--paper)] text-[var(--ink)]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="text-[var(--accent)] hover:underline"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true" className="text-[var(--muted)]">
              /
            </li>

            <li aria-current="page" className="text-[var(--muted)]">
              Pricing
            </li>
          </ol>
        </nav>

        <header className="mt-8">
          <p className="text-lg font-semibold">Pricing</p>

          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.12] font-normal tracking-tight sm:text-6xl lg:text-7xl">
            Estimate your monthly fee before we talk.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            Answer a few questions to see an estimated monthly fee, line by
            line. Send it to us and we will reply with a quote. The fee is
            fixed once we agree a letter of engagement. No VAT is added to our
            fees. The estimator is for ongoing monthly support. If you only need
            one set of accounts and CT600, or a single Self Assessment return,
            please contact us and we will price the work separately.
          </p>
        </header>

        <FeeEstimator>
          <section
            aria-labelledby="why-differs-heading"
            className="mt-12 max-w-3xl"
          >
            <h2
              id="why-differs-heading"
              className="text-2xl font-normal sm:text-3xl"
            >
              Why your fee may differ from the estimate
            </h2>

            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Every fee is agreed individually. The estimator works only from
              the answers you give, so it shows a range, not a quote. Once we
              understand how your business runs, the figure can move up or down.
            </p>

            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              VAT is one reason. VAT returns are only needed if you are
              registered. Registration is compulsory only once your taxable
              turnover goes over the VAT threshold, or you expect it to within
              the next 30 days. If you are below it and do not choose to
              register voluntarily, you may not need that service at all.
            </p>

            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Bookkeeping time is another. With cloud accounting software, bank
              feeds and automatic matching mean a small business often needs as
              little as an hour a month, well under what many people expect.
            </p>

            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Contact us with a few details about your business and we will
              agree a fee with you.
            </p>
          </section>

          <section
            aria-labelledby="one-off-heading"
            className="mt-12 pb-12"
          >
            <h2
              id="one-off-heading"
              className="text-2xl font-normal sm:text-3xl"
            >
              One-off work, priced on request
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {oneOffServices.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <h3 className="text-lg font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-relaxed text-[var(--muted)]">
                    {service.description}
                  </p>

                  <p className="mt-3 text-sm text-[var(--accent)]">
                    Priced on request
                  </p>
                </article>
              ))}
            </div>
          </section>
        </FeeEstimator>


      </div>
    </div>
  );
}