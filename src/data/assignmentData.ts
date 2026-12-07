import {
  CatalogItem,
  CompetitiveComparisonRow,
  CustomerRecord,
  ExpenseRecord,
  InvoiceRecord,
  PersonaProfile,
  PrototypeLimitation,
  RequirementRow,
  ScreenSpecRow,
  WorkflowStep,
  ZohoParityFeature,
} from '../types/prototype';

export const VENTURE_PROFILE = {
  ventureName: 'LedgerPulse',
  courseTitle: 'Entrepreneurship and Innovation · MBA Semester III',
  assignmentTitle: 'Individual Assignment 1 — Prototype Design',
  stageLabel: 'Before Prototype Development · 7.5 Marks',
  referenceSoftware: 'Zoho Books (Cloud Accounting & GST Financial Suite)',
  targetAudience:
    'Indian SME retail & wholesale distributors, D2C founders, and part-time Chartered Accountants managing multi-entity GST billing and receivables.',
  description:
    'LedgerPulse is a B2B cloud accounting and GST cash-flow automation platform purpose-built for Indian Small and Medium Enterprises (SMEs). Benchmarked on Zoho Books, it unifies GST-compliant invoicing, automated bank-feed reconciliation, receivables aging reminders, and real-time GSTR-1/GSTR-3B tax analytics in a streamlined, zero-bloat workspace.',
  companyState: 'Maharashtra (27)',
  companyGstin: '27AAACL8941M1Z5',
  companyLegalName: 'LedgerPulse Demo Enterprises Pvt. Ltd.',
};

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cust-1',
    name: 'Kaveri Wholesale Distributors LLP',
    gstin: '27AABCK4421H1Z8',
    state: 'Maharashtra (27)',
    email: 'accounts@kaveridistributors.in',
    creditDays: 15,
  },
  {
    id: 'cust-2',
    name: 'Narmada Retail Mart Pvt. Ltd.',
    gstin: '29AAACN7810F1Z2',
    state: 'Karnataka (29)',
    email: 'payables@narmadamart.in',
    creditDays: 30,
  },
  {
    id: 'cust-3',
    name: 'Vindhya Hardware & Electricals',
    gstin: '24AADCV1932K1Z6',
    state: 'Gujarat (24)',
    email: 'billing@vindhyahardware.in',
    creditDays: 15,
  },
  {
    id: 'cust-4',
    name: 'Deccan Organic Foods Co.',
    gstin: '27AAECD5509R1Z1',
    state: 'Maharashtra (27)',
    email: 'finance@deccanorganics.in',
    creditDays: 7,
  },
  {
    id: 'cust-5',
    name: 'Satpura Packaging Solutions',
    gstin: '07AABCS3104N1Z9',
    state: 'Delhi (07)',
    email: 'ap@satpurapack.in',
    creditDays: 30,
  },
];

