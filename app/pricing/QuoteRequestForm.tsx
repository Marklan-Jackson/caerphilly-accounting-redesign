"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { submitForm } from "@/lib/submit-form";

type QuoteRequestFormProps = {
    children?: ReactNode;
};

export default function QuoteRequestForm({
    children,
}: QuoteRequestFormProps) {
    const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
    const [sending, setSending] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        setSending(true);
        setStatus(null);
        const result = await submitForm(form);
        setSending(false);
        if (result.ok) {
            form.reset();
            setStatus({
                ok: true,
                text: "Thank you. Your quote request has been sent and we will reply within one working day.",
            });
        } else {
            setStatus({ ok: false, text: result.message });
        }
    }

    return (
        <section
            id="quote-form"
            aria-labelledby="quote-form-heading"
            className="pb-12"
        >
            <h2
                id="quote-form-heading"
                className="text-2xl font-normal sm:text-3xl"
            >
                Request your fixed quote
            </h2>

            <form
                onSubmit={handleSubmit}
                className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"
            >
                <input type="hidden" name="formType" value="quote" />
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="quote-website">Leave this field empty</label>
                    <input id="quote-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                {children}

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-semibold"
                        >
                            Name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="business-name"
                            className="block text-sm font-semibold"
                        >
                            Business name
                        </label>

                        <input
                            id="business-name"
                            name="businessName"
                            type="text"
                            autoComplete="organization"
                            required
                            className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                        />
                    </div>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="phone"
                            className="block text-sm font-semibold"
                        >
                            Phone
                        </label>

                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                        />
                    </div>
                </div>
                <div className="mt-5">
                    <label
                        htmlFor="message"
                        className="block text-sm font-semibold"
                    >
                        Anything else we should know?
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="e.g. current software, year end, property income, one-off work"
                        className="mt-2 w-full resize-y rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                    />
                </div>
                <label className="mt-5 flex items-start gap-3 text-sm text-[var(--muted)]">
                    <input
                        type="checkbox"
                        name="consent"
                        required
                        className="mt-1 h-4 w-4 accent-[var(--accent)]"
                    />

                    <span>
                        I agree to Caerphilly Accounting using these details to respond to my
                        enquiry, as described in the privacy policy.
                    </span>
                </label>
                <button
                    type="submit"
                    disabled={sending}
                    className="mt-6 rounded-sm disabled:opacity-60 bg-[var(--ink)] px-5 py-3 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                    {sending ? "Sending..." : "Send my estimate"}
                </button>

                {status && (
                    <p
                        role="status"
                        className={`mt-4 text-sm leading-relaxed ${status.ok ? "text-[var(--ink)]" : "text-red-700"}`}
                    >
                        {status.text}
                    </p>
                )}
            </form>
        </section>

    );
}