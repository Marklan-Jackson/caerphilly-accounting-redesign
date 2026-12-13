/**
 * Every figure the fee estimator uses. Change prices here only.
 * All amounts are in pounds and, unless stated, are per month.
 */
export const fees = {
  baseFee: {
    "sole-trader": 60,
    partnership: 90,
    "limited-company": 120,
  },
  /** VAT returns are charged per quarter and shown per month in the estimate. */
  vatPerQuarter: 75,
  /** Monthly payroll: a fixed RTI submission fee plus a charge per payslip. */
  payrollMonthlyBase: 20,
  payrollPerEmployee: 8,
  mtdIncomeTax: 40,
  /** Making Tax Digital option appears for sole traders above this turnover. */
  mtdTurnoverThreshold: 50_000,
  /** Bookkeeping hourly rate (from 1 January 2027). */
  bookkeepingPerHour: 30,
  /** Quarterly bookkeeping, charged per quarter. The estimate shows a third of it each month. */
  bookkeepingQuarterly: 75,
  /** The estimate is shown as a range of this much either side. */
  rangeMargin: 0.05,
} as const;

/** What each base fee covers, shown under the estimate for the chosen business type. */
export const baseFeeCovers: Record<keyof typeof fees.baseFee, string> = {
  "sole-trader":
    "The base fee covers preparing and submitting your Self Assessment tax return, three to four support calls a year, and discussions about your business priorities and tax efficiency. Bookkeeping is priced separately.",
  partnership:
    "The base fee covers preparing and submitting the partners' Self Assessment tax returns, three to four support calls a year, and discussions about your business priorities and tax efficiency. Bookkeeping is priced separately.",
  "limited-company":
    "The base fee covers completing your year-end bookkeeping, preparing and submitting your accounts and CT600, three to four support calls a year, and discussions about your business priorities and tax efficiency.",
};

export const vatPerMonth = fees.vatPerQuarter / 3;