export const ITEM_CATALOG: CatalogItem[] = [
  {
    sku: 'LP-SKU-101',
    name: 'Corrugated Shipping Cartons (5-Ply, Pack of 100)',
    hsn: '481910',
    unit: 'Packs',
    defaultRate: 2450,
    gstRate: 18,
  },
  {
    sku: 'LP-SKU-102',
    name: 'Cold-Pressed Groundnut Oil (15L Commercial Tin)',
    hsn: '150890',
    unit: 'Tins',
    defaultRate: 2980,
    gstRate: 5,
  },
  {
    sku: 'LP-SKU-103',
    name: 'Industrial LED High-Bay Fixture (150W IP65)',
    hsn: '940540',
    unit: 'Units',
    defaultRate: 3600,
    gstRate: 18,
  },
  {
    sku: 'LP-SKU-104',
    name: 'Thermal Barcode Label Roll (1000 Labels)',
    hsn: '482110',
    unit: 'Rolls',
    defaultRate: 480,
    gstRate: 12,
  },
  {
    sku: 'LP-SKU-105',
    name: 'Annual Inventory Audit & GST Advisory Retainer',
    hsn: '998222',
    unit: 'Month',
    defaultRate: 14500,
    gstRate: 18,
  },
];

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-1001',
    invoiceNumber: 'INV-2026-041',
    customerId: 'cust-1',
    customerName: 'Kaveri Wholesale Distributors LLP',
    customerGstin: '27AABCK4421H1Z8',
    placeOfSupply: 'Maharashtra (27)',
    issueDate: '2026-10-12',
    dueDate: '2026-10-27',
    terms: 'Net 15',
    items: [
      {
        id: 'li-1',
        description: 'Corrugated Shipping Cartons (5-Ply, Pack of 100)',
        hsn: '481910',
        quantity: 40,
        rate: 2450,
        gstRate: 18,
        discountPercent: 5,
      },
      {
        id: 'li-2',
        description: 'Thermal Barcode Label Roll (1000 Labels)',
        hsn: '482110',
        quantity: 25,
        rate: 480,
        gstRate: 12,
        discountPercent: 0,
      },
    ],
    subtotal: 105100,
    discountTotal: 4900,
    cgst: 9108,
    sgst: 9108,
    igst: 0,
    totalAmount: 123316,
    amountPaid: 123316,
    status: 'Paid',
    reconciledBankRef: 'HDFC-NEFT-884120',
    notes: 'Reconciled via HDFC SME Current Account feed.',
  },
  {
    id: 'inv-1002',
    invoiceNumber: 'INV-2026-042',
    customerId: 'cust-2',
    customerName: 'Narmada Retail Mart Pvt. Ltd.',
    customerGstin: '29AAACN7810F1Z2',
    placeOfSupply: 'Karnataka (29)',
    issueDate: '2026-10-24',
    dueDate: '2026-11-23',
    terms: 'Net 30',
    items: [
      {
        id: 'li-3',
        description: 'Industrial LED High-Bay Fixture (150W IP65)',
        hsn: '940540',
        quantity: 35,
        rate: 3600,
        gstRate: 18,
        discountPercent: 0,
      },
    ],
    subtotal: 126000,
    discountTotal: 0,
    cgst: 0,
    sgst: 0,
    igst: 22680,
    totalAmount: 148680,
    amountPaid: 0,
    status: 'Overdue',
    notes: 'Automated 7-day overdue reminder scheduled via email & WhatsApp.',
  },
  {
    id: 'inv-1003',
    invoiceNumber: 'INV-2026-043',
    customerId: 'cust-4',
    customerName: 'Deccan Organic Foods Co.',
    customerGstin: '27AAECD5509R1Z1',
    placeOfSupply: 'Maharashtra (27)',
    issueDate: '2026-11-18',
    dueDate: '2026-11-25',
    terms: 'Net 7',
    items: [
      {
        id: 'li-4',
        description: 'Cold-Pressed Groundnut Oil (15L Commercial Tin)',
        hsn: '150890',
        quantity: 60,
        rate: 2980,
        gstRate: 5,
        discountPercent: 2,
      },
    ],
    subtotal: 175224,
    discountTotal: 3576,
    cgst: 4380.6,
    sgst: 4380.6,
    igst: 0,
    totalAmount: 183985.2,
    amountPaid: 183985.2,
    status: 'Paid',
    reconciledBankRef: 'ICICI-RTGS-509231',
    notes: 'Full payment matched automatically by invoice reference.',
  },
  {
    id: 'inv-1004',
    invoiceNumber: 'INV-2026-044',
    customerId: 'cust-3',
    customerName: 'Vindhya Hardware & Electricals',
    customerGstin: '24AADCV1932K1Z6',
    placeOfSupply: 'Gujarat (24)',
    issueDate: '2026-11-29',
    dueDate: '2026-12-14',
    terms: 'Net 15',
    items: [
      {
        id: 'li-5',
        description: 'Industrial LED High-Bay Fixture (150W IP65)',
        hsn: '940540',
        quantity: 20,
        rate: 3600,
        gstRate: 18,
        discountPercent: 0,
      },
      {
        id: 'li-6',
        description: 'Corrugated Shipping Cartons (5-Ply, Pack of 100)',
        hsn: '481910',
        quantity: 15,
        rate: 2450,
        gstRate: 18,
        discountPercent: 0,
      },
    ],
    subtotal: 108750,
    discountTotal: 0,
    cgst: 0,
    sgst: 0,
    igst: 19575,
    totalAmount: 128325,
    amountPaid: 0,
    status: 'Sent',
    notes: 'Inter-state supply taxed under IGST 18%.',
  },
  {
    id: 'inv-1005',
    invoiceNumber: 'INV-2026-045',
    customerId: 'cust-5',
    customerName: 'Satpura Packaging Solutions',
    customerGstin: '07AABCS3104N1Z9',
    placeOfSupply: 'Delhi (07)',
    issueDate: '2026-12-04',
    dueDate: '2027-01-03',
    terms: 'Net 30',
    items: [
      {
        id: 'li-7',
        description: 'Annual Inventory Audit & GST Advisory Retainer',
        hsn: '998222',
        quantity: 3,
        rate: 14500,
        gstRate: 18,
        discountPercent: 0,
      },
    ],
    subtotal: 43500,
    discountTotal: 0,
    cgst: 0,
    sgst: 0,
    igst: 7830,
    totalAmount: 51330,
    amountPaid: 0,
    status: 'Draft',
    notes: 'Pending final partner approval before dispatch.',
  },
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: 'exp-1',
    date: '2026-10-08',
    vendor: 'BlueDart Logistics Ltd.',
    category: 'Freight & Dispatch',
    amount: 34200,
    inputGstCredit: 6156,
    paymentMode: 'NEFT',
  },
  {
    id: 'exp-2',
    date: '2026-10-21',
    vendor: 'Shreeji Paper Mills',
    category: 'Raw Material Inventory',
    amount: 88500,
    inputGstCredit: 15930,
    paymentMode: 'RTGS',
  },
  {
    id: 'exp-3',
    date: '2026-11-05',
    vendor: 'Pune Industrial Warehousing',
    category: 'Warehouse Lease',
    amount: 62000,
    inputGstCredit: 11160,
    paymentMode: 'Auto-Debit',
  },
  {
    id: 'exp-4',
    date: '2026-11-26',
    vendor: 'CloudInfra India Pvt. Ltd.',
    category: 'Software & Cloud Hosting',
    amount: 18400,
    inputGstCredit: 3312,
    paymentMode: 'Corporate Card',
  },
];

