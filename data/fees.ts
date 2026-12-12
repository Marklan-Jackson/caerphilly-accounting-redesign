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
  payrollPerEmployee: 8,
  mtdIncomeTax: 40,
  /** Making Tax Digital option appears for sole traders above this turnover. */
  mtdTurnoverThreshold: 50_000,
  /** Bookkeeping hourly rate (from 1 January 2027). */
  bookkeepingPerHour: 30,
  /** Quarterly bookkeeping, added to the monthly estimate as before this change. */
  bookkeepingQuarterly: 75,
  /** The estimate is shown as a range of this much either side. */
  rangeMargin: 0.05,
} as const;

export const vatPerMonth = fees.vatPerQuarter / 3;
