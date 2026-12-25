import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy policy",
    alternates: { canonical: "/privacy/" },
    description: "How Caerphilly Accounting handles your personal data.",
};

const h2 = "mt-10 text-xl font-semibold text-[var(--ink)]";
const p = "mt-4";
const link = "text-[var(--accent)] underline hover:no-underline";

export default function PrivacyPage() {
    return (
        <div className="mx-auto max-w-3xl px-6 py-12 leading-7 text-[var(--ink-2)]">
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)]">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">Privacy policy</span>
            </nav>

            <h1 className="mt-6 text-4xl font-bold text-[var(--ink)]">
                Privacy policy
            </h1>
            <p className="mt-3 text-lg">How we handle your personal data.</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
                Last updated 12 December 2026
            </p>

            <p className="mt-8">
                Caerphilly Accounting is a trading name of JJBS Bookkeeping Solutions
                Ltd (&quot;we&quot;, &quot;us&quot;), an accounting and bookkeeping
                practice based in Caerphilly, South Wales. This policy explains what
                personal data we collect through this website, why we collect it, and
                what rights you have over it. It follows the UK GDPR and the Data
                Protection Act 2018.
            </p>

            <h2 className={h2}>Who we are</h2>
            <p className={p}>
                The data controller is JJBS Bookkeeping Solutions Ltd, company number
                09862331, registered office 32 Tridwr Road, Caerphilly, Gwent, CF83 4DN.
            </p>
            <p className={p}>
                We are registered with the Information Commissioner&apos;s Office
                (ICO), registration number ZA243622. The ICO regulates data protection
                in the UK.
            </p>

            <h2 className={h2}>What we collect, and why</h2>
            <p className={p}>
                Visiting this site does not tell us who you are. We collect personal
                data only when you send it to us through the contact form or the quote
                request form on the pricing page.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                    The contact form collects your name, email address, the service you
                    are asking about and your message.
                </li>
                <li>
                    The quote request form collects your name, business name, email
                    address, phone number and message, together with the answers you
                    gave in the fee estimator: business type, turnover, VAT
                    registration, number of employees, bookkeeping option and the
                    estimate itself.
                </li>
                <li>
                    We use these details to reply to you and to prepare a quote. This is
                    a step you have asked us to take before entering into a contract.
                </li>
                <li>
                    Once you become a client, we collect further personal and financial
                    information under a separate letter of engagement, not through this
                    website.
                </li>
                <li>
                    The law also requires us to carry out anti-money laundering checks.
                    We are supervised for this by HMRC.
                </li>
            </ul>
            <p className={p}>
                We do not ask for special category data, such as health, ethnicity or
                political opinions, through this site.
            </p>

            <h2 className={h2}>How your form details reach us</h2>
            <p className={p}>
                When you send a form, the website passes it to our email system, and
                it arrives in a mailbox that we read. The website does not keep a copy
                in a database. Our website hosting and email provider handles this data
                on our behalf, and may keep standard server logs, such as technical
                records of requests made to the site. To limit spam, the form script
                also keeps a scrambled (hashed) version of your IP address for up to
                an hour, and a count of how many messages were sent each day. It
                cannot be used to identify you.
            </p>

            <h2 className={h2}>Cookies and analytics</h2>
            <p className={p}>
                This site does not set cookies and does not use analytics such as
                Google Analytics.
            </p>

            <h2 className={h2}>Sharing your information</h2>
            <p className={p}>
                We do not sell your details or pass them to other organisations for
                marketing. We may share them with our professional advisers and with
                software providers who process data for us, such as our accounting and
                tax software. We also share them where the law or a regulator requires
                it.
            </p>

            <h2 className={h2}>How long we keep it</h2>
            <p className={p}>
                If you do not become a client, we keep your enquiry only for as long as
                we need to reply and deal with any follow-up. If you do become a
                client, we keep your records for the periods that tax and anti-money
                laundering law require. For example, anti-money laundering records must
                be kept for five years after our relationship with you ends.
            </p>

            <h2 className={h2}>Your rights</h2>
            <p className={p}>
                Under UK data protection law you have the right to ask us for a copy of
                the personal data we hold about you, to correct it if it&apos;s wrong,
                to ask us to delete it, to ask us to restrict how we use it, and to
                object to how we use it. To exercise any
                of these, email{" "}
                <a href="mailto:info@caerphillyaccounting.co.uk" className={link}>
                    info@caerphillyaccounting.co.uk
                </a>
                . If you&apos;re not satisfied with our response, you can complain to
                the ICO at{" "}
                <a href="https://ico.org.uk" className={link}>ico.org.uk</a>.
            </p>

            <h2 className={h2}>Children</h2>
            <p className={p}>
                This site is not directed at children, and we don&apos;t knowingly
                collect personal data from anyone under 13.
            </p>

            <h2 className={h2}>Changes to this policy</h2>
            <p className={p}>
                We may update this policy from time to time; the current version always
                applies. Please check back periodically.
            </p>

            <h2 className={h2}>Contact us</h2>
            <p className={p}>
                Questions about this policy:{" "}
                <a href="mailto:info@caerphillyaccounting.co.uk" className={link}>
                    info@caerphillyaccounting.co.uk
                </a>{" "}
                or call{" "}
                <a href="tel:+447494336569" className={link}>07494 336 569</a>.
            </p>
        </div>
    );
}