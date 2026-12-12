"use client";

import { services } from "@/data/services";
import Link from "next/link";
import { BOOKING_URL } from "@/data/site";
import { submitForm } from "@/lib/submit-form";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";

// useSearchParams needs a Suspense boundary for the static export to build.
export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactContent />
    </Suspense>
  );
}

function ContactContent() {
  const searchParams = useSearchParams();
  const isQuoteRequest = searchParams.get("quote") === "true";
  const businessType = searchParams.get("businessType");
  const monthlyTotal = searchParams.get("monthlyTotal");
  const isVatRegistered = searchParams.get("vat") === "true";

  const businessTypeLabel =
    businessType === "sole-trader"
      ? "Sole trader"
      : businessType === "partnership"
        ? "Partnership"
        : businessType === "limited-company"
          ? "Limited company"
          : null;

  const [formStatus, setFormStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setFormStatus("");
    const result = await submitForm(form);
    setSending(false);
    if (result.ok) {
      form.reset();
      setFormStatus(
        "Thank you. Your message has been sent and we will reply within one working day."
      );
    } else {
      setFormStatus(result.message);
    }
  }

  return (
    <main className="bg-[var(--paper)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <h1 className="text-4xl font-light leading-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
          {isQuoteRequest
            ? "Request your fixed quote"
            : "Let's talk about your accounts."}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-gray-600">
          {isQuoteRequest
            ? "Your estimate is attached automatically. We'll reply within one working day. Prefer to talk? Call +44 7494 336 569."
            : "Send a message or call. If you'd like a price first, use the fee estimator."}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
          <form
            aria-label="Contact form"
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-300 bg-white p-6 sm:p-8"
          >
            <input
              type="hidden"
              name="formType"
              value={isQuoteRequest ? "quote" : "contact"}
            />
            {isQuoteRequest && (
              <>
                <input type="hidden" name="businessType" value={businessTypeLabel ?? ""} />
                <input type="hidden" name="monthlyTotal" value={monthlyTotal ?? ""} />
                <input type="hidden" name="isVatRegistered" value={isVatRegistered ? "Yes" : "No"} />
              </>
            )}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {isQuoteRequest && businessTypeLabel && (
              <p className="mb-6 rounded-xl border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--ink)]">
                Business type: <strong>{businessTypeLabel}</strong>
                {monthlyTotal && (
                  <>
                    <br />
                    Estimated monthly fee: <strong>£{monthlyTotal} per month</strong>
                  </>
                )}
                <>
                  <br />
                  VAT registered: <strong>{isVatRegistered ? "Yes" : "No"}</strong>
                </>
              </p>
            )}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-semibold text-[var(--ink)]"
                >
                  Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                />
              </div>

              {isQuoteRequest ? (
                <div>
                  <label
                    htmlFor="contact-business-name"
                    className="block font-semibold text-[var(--ink)]"
                  >
                    Business name
                  </label>

                  <input
                    id="contact-business-name"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-semibold text-[var(--ink)]"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                  />
                </div>
              )}



            </div>

            {isQuoteRequest && (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block font-semibold text-[var(--ink)]"
                  >
                    Email
                  </label>

                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block font-semibold text-[var(--ink)]"
                  >
                    Phone
                  </label>

                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                  />
                </div>
              </div>
            )}

            {!isQuoteRequest && (
              <div className="mt-6">
                <label
                  htmlFor="contact-service"
                  className="block font-semibold text-[var(--ink)]"
                >
                  Service
                </label>

                <select
                  id="contact-service"
                  name="service"
                  defaultValue="general-enquiry"
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
                >
                  <option value="general-enquiry">General enquiry</option>

                  {services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="block font-semibold text-[var(--ink)]"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                className="mt-2 w-full resize-y rounded-xl border border-gray-300 bg-[var(--paper)] px-4 py-3 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
              />
            </div>
            <div className="mt-6 flex items-start gap-3">
              <input
                id="contact-consent"
                name="consent"
                type="checkbox"
                required
                className="mt-1 h-5 w-5 shrink-0 accent-[#188795] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
              />

              <div className="text-sm leading-relaxed text-gray-600">
                <label htmlFor="contact-consent">
                  I agree to Caerphilly Accounting using these details to respond to my
                  enquiry, as described in the{" "}
                </label>

                <Link
                  href="/privacy"
                  className="text-[#188795] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  privacy policy
                </Link>
                .
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-6 inline-block rounded bg-[var(--ink)] px-7 py-4 text-sm font-semibold uppercase tracking-widest text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529] disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send message"}
            </button>

            <p
              role="status"
              className="mt-4 text-sm leading-relaxed text-[var(--ink)]"
            >
              {formStatus}
            </p>

          </form>

          
<section aria-label="Other ways to reach us" className="space-y-4">
  {BOOKING_URL && (
    <div>
      <h2 className="text-lg font-semibold text-[var(--ink)]">
        Book a call
      </h2>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded border-2 border-[var(--ink)] px-7 py-4 text-sm font-semibold uppercase tracking-widest text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c79529]"
      >
        Choose a time
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )}
  <div>
    <h2 className="text-lg font-semibold text-[var(--ink)]">
      Prefer to call?
    </h2>
    <p className="mt-2 leading-relaxed text-gray-600">
      Phone{" "}
      <a href="tel:+447494336569" className="text-[#188795] underline underline-offset-4">
        +44 7494 336 569
      </a>
      . Opening hours are 9:00 to 17:00.
    </p>
  </div>
</section>

        </div>
      </div>
    </main>
  );
}