export const USER_PERSONAS: PersonaProfile[] = [
  {
    id: 'p1',
    roleType: 'Primary Persona',
    name: 'Rohan Deshmukh',
    title: 'Founder & Managing Partner, Mid-Size Wholesale Distributor',
    ageAndLocation: 'Age 38 · Pune, Maharashtra · 22 Employees · ₹4.8 Cr Annual Turnover',
    businessContext:
      'Oversees 140+ B2B retail accounts, manages working capital across 2 bank accounts, and struggles with delayed receivables and month-end GST surprises.',
    avatarPath: '/src/assets/images/persona_sme_owner_1796625487613.jpg',
    initials: 'RD',
    goals: [
      'Track real-time cash flow and overdue B2B receivables without calling his accountant daily.',
      'Send GST-compliant invoices with embedded payment links in under 60 seconds.',
      'Forecast monthly net GST liability after Input Tax Credit (ITC) before the 20th deadline.',
    ],
    painPoints: [
      'Desktop-bound legacy accounting tools lock visibility to a single office PC.',
      'Manual follow-ups on Net-30 invoices cause average DSO (Days Sales Outstanding) to exceed 47 days.',
      'Bank statement reconciliation takes 10+ hours every month and misses partial NEFT payments.',
    ],
    keyRequirement:
      'Executive cash-flow dashboard with automated overdue alerts and instant GST liability visibility.',
  },
  {
    id: 'p2',
    roleType: 'Secondary Persona',
    name: 'CA Meera Nair',
    title: 'Practicing Chartered Accountant & Virtual CFO',
    ageAndLocation: 'Age 33 · Bengaluru, Karnataka · Manages 35 SME Clients',
    businessContext:
      'Handles monthly GSTR-1/GSTR-3B filings, ITC reconciliation, and quarterly P&L audits for scaling D2C and wholesale businesses.',
    avatarPath: '/src/assets/images/persona_chartered_accountant_1796625488324.jpg',
    initials: 'MN',
    goals: [
      'Audit multi-client tax ledgers remotely with zero spreadsheet version conflicts.',
      'Eliminate HSN/SAC and CGST/IGST classification errors before GST portal upload.',
      'Export clean, structured GSTR-1 and P&L schedules in one click.',
    ],
    painPoints: [
      'Clients send mismatched Excel invoices and WhatsApp photos of paper bills on the 19th of every month.',
      'Incorrect state-code tax splits (CGST/SGST vs. IGST) require time-consuming credit notes.',
      'High friction collaborating with non-accounting founders inside complex ERP suites.',
    ],
    keyRequirement:
      'Role-based CA audit access, automated Place-of-Supply GST rules, and structured GSTR-1/3B export.',
  },
  {
    id: 'p3',
    roleType: 'Operational Persona',
    name: 'Karthik Subramanian',
    title: 'Billing & Dispatch Operations Executive',
    ageAndLocation: 'Age 26 · Chennai, Tamil Nadu · High-Volume Order Desk',
    businessContext:
      'Generates 45–60 B2B invoices daily from warehouse dispatch slips and records incoming NEFT/UPI payment receipts.',
    avatarPath: '/src/assets/images/persona_billing_executive_1796625487861.jpg',
    initials: 'KS',
    goals: [
      'Create multi-line itemized invoices rapidly using keyboard-friendly SKU autocomplete.',
      'Verify customer credit limits and overdue status before approving new dispatches.',
      'Match incoming bank references to open invoices cleanly without double-entry.',
    ],
    painPoints: [
      'Re-typing customer GSTINs, HSN codes, and tax slabs causes frequent clerical errors.',
      'No immediate visual indicator when a repeat buyer has unpaid invoices over 60 days.',
      'Switching across disconnected billing, inventory, and bank spreadsheets slows order turnaround.',
    ],
    keyRequirement:
      'Fast itemized invoice entry with SKU/HSN autofill, inline GSTIN regex validation, and one-click payment logging.',
  },
];

