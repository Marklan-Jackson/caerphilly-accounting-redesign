import type { Service } from "@/types";

// One entry per service. The slug becomes the URL: /services/<slug>.
export const services: Service[] = [
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    headline: "Bookkeeping kept up to date",
    description:
      "Bank reconciliations and records kept in your accounting software.",
    detail: {
      introduction:
        "We record your transactions and keep your books up to date, so your figures are ready when your VAT return or year-end accounts are due.",
      benefits: [
        "Transactions recorded in your accounting software",
        "Bank accounts reconciled",
        "Invoices and receipts matched to the entries",
        "Charged by the hour, based on the time your records need",
      ],
      longerDescription:
        "Our bookkeeping covers recording your transactions, reconciling your bank accounts and matching invoices and receipts to the entries. We work in the software you already use, or we can set one up for you. If you are not VAT registered, we also check whether your turnover is approaching the registration threshold and tell you when you should register.",
      cta: "Use the fee estimator, or contact us to talk about your bookkeeping.",
    },
  },
  {
    slug: "vat-returns",
    title: "VAT Returns",
    headline: "VAT returns prepared and submitted",
    description:
      "VAT registration, and quarterly returns prepared and filed with HMRC.",
    detail: {
      introduction:
        "We register businesses for VAT and then prepare and submit their VAT returns.",
      benefits: [
        "VAT registration",
        "VAT returns prepared and submitted to HMRC",
        "Bookkeeping checked before each return is submitted",
        "VAT reclaimed on larger one-off purchases for flat rate scheme clients",
      ],
      longerDescription:
        "We handle your VAT registration and then prepare and submit your returns each quarter. Before each submission we check your bookkeeping and ask about any figure that looks unusual. If you are on the flat rate scheme, we reclaim the VAT on a single capital purchase costing £2,000 or more including VAT, which the scheme allows as an exception.",
      cta: "Contact us about your VAT registration or returns.",
    },
  },
  {
    slug: "payroll",
    title: "Payroll",
    headline: "Monthly payroll for your staff",
    description:
      "PAYE setup, monthly pay runs, payslips and RTI reporting to HMRC.",
    detail: {
      introduction:
        "We set up your PAYE scheme and run your payroll each month, including the reports HMRC requires.",
      benefits: [
        "PAYE scheme set up",
        "Monthly pay runs",
        "Payslips emailed to employees when you give us their email addresses",
        "Real Time Information reports submitted to HMRC",
      ],
      longerDescription:
        "Each month we email you to ask for changes: new or leaving staff, pay changes, extra payments, deductions and any statutory pay. We then run the payroll, send payslips to the employees whose email addresses you have given us, and submit the Real Time Information report to HMRC.",
      cta: "Contact us to set up payroll for your business.",
    },
  },
  {
    slug: "corporation-tax",
    title: "Corporation Tax",
    headline: "Corporation tax returns",
    description:
      "CT600 returns with computations and capital allowances, filed alongside your accounts.",
    detail: {
      introduction:
        "We prepare your company's corporation tax computation and submit its CT600 return to HMRC.",
      benefits: [
        "CT600 return prepared and submitted",
        "Computations tagged in iXBRL, as HMRC requires",
        "Capital allowances calculated",
        "R&D figures from your adviser added to your return",
      ],
      longerDescription:
        "We calculate your capital allowances, prepare the computation and submit the CT600 with iXBRL-tagged accounts and computations. We send you the figures to review before we submit. If your company carries out research and development, we tell you what must be sent to HMRC before a claim. We do not prepare R&D claims ourselves. A specialist R&D adviser of your choice prepares the figures, and we add them to your CT600 before it is filed.",
      cta: "Contact us about your company's corporation tax return.",
    },
  },
  {
    slug: "digital-solutions",
    title: "Digital Solutions",
    headline: "Cloud accounting software, set up and supported",
    description:
      "Setup and support for Xero, FreeAgent and other cloud accounting software.",
    detail: {
      introduction:
        "Cloud accounting software shows your income, expenses and bank balance during the year, so you do not have to wait for year-end figures.",
      benefits: [
        "Setup of your accounting software",
        "Invoicing and expense tracking set up",
        "Ongoing support when you have questions",
        "Experience with Xero, FreeAgent, QuickFile, KashFlow and Wave",
      ],
      longerDescription:
        "We work with the software you already use, or help you move to a different one. We have completed the annual agent training for Xero and FreeAgent, and we also work with QuickFile, KashFlow and Wave.",
      cta: "Contact us about setting up your accounting software.",
    },
  },
  {
    slug: "making-tax-digital",
    title: "Making Tax Digital",
    headline: "Making Tax Digital for VAT and Income Tax",
    description:
      "Software setup and quarterly submissions for Making Tax Digital.",
    detail: {
      introduction:
        "Making Tax Digital requires digital records and regular submissions to HMRC. We prepare and submit them for VAT and for Income Tax.",
      benefits: [
        "Submissions for Making Tax Digital for VAT",
        "Submissions for Making Tax Digital for Income Tax",
        "Compatible software set up",
        "Records kept digitally throughout the year",
      ],
      longerDescription:
        "We set up software that works with Making Tax Digital, keep your records in it and submit your quarterly updates to HMRC. We also explain which requirements apply to you and when.",
      cta: "Contact us to find out whether Making Tax Digital applies to you.",
    },
  },
  {
    slug: "capital-gains-tax",
    title: "Capital Gains Tax",
    headline: "Capital Gains Tax calculations and returns",
    description: "Gains calculated and reported to HMRC after you sell.",
    detail: {
      introduction:
        "If you have sold an asset such as a property, we calculate the gain and report it to HMRC.",
      benefits: [
        "Gain calculated from your purchase and sale figures",
        "HMRC Capital Gains Tax registration if you are not yet registered",
        "Report submitted to HMRC",
        "The tax due explained",
      ],
      longerDescription:
        "Most clients come to us after the sale. We calculate the gain from your purchase and sale figures and report it to HMRC. If you are not already registered with HMRC for Capital Gains Tax, we register you first so the report can be submitted. We then explain the amount of tax due.",
      cta: "Contact us if you have sold an asset and need to report the gain.",
    },
  },
  {
    slug: "landlord-self-assessment",
    title: "Landlord Self-Assessment",
    headline: "Self Assessment for landlords",
    description:
      "Rental income and expenses entered from your figures, and your tax return submitted.",
    detail: {
      introduction:
        "Rental income is reported on a Self Assessment tax return. We prepare and submit it for you.",
      benefits: [
        "Rental income and expenses entered from the figures you give us",
        "Self Assessment return submitted to HMRC",
        "Tax due calculated",
      ],
      longerDescription:
        "You send us your rental income and expenses. We enter them in your Self Assessment return, calculate the tax due and submit the return. We work from the figures you give us.",
      cta: "Contact us about your landlord tax return.",
    },
  },
  {
    slug: "identity-verification",
    title: "Identity Verification",
    headline: "Companies House identity verification",
    description: "We carry out your identity check as an authorised Companies House agent and provide your Companies House personal code.",
    detail: {
      introduction:
        "Directors and people with significant control of UK companies have to verify their identity with Companies House. We are an Authorised Corporate Service Provider (ACSP number AP021767), so we can carry out the check, verify you and provide you with your personal verification code.",
      benefits: [
        "Your identity checked by us as an authorised Companies House agent",
        "Checks done remotely, from copies of your identity and address documents",
        "Confirmation sent to Companies House once we are satisfied",
        "Done at the same time as forming your company, if you are starting one",
      ],
      longerDescription:
        "You send us a form of photographic identity and proof of your address, usually a utility bill, or other documents from the list Companies House accepts. We check them against the standard Companies House sets and tell Companies House once we are satisfied. In most cases you only verify once. After that, your Companies House personal code links your verified identity to each role you hold, and we can help with that step. If you are an existing client, we verify you when we file your confirmation statement. We also file other changes to your company details with Companies House, such as name and address changes and share allocations.",
      cta: "Contact us to arrange your identity check.",
    },
  },
  {
    slug: "final-accounts",
    title: "Final Accounts",
    headline: "Year-end accounts for your company",
    description: "Year-end accounts prepared from your records and filed with Companies House.",
    detail: {
      introduction:
        "We prepare your company's year-end accounts from your bookkeeping records and file them with Companies House.",
      benefits: [
        "Accounts prepared from your year-end bookkeeping",
        "Accounts filed with Companies House",
        "Corporation tax return (CT600) prepared and submitted to HMRC",
        "Included in the base fee for limited companies",
      ],
      longerDescription:
        "We take your bookkeeping to the year end, prepare the statutory accounts and file them with Companies House. We also prepare and submit your CT600 corporation tax return. We prepare accounts for trading companies, dormant companies, community interest companies and charitable companies. Charity accounts follow the Charities SORP.",
      cta: "Use the fee estimator, or contact us about your year-end accounts.",
    },
  },
];
