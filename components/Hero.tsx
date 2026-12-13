import Image from "next/image";
import Link from "next/link";
import { headerCta } from "@/data/navigation";
import { fees, vatPerMonth } from "@/data/fees";

// Example for a sole trader with VAT, 4 staff, MTD and 4 bookkeeping hours.
const exampleStaff = 4;
const exampleHours = 4;
const exampleRows = [
    { label: "Base fee", amount: fees.baseFee["sole-trader"] },
    { label: "VAT returns", amount: vatPerMonth },
    { label: `Payroll · ${exampleStaff} staff`, amount: fees.payrollMonthlyBase + exampleStaff * fees.payrollPerEmployee },
    { label: "MTD Income Tax", amount: fees.mtdIncomeTax },
    {
        label: `Bookkeeping · ${exampleHours}hrs @ £${fees.bookkeepingPerHour}/hr`,
        amount: exampleHours * fees.bookkeepingPerHour,
    },
];
const gbp = (amount: number) => `£${Math.round(amount)}`;
const exampleTotal = exampleRows.reduce((sum, row) => sum + row.amount, 0);
const estimateRows = exampleRows.map((row) => ({
    label: row.label,
    price: gbp(row.amount),
}));
const exampleRange = `${gbp(exampleTotal * (1 - fees.rangeMargin))} – ${gbp(exampleTotal * (1 + fees.rangeMargin))}`;


export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-[var(--hero)] text-[var(--hero-ink)]">
            <Image
                src="/hero.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="-z-20 object-cover"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--hero)] via-[var(--hero)]/85 to-[var(--hero)]/60"
            />
            <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-16">
                <div>
                    <p className="text-sm font-semibold text-white sm:text-base">
                        Accountants in Caerphilly
                    </p>
                    <h1 className=" mt-4 max-w-3xl text-4xl font-light leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                        Your accounts sorted,{" "}
                        <span className="text-[var(--hero-accent)]">
                            and your fee known upfront.
                        </span>
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-8 text-[var(--hero-muted)] sm:text-lg">
                        Bookkeeping, VAT, payroll, corporation tax and Making Tax Digital for
                        small businesses, sole traders and landlords, with clear monthly pricing
                        you can check before we speak.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                        <Link
                            href="/pricing"
                            className="inline-flex items-center justify-center rounded-[6px] bg-white px-7 py-4 text-sm font-semibold uppercase tracking-widest text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            Estimate my monthly fee
                        </Link>

                        <a
                            href="tel:+447494336569"
                            className="inline-flex items-center justify-center rounded-[6px] border border-white/80 px-7 py-4 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            Call 07494 336 569
                        </a>
                    </div>
                    <ul className="mt-8 flex flex-wrap gap-3 text-sm text-[var(--hero-muted)]">
                        {["HMRC-registered agent", "Companies House ACSP", "AML supervised by HMRC"].map(
                            (badge) => (
                                <li
                                    key={badge}
                                    className="rounded-full border border-white/25 bg-white/5 px-4 py-1.5"
                                >
                                    {badge}
                                </li>
                            )
                        )}
                    </ul>
                </div>
                <div className="mx-auto w-full max-w-md rounded-[10px] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl sm:p-8 lg:rotate-[1.5deg]">
                    <p className="text-center text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                        Example estimate · Sole trader
                    </p>

                    <p className="mt-3 text-center text-4xl font-semibold text-[var(--accent)]">
                        {exampleRange}
                    </p>

                    <dl className="mt-6 text-sm">
                        {estimateRows.map((row) => (
                            <div
                                key={row.label}
                                className="flex items-center justify-between gap-4 border-t border-dashed border-[var(--line)] py-2.5"
                            >
                                <dt>{row.label}</dt>
                                <dd className="shrink-0">{row.price}</dd>
                            </div>
                        ))}
                    </dl>

                    <Link
                        href={headerCta.href}
                        className="mt-4 block text-center text-sm text-[var(--muted)] hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                        Build yours in under a minute →
                    </Link>
                </div>

            </div>
        </section>
    );
}