export const BUSINESS_REQUIREMENTS: RequirementRow[] = [
  {
    id: 'FR-01',
    category: 'Functional',
    area: 'GST Invoicing Engine',
    requirement:
      'Generate sequential GST-compliant invoices with automatic intra-state (CGST + SGST) vs. inter-state (IGST) calculation derived from Place of Supply.',
    linkedPersona: 'Karthik (Billing) & Meera (CA)',
    acceptanceMetric: '100% tax-split accuracy across 5%, 12%, 18%, and 28% GST slabs with 15-char GSTIN validation.',
  },
  {
    id: 'FR-02',
    category: 'Functional',
    area: 'Receivables Ledger & Reconciliation',
    requirement:
      'Maintain a real-time searchable invoice ledger supporting partial/full payment recording, bank reference tagging, and automated status transitions (Draft -> Sent -> Paid / Overdue).',
    linkedPersona: 'Rohan (Owner) & Karthik (Billing)',
    acceptanceMetric: 'Invoice balance and aging bucket update within 200ms of recording a bank receipt.',
  },
  {
    id: 'FR-03',
    category: 'Functional',
    area: 'Expense & Input Tax Credit (ITC) Capture',
    requirement:
      'Log vendor expenses with GST paid so eligible Input Tax Credit automatically offsets gross Output GST in monthly liability reports.',
    linkedPersona: 'Meera (CA) & Rohan (Owner)',
    acceptanceMetric: 'Net GST Payable = Output GST - Eligible ITC dynamically recalculated on every transaction.',
  },
  {
    id: 'FR-04',
    category: 'Functional',
    area: 'Financial & GST Analytics Reporting',
    requirement:
      'Produce executive Profit & Loss summaries, Monthly Cash Flow charts, Accounts Receivable Aging schedules, and exportable CSV/JSON tax packs.',
    linkedPersona: 'Rohan (Owner) & Meera (CA)',
    acceptanceMetric: 'One-click CSV export reconciling 100% with line-level invoice and expense records.',
  },
  {
    id: 'NFR-01',
    category: 'Non-Functional',
    area: 'Performance & Calculation Latency',
    requirement:
      'Client-side tax recalculations, ledger filtering, and report aggregations must execute deterministically without perceptible UI lag.',
    linkedPersona: 'All Personas',
    acceptanceMetric: 'Sub-100ms recalculation latency for invoices up to 50 line items; <1.5s initial load.',
  },
  {
    id: 'NFR-02',
    category: 'Non-Functional',
    area: 'Data Integrity & Auditability',
    requirement:
      'Enforce immutable invoice numbering once finalized, tabular numeric precision (2 decimal rounding), and strict role-based access control (Owner vs. CA vs. Billing Clerk).',
    linkedPersona: 'Meera (CA) & Rohan (Owner)',
    acceptanceMetric: 'Zero duplicate invoice IDs; 100% audit trail on status changes and payment settlements.',
  },
  {
    id: 'NFR-03',
    category: 'Non-Functional',
    area: 'Security & Cloud Availability',
    requirement:
      'Protect financial ledgers via TLS 1.3 encryption in transit, AES-256 storage encryption, and responsive web accessibility across desktop and tablet.',
    linkedPersona: 'All Personas',
    acceptanceMetric: '99.9% monthly uptime target; WCAG AA text contrast (>= 4.5:1) across data grids.',
  },
];

export const ZOHO_PARITY_FEATURES: ZohoParityFeature[] = [
  {
    index: '01',
    title: 'GST-Compliant Itemized Invoicing & Tax Split Automation',
    zohoModule: 'Zoho Books -> Sales -> Invoices -> New Invoice',
    howZohoWorks:
      'Zoho Books provides a structured form where selecting a customer automatically populates GST treatment and Place of Supply, while line-item rows pull HSN/SAC codes and dynamically split taxes into CGST+SGST or IGST with live totals.',
    whyCritical:
      'Eliminates manual tax errors—the #1 cause of GST notice penalties for Indian SMEs—and compresses invoice creation time from 8 minutes in spreadsheets to under 45 seconds.',
    mechanismToOutcome: {
      userGoal: 'Issue error-free B2B tax invoices at high daily volume.',
      interfaceMechanism:
        'Dynamic multi-row item grid with SKU/HSN autofill, GSTIN format check, and live CGST/SGST vs. IGST recalculation.',
      measurableBenefit: 'Reduces billing cycle time by ~75% and cuts GST classification errors to near zero.',
    },
    screenshotPlaceholder:
      '[Insert Screenshot 1: Zoho Books "New Invoice" creation screen showing Customer Name dropdown, Place of Supply field, Item Table with HSN/Tax columns, and live CGST/SGST Grand Total box]',
  },
  {
    index: '02',
    title: 'Centralized Receivables Ledger & Payment Status Tracking',
    zohoModule: 'Zoho Books -> Sales -> Invoices List & Record Payment',
    howZohoWorks:
      'Displays a filterable tabular ledger of all invoices categorized by status (Draft, Sent, Partially Paid, Overdue, Paid) alongside inline actions to record bank receipts and view printable invoice previews.',
    whyCritical:
      'Gives founders and billing staff a single source of truth for working capital, replacing fragmented Excel sheets and preventing accidental dispatch to delinquent accounts.',
    mechanismToOutcome: {
      userGoal: 'Track open balances and match incoming NEFT/UPI payments rapidly.',
      interfaceMechanism:
        'Filterable high-density ledger grid with status tabs, live search, one-click "Record Payment" trigger, and slide-out GST invoice viewer.',
      measurableBenefit: 'Eliminates unallocated bank receipts and speeds daily reconciliation by 3x.',
    },
    screenshotPlaceholder:
      '[Insert Screenshot 2: Zoho Books "All Invoices" ledger view showing status filters (Paid, Overdue, Sent), Balance Due column, and the side-panel Invoice Preview with "Record Payment" button]',
  },
  {
    index: '03',
    title: 'Bank Feed Categorization & Expense / ITC Capture',
    zohoModule: 'Zoho Books -> Banking & Purchases -> Expenses',
    howZohoWorks:
      'Ingests corporate bank transactions or manual expense entries, maps vendor bills to Chart of Accounts categories, and tags GST paid as claimable Input Tax Credit (ITC) for bank reconciliation.',
    whyCritical:
      'Indian SMEs lose 8–14% of working capital annually when unrecorded vendor bills forfeit eligible Input Tax Credit during GSTR-3B filing.',
    mechanismToOutcome: {
      userGoal: 'Capture operating expenses and maximize monthly Input Tax Credit.',
      interfaceMechanism:
        'Streamlined Expense Log drawer tied directly to Output GST offset calculations and payment reference matching.',
      measurableBenefit: 'Prevents ITC leakage and cuts month-end bank reconciliation effort from 10 hours to <2 hours.',
    },
    screenshotPlaceholder:
      '[Insert Screenshot 3: Zoho Books "Banking / Uncategorized Transactions" and "Record Expense" screen showing Vendor, Expense Account, Paid Through bank, and GST ITC tax treatment]',
  },
  {
    index: '04',
    title: 'Accounts Receivable Aging & Automated Payment Reminders',
    zohoModule: 'Zoho Books -> Settings -> Reminders & AR Aging Summary',
    howZohoWorks:
      'Automatically buckets unpaid invoices by overdue duration (Current, 1–30, 31–60, 60+ days) and dispatches scheduled email/SMS reminders before and after the due date.',
    whyCritical:
      'Delayed B2B collections represent the primary liquidity bottleneck for SME distributors; structured nudges improve collection discipline without straining customer relationships.',
    mechanismToOutcome: {
      userGoal: 'Accelerate cash collection and shorten Days Sales Outstanding (DSO).',
      interfaceMechanism:
        'Automated aging bucket breakdown table paired with one-click "Send Reminder" workflow on Sent and Overdue ledger rows.',
      measurableBenefit: 'Targeted 18–25% reduction in average Days Sales Outstanding within 90 days of adoption.',
    },
    screenshotPlaceholder:
      '[Insert Screenshot 4: Zoho Books "AR Aging Summary" report and "Automated Payment Reminders" configuration screen showing overdue interval rules]',
  },
  {
    index: '05',
    title: 'Real-Time Financial Dashboard, P&L & GST Tax Summary',
    zohoModule: 'Zoho Books -> Home Dashboard & Reports -> GSTR-3B / Cash Flow',
    howZohoWorks:
      'Aggregates real-time receivables, payables, monthly cash inflow vs. outflow bar graphs, and statutory GST summary tables (GSTR-1 outward supplies and GSTR-3B net tax payable) with CSV/PDF export.',
    whyCritical:
      'Empowers both non-financial SME owners (visual cash-flow clarity) and Chartered Accountants (audit-ready tax computation) from the exact same live data model.',
    mechanismToOutcome: {
      userGoal: 'Monitor profitability and verify monthly GST payable before statutory deadlines.',
      interfaceMechanism:
        'Live analytics screen featuring KPI cards, monthly Cash Inflow vs. Outflow chart, GSTR-1/3B tax matrix, and CSV export.',
      measurableBenefit: 'Cuts quarterly close and GST preparation turnaround from 5 days to under 30 minutes.',
    },
    screenshotPlaceholder:
      '[Insert Screenshot 5: Zoho Books "Dashboard" showing Total Receivables/Payables and Cash Flow chart, plus "Reports -> Summary of Outward Supplies (GSTR-1)" export view]',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'wf-1',
    stepNumber: 1,
    stageLabel: 'Onboarding & Setup',
    actor: 'User Action',
    title: 'Entity Profile & Tax Configuration',
    description:
      'SME Owner configures legal entity name, Home State code (e.g., Maharashtra 27), 15-character GSTIN, invoice prefix sequence, and master SKU/HSN item catalog.',
    dataArtifact: 'Organization Tax Profile & Item Master',
  },
  {
    id: 'wf-2',
    stepNumber: 2,
    stageLabel: 'Transaction Input',
    actor: 'User Action',
    title: 'Create Itemized GST Invoice (Input Screen)',
    description:
      'Billing Executive selects B2B Customer (auto-loading GSTIN & Place of Supply), adds product/service line items, sets quantities/discounts, and submits.',
    dataArtifact: 'Draft Invoice Payload (JSON)',
  },
  {
    id: 'wf-3',
    stepNumber: 3,
    stageLabel: 'Validation Gate',
    actor: 'Decision Gate',
    title: 'GSTIN Format & Place-of-Supply Tax Split',
    description:
      'System validates mandatory fields and 15-digit GSTIN regex. If Customer State equals Company State, tax splits equally into CGST + SGST; otherwise, IGST is computed.',
    dataArtifact: 'Validated Tax-Computed Invoice Object',
  },
  {
    id: 'wf-4',
    stepNumber: 4,
    stageLabel: 'Ledger Posting',
    actor: 'System Engine',
    title: 'Post to Receivables Ledger & Dispatch',
    description:
      'Finalized invoice is posted to the Output/Processing Screen with status "Sent", updating Total Receivables and generating a printable GST Tax Invoice preview.',
    dataArtifact: 'Open Accounts Receivable Entry',
  },
  {
    id: 'wf-5',
    stepNumber: 5,
    stageLabel: 'Collection & Matching',
    actor: 'Decision Gate',
    title: 'Payment Settlement or Overdue Reminder Loop',
    description:
      'If payment arrives before due date, user records NEFT/UPI bank reference marking status "Paid". If unpaid past due date, system flags "Overdue" and triggers reminder dispatch.',
    dataArtifact: 'Reconciled Bank Receipt / Reminder Log',
  },
  {
    id: 'wf-6',
    stepNumber: 6,
    stageLabel: 'Expense & ITC Sync',
    actor: 'User Action',
    title: 'Log Vendor Expenses & Input Tax Credit',
    description:
      'Owner or CA logs vendor bills (freight, raw materials, rent) capturing eligible GST Input Tax Credit (ITC) alongside operating outflow.',
    dataArtifact: 'Expense Ledger & ITC Credit Pool',
  },
  {
    id: 'wf-7',
    stepNumber: 7,
    stageLabel: 'Analytics & Filing',
    actor: 'Report Output',
    title: 'Generate Live P&L, AR Aging & GST Summary',
    description:
      'Analytics Engine aggregates reconciled inflows, operating expenses, AR aging buckets, and Net GST Payable (Output GST minus ITC), exporting structured CSV packs for CA filing.',
    dataArtifact: 'Executive P&L + GSTR-1/3B CSV Pack',
  },
];

export const MERMAID_WORKFLOW_CODE = `flowchart TD
    A([Start: SME Entity Onboarding<br/>Configure GSTIN, Home State & SKU Catalog]) --> B[/Input Screen: Create GST Invoice<br/>Select Customer, Items, HSN, Qty & Discount/]
    B --> C{Validation Gate:<br/>Valid GSTIN & Line Items?}
    C -- No: Highlight Inline Errors --> B
    C -- Yes --> D{Place of Supply ==<br/>Company Home State?}
    D -- Intra-State --> E1[Compute CGST + SGST Split]
    D -- Inter-State --> E2[Compute IGST Full Slab]
    E1 --> F[Post to Output Ledger Screen<br/>Assign Sequential Invoice # & Status: Sent]
    E2 --> F
    F --> G{Payment Received<br/>Before Due Date?}
    G -- No: Past Due Date --> H[Flag Status: Overdue<br/>Trigger Automated Payment Reminder]
    H --> G
    G -- Yes: Record Payment --> I[Match NEFT/UPI Bank Ref<br/>Update Status to Paid & Balance to ₹0]
    J[/Log Vendor Expenses<br/>Capture Eligible GST Input Tax Credit/] --> K
    I --> K[Aggregation Engine:<br/>Reconcile Revenue, Expenses & Net GST]
    K --> L([Report Screen Output:<br/>Cash Flow Chart, AR Aging & GSTR-1/3B CSV Export])`;

export const UI_SPEC_TABLE: ScreenSpecRow[] = [
  {
    screen: 'Input Screen',
    elementName: 'Customer Selector & GSTIN Field',
    controlType: 'Dropdown + Auto-filled Text Input',
    validationOrRule: 'Required; validates 15-character alphanumeric Indian GSTIN pattern; triggers Intra/Inter-state tax mode.',
    dataDisplayedOrCaptured: 'Customer Legal Name, 15-digit GSTIN, Place of Supply state code, default Net payment terms.',
  },
  {
    screen: 'Input Screen',
    elementName: 'Dynamic Itemized Line Grid',
    controlType: 'Editable Table + Quick-Add SKU Picker + Add/Delete Row Buttons',
    validationOrRule: 'At least 1 line item required; Quantity > 0; Rate >= 0; Discount constrained 0%–50%; GST slab in {5, 12, 18, 28}%.',
    dataDisplayedOrCaptured: 'Item Description, HSN/SAC Code, Quantity, Unit Rate (₹), Discount %, GST %, Live Line Total.',
  },
  {
    screen: 'Input Screen',
    elementName: 'Tax Summary Panel & Submit Actions',
    controlType: 'Read-only Tabular Summary + Primary CTA ("Save & Issue Invoice") + Secondary ("Save Draft")',
    validationOrRule: 'Live reactive recalculation; blocks submission with inline field errors if validation fails.',
    dataDisplayedOrCaptured: 'Gross Subtotal, Discount Total, CGST/SGST (or IGST), Grand Payable Total (₹).',
  },
  {
    screen: 'Output / Processing Screen',
    elementName: 'Ledger Search & Segmented Status Filter',
    controlType: 'Text Search Input + 5-State Filter Bar (All, Paid, Sent, Overdue, Draft)',
    validationOrRule: 'Client-side instant filtering across Invoice #, Customer Name, and GSTIN; zero page reload.',
    dataDisplayedOrCaptured: 'Filtered count and real-time subset of Accounts Receivable ledger entries.',
  },
  {
    screen: 'Output / Processing Screen',
    elementName: 'Invoices Processing Table & Row Actions',
    controlType: 'High-Density Data Grid + Inline Buttons ("Record Payment", "Remind", "Inspect")',
    validationOrRule: '"Record Payment" only active on Sent/Overdue invoices; updates Balance Due to ₹0 and logs Bank Ref.',
    dataDisplayedOrCaptured: 'Invoice #, Customer & GSTIN, Issue/Due Dates, Tax Regime, Total (₹), Balance Due (₹), Status.',
  },
  {
    screen: 'Output / Processing Screen',
    elementName: 'Printable GST Invoice Preview Drawer',
    controlType: 'Contextual Side Inspection Panel with Close & Record Payment Controls',
    validationOrRule: 'Displays full statutory invoice header, itemized HSN breakdown, CGST/SGST/IGST totals, and Bank Ref.',
    dataDisplayedOrCaptured: 'Formatted B2B tax invoice document ready for customer dispatch or audit verification.',
  },
  {
    screen: 'Analytics / Report Screen',
    elementName: 'Executive Financial KPI Strip & Period Filter',
    controlType: 'Period Segmented Selector + 4-Column Tabular Metric Summary',
    validationOrRule: 'Dynamically recomputes whenever invoices are issued, paid, or expenses are logged in Tabs 1 & 2.',
    dataDisplayedOrCaptured: 'Total Invoiced Revenue, Collected Cash, Outstanding Receivables, Net GST Payable (Output - ITC).',
  },
  {
    screen: 'Analytics / Report Screen',
    elementName: 'Cash Inflow vs. Operating Expense Chart',
    controlType: 'Interactive SVG Grouped Column Chart with Hover Tooltips',
    validationOrRule: 'Scales axes dynamically to live ledger totals; displays exact ₹ values on hover.',
    dataDisplayedOrCaptured: 'Monthly Revenue Inflow vs. Operating Expenses across Q3/Q4 FY26.',
  },
  {
    screen: 'Analytics / Report Screen',
    elementName: 'AR Aging Schedule, GSTR-1/3B Matrix & CSV Export',
    controlType: 'Structured Summary Tables + Primary Action ("Export CSV Report")',
    validationOrRule: 'Buckets unpaid invoices by days past due; computes Net Payable = Output GST - Claimable ITC; exports RFC-4180 CSV.',
    dataDisplayedOrCaptured: 'Aging buckets (Current, 1–30, 31–60, 60+ Days), CGST/SGST/IGST liability split, downloadable report.',
  },
];

export const COMPETITIVE_MATRIX: CompetitiveComparisonRow[] = [
  {
    dimension: 'Onboarding & Learning Curve',
    ledgerPulse: 'Under 15 minutes; opinionated Indian GST defaults built for non-accountant founders.',
    zohoBooks: 'Moderate (1–3 days); extensive enterprise settings and multi-module menus.',
    tallyPrime: 'Steep; keyboard-shortcut legacy UX requiring trained accounting operators.',
    spreadsheets: 'Zero initial setup, but breaks down rapidly past 30 monthly invoices.',
  },
  {
    dimension: 'GST & ITC Visibility',
    ledgerPulse: 'Real-time Net GST Payable (Output GST minus ITC) visible on every screen.',
    zohoBooks: 'Comprehensive statutory GST filing & e-Invoicing, gated to higher paid tiers.',
    tallyPrime: 'Strong compliance, but desktop-centric with limited remote owner visibility.',
    spreadsheets: 'Manual formulas highly prone to CGST/IGST and HSN clerical errors.',
  },
  {
    dimension: 'Collaboration (Owner + CA)',
    ledgerPulse: 'Cloud-native single workspace with audit-ready CSV/GSTR summaries out of the box.',
    zohoBooks: 'Strong cloud collaboration, with per-user pricing scaling as teams grow.',
    tallyPrime: 'Requires Tally Virtual User / remote sync add-ons or manual backup file sharing.',
    spreadsheets: 'Fragmented email/WhatsApp file versions with zero audit trail.',
  },
  {
    dimension: 'Target Pricing & Value Fit',
    ledgerPulse: 'Lean SME tier (~₹499/mo target) focused strictly on 80/20 billing, cash flow & GST.',
    zohoBooks: '₹749–₹7,999/mo across Standard to Ultimate tiers; feature-heavy for micro-SMEs.',
    tallyPrime: 'Upfront license (~₹22,500+) plus annual TSS renewal fees.',
    spreadsheets: 'Free tool cost, high hidden labor cost (10+ hrs/mo manual reconciliation).',
  },
];

export const PROTOTYPE_LIMITATIONS: PrototypeLimitation[] = [
  {
    id: 'lim-1',
    dimension: 'Compliance',
    title: 'No Live GSTN / IRP e-Invoicing & GSTR-2B API Integration',
    criticalEvaluation:
      'In this initial before-development prototype, tax calculations and GSTR-1/3B summaries are computed deterministically inside the client state without live authenticated hooks into India’s Invoice Registration Portal (IRP) for IRN/QR generation or automated GSTR-2B vendor ITC matching.',
    v2Mitigation:
      'Integrate licensed GST Suvidha Provider (GSP) APIs (e.g., ClearTax/Masters India gateway) in MVP Phase 2 to enable one-click IRN generation and automated GSTR-2B reconciliation.',
  },
  {
    id: 'lim-2',
    dimension: 'Technical',
    title: 'Simulated Bank Feed Matching vs. Real-Time Account Aggregator',
    criticalEvaluation:
      'Payment reconciliation relies on manual bank reference entry (NEFT/RTGS/UPI IDs) rather than automated daily bank statement ingestion. Scaling SMEs with 200+ monthly receipts will still face manual data-entry friction until automated feeds are wired.',
    v2Mitigation:
      'Connect RBI-licensed Account Aggregator (AA) frameworks (e.g., Finvu/Setu) and Razorpay/Cashfree webhook listeners for zero-touch automated payment matching.',
  },
  {
    id: 'lim-3',
    dimension: 'Operational',
    title: 'Single-Currency & Single-Branch Inventory Scope',
    criticalEvaluation:
      'The prototype assumes single-entity INR billing from one home state without multi-warehouse stock transfers, batch/expiry tracking, or foreign-exchange gain/loss journals needed by export-oriented SMEs.',
    v2Mitigation:
      'Introduce multi-GSTIN branch scoping, real-time stock ledger deduction upon invoice issuance, and RBI daily FX rate lookup tables in Release 2.0.',
  },
  {
    id: 'lim-4',
    dimension: 'Scalability',
    title: 'Client-Side State Persistence & Multi-User Concurrency',
    criticalEvaluation:
      'Because this stage validates UI/UX workflow before backend engineering, records reside in browser memory without role-based access enforcement, concurrent edit locking, or immutable server-side audit logs required for statutory audits.',
    v2Mitigation:
      'Deploy a multi-tenant PostgreSQL double-entry ledger backend with optimistic row locking, RBAC policies (Owner / CA / Clerk), and append-only audit trails.',
  },
];
