import React, { useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Maximize2,
  Minimize2,
  Plus,
  Receipt,
  Search,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  INITIAL_CUSTOMERS,
  ITEM_CATALOG,
  UI_SPEC_TABLE,
  VENTURE_PROFILE,
} from '../data/assignmentData';
import {
  ExpenseRecord,
  InvoiceLineItem,
  InvoiceRecord,
  InvoiceStatus,
  PrototypeTab,
} from '../types/prototype';
import {
  calculateInvoiceTotals,
  exportInvoicesCsv,
  formatINR,
  isValidGSTIN,
} from '../utils/formatters';

interface ZohoPrototypeWorkspaceProps {
  invoices: InvoiceRecord[];
  expenses: ExpenseRecord[];
  onCreateInvoice: (invoice: InvoiceRecord) => void;
  onRecordPayment: (invoiceId: string, bankRef: string) => void;
  onAddExpense: (expense: ExpenseRecord) => void;
  onNotify: (message: string) => void;
  showSpecTable?: boolean;
}

const INDIAN_STATES = [
  'Maharashtra (27)',
  'Karnataka (29)',
  'Gujarat (24)',
  'Delhi (07)',
  'Tamil Nadu (33)',
  'Telangana (36)',
];

export const ZohoPrototypeWorkspace: React.FC<ZohoPrototypeWorkspaceProps> = ({
  invoices,
  expenses,
  onCreateInvoice,
  onRecordPayment,
  onAddExpense,
  onNotify,
  showSpecTable = true,
}) => {
  const [activeTab, setActiveTab] = useState<PrototypeTab>('input');
  const [focusMode, setFocusMode] = useState(false);

  // Input Screen state
  const [selectedCustomerId, setSelectedCustomerId] = useState(INITIAL_CUSTOMERS[0].id);
  const [customerName, setCustomerName] = useState(INITIAL_CUSTOMERS[0].name);
  const [customerGstin, setCustomerGstin] = useState(INITIAL_CUSTOMERS[0].gstin);
  const [placeOfSupply, setPlaceOfSupply] = useState(INITIAL_CUSTOMERS[0].state);
  const [issueDate, setIssueDate] = useState('2026-12-06');
  const [dueDate, setDueDate] = useState('2026-12-21');
  const [terms, setTerms] = useState('Net 15');
  const [notes, setNotes] = useState('Thank you for your business. Please reference Invoice # on NEFT/RTGS transfer.');
  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([
    {
      id: 'row-1',
      description: ITEM_CATALOG[0].name,
      hsn: ITEM_CATALOG[0].hsn,
      quantity: 20,
      rate: ITEM_CATALOG[0].defaultRate,
      gstRate: ITEM_CATALOG[0].gstRate,
      discountPercent: 5,
    },
    {
      id: 'row-2',
      description: ITEM_CATALOG[3].name,
      hsn: ITEM_CATALOG[3].hsn,
      quantity: 15,
      rate: ITEM_CATALOG[3].defaultRate,
      gstRate: ITEM_CATALOG[3].gstRate,
      discountPercent: 0,
    },
  ]);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expVendor, setExpVendor] = useState('');
  const [expCategory, setExpCategory] = useState('Freight & Dispatch');
  const [expAmount, setExpAmount] = useState('18500');
  const [expGstPct, setExpGstPct] = useState('18');

  // Output / Ledger Screen state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | InvoiceStatus>('All');
  const [inspectedInvoiceId, setInspectedInvoiceId] = useState<string | null>(null);
  const [paymentModalInvoiceId, setPaymentModalInvoiceId] = useState<string | null>(null);
  const [bankRefInput, setBankRefInput] = useState('HDFC-NEFT-902418');

  // Report Screen state
  const [reportPeriod, setReportPeriod] = useState<'Q3 FY26' | 'Q4 FY26' | 'FY 2025-26'>('Q4 FY26');
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const nextInvoiceNumber = useMemo(() => {
    const seq = 41 + invoices.length;
    return `INV-2026-0${seq}`;
  }, [invoices.length]);

  const computedTotals = useMemo(
    () => calculateInvoiceTotals(lineItems, placeOfSupply, VENTURE_PROFILE.companyState),
    [lineItems, placeOfSupply]
  );

  const handleCustomerSelect = (custId: string) => {
    setSelectedCustomerId(custId);
    const match = INITIAL_CUSTOMERS.find((c) => c.id === custId);
    if (match) {
      setCustomerName(match.name);
      setCustomerGstin(match.gstin);
      setPlaceOfSupply(match.state);
      setTerms(`Net ${match.creditDays}`);
      const base = new Date(issueDate);
      if (!Number.isNaN(base.getTime())) {
        base.setDate(base.getDate() + match.creditDays);
        setDueDate(base.toISOString().slice(0, 10));
      }
    }
  };

  const handleUpdateLineItem = (
    id: string,
    field: keyof InvoiceLineItem,
    value: string | number
  ) => {
    setLineItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return { ...item, [field]: value };
      })
    );
  };

  const handleApplyCatalogItem = (rowId: string, sku: string) => {
    const catalog = ITEM_CATALOG.find((c) => c.sku === sku);
    if (!catalog) return;
    setLineItems((prev) =>
      prev.map((item) =>
        item.id === rowId
          ? {
              ...item,
              description: catalog.name,
              hsn: catalog.hsn,
              rate: catalog.defaultRate,
              gstRate: catalog.gstRate,
            }
          : item
      )
    );
  };

  const handleAddLineRow = () => {
    const defaultItem = ITEM_CATALOG[lineItems.length % ITEM_CATALOG.length];
    setLineItems((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        description: defaultItem.name,
        hsn: defaultItem.hsn,
        quantity: 1,
        rate: defaultItem.defaultRate,
        gstRate: defaultItem.gstRate,
        discountPercent: 0,
      },
    ]);
  };

  const handleRemoveLineRow = (id: string) => {
    if (lineItems.length <= 1) return;
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmitInvoice = (targetStatus: 'Sent' | 'Draft') => {
    const errors: string[] = [];
    if (!customerName.trim()) errors.push('Customer legal name is required.');
    if (!isValidGSTIN(customerGstin)) {
      errors.push('GSTIN must follow the valid 15-character Indian format (e.g., 27AABCK4421H1Z8).');
    }
    if (lineItems.length === 0) errors.push('At least one itemized row is required.');
    const invalidItem = lineItems.find(
      (item) => !item.description.trim() || Number(item.quantity) <= 0 || Number(item.rate) < 0
    );
    if (invalidItem) {
      errors.push('Every line item requires a description, quantity > 0, and non-negative unit rate.');
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    const newInvoice: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber: nextInvoiceNumber,
      customerId: selectedCustomerId,
      customerName: customerName.trim(),
      customerGstin: customerGstin.trim().toUpperCase(),
      placeOfSupply,
      issueDate,
      dueDate,
      terms,
      items: lineItems.map((i) => ({ ...i })),
      subtotal: computedTotals.subtotal,
      discountTotal: computedTotals.discountTotal,
      cgst: computedTotals.cgst,
      sgst: computedTotals.sgst,
      igst: computedTotals.igst,
      totalAmount: computedTotals.totalAmount,
      amountPaid: 0,
      status: targetStatus,
      notes: notes.trim(),
    };

    onCreateInvoice(newInvoice);
    setActiveTab('output');
    setInspectedInvoiceId(newInvoice.id);
    onNotify(
      targetStatus === 'Sent'
        ? `Issued ${newInvoice.invoiceNumber} for ${formatINR(newInvoice.totalAmount)} and posted to ledger.`
        : `Saved ${newInvoice.invoiceNumber} as Draft.`
    );
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountVal = Math.max(0, Number(expAmount) || 0);
    const gstPctVal = Math.max(0, Number(expGstPct) || 0);
    if (!expVendor.trim() || amountVal <= 0) return;

    const inputGst = Number(((amountVal * gstPctVal) / 100).toFixed(2));
    onAddExpense({
      id: `exp-${Date.now()}`,
      date: '2026-12-06',
      vendor: expVendor.trim(),
      category: expCategory,
      amount: amountVal,
      inputGstCredit: inputGst,
      paymentMode: 'NEFT',
    });
    setExpVendor('');
    setShowExpenseForm(false);
    onNotify(`Logged expense with ${formatINR(inputGst)} eligible Input Tax Credit.`);
  };

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return invoices.filter((inv) => {
      const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
      const matchesQuery =
        !q ||
        inv.invoiceNumber.toLowerCase().includes(q) ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.customerGstin.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [invoices, searchQuery, statusFilter]);

  const inspectedInvoice = useMemo(
    () => invoices.find((i) => i.id === inspectedInvoiceId) ?? null,
    [invoices, inspectedInvoiceId]
  );

  // Analytics calculations
  const analytics = useMemo(() => {
    const periodMultiplier =
      reportPeriod === 'Q3 FY26' ? 0.86 : reportPeriod === 'FY 2025-26' ? 3.15 : 1;

    const totalInvoiced = invoices.reduce((s, i) => s + i.totalAmount, 0) * periodMultiplier;
    const totalCollected = invoices.reduce((s, i) => s + i.amountPaid, 0) * periodMultiplier;
    const totalReceivables = Math.max(0, totalInvoiced - totalCollected);

    const totalCgst = invoices.reduce((s, i) => s + i.cgst, 0) * periodMultiplier;
    const totalSgst = invoices.reduce((s, i) => s + i.sgst, 0) * periodMultiplier;
    const totalIgst = invoices.reduce((s, i) => s + i.igst, 0) * periodMultiplier;
    const grossOutputGst = totalCgst + totalSgst + totalIgst;

    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0) * periodMultiplier;
    const eligibleItc = expenses.reduce((s, e) => s + e.inputGstCredit, 0) * periodMultiplier;
    const netGstPayable = Math.max(0, grossOutputGst - eligibleItc);

    // Aging breakdown from actual unpaid invoices
    const today = new Date('2026-12-06').getTime();
    let currentBucket = 0;
    let bucket1to30 = 0;
    let bucket31to60 = 0;
    let bucket60Plus = 0;

    invoices.forEach((inv) => {
      const balance = Math.max(0, inv.totalAmount - inv.amountPaid);
      if (balance <= 0) return;
      const due = new Date(inv.dueDate).getTime();
      const daysOverdue = Math.floor((today - due) / (1000 * 60 * 60 * 24));
      if (daysOverdue <= 0) currentBucket += balance;
      else if (daysOverdue <= 30) bucket1to30 += balance;
      else if (daysOverdue <= 60) bucket31to60 += balance;
      else bucket60Plus += balance;
    });

    const monthlySeries = [
      {
        month: 'Sep',
        inflow: Math.round(142000 * periodMultiplier),
        expense: Math.round(78000 * periodMultiplier),
      },
      {
        month: 'Oct',
        inflow: Math.round(218500 * periodMultiplier),
        expense: Math.round(122700 * periodMultiplier),
      },
      {
        month: 'Nov',
        inflow: Math.round(274000 * periodMultiplier),
        expense: Math.round(80400 * periodMultiplier),
      },
      {
        month: 'Dec',
        inflow: Math.round(Math.max(165000, totalCollected)),
        expense: Math.round(Math.max(64000, totalExpenses * 0.42)),
      },
    ];

    const maxSeriesValue = Math.max(
      ...monthlySeries.flatMap((m) => [m.inflow, m.expense]),
      100000
    );

    return {
      totalInvoiced,
      totalCollected,
      totalReceivables,
      totalCgst,
      totalSgst,
      totalIgst,
      grossOutputGst,
      totalExpenses,
      eligibleItc,
      netGstPayable,
      aging: [
        { label: 'Current (Not Due)', amount: currentBucket * periodMultiplier },
        { label: '1 – 30 Days Overdue', amount: bucket1to30 * periodMultiplier },
        { label: '31 – 60 Days Overdue', amount: bucket31to60 * periodMultiplier },
        { label: '60+ Days Critical', amount: bucket60Plus * periodMultiplier },
      ],
      monthlySeries,
      maxSeriesValue,
    };
  }, [invoices, expenses, reportPeriod]);

  const statusTextClass = (status: InvoiceStatus) => {
    switch (status) {
      case 'Paid':
        return 'text-emerald-700 font-semibold';
      case 'Overdue':
        return 'text-red-700 font-semibold';
      case 'Sent':
        return 'text-blue-700 font-semibold';
      default:
        return 'text-slate-600 font-medium';
    }
  };

  return (
    <div className="space-y-8">
      {/* Section Header & Prototype Mode Controls */}
      {!focusMode && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500">
              Section 3(d) · 2 Marks · Bloom&apos;s L6 — Create · Benchmarked on Zoho Books
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance">
              Proposed Input, Output, and Report Screens
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Interactive three-screen accounting prototype replicating Zoho Books&apos; core GST invoicing,
              receivables ledger reconciliation, and financial reporting workflow. Invoices issued in Tab 1
              persist immediately into Tab 2 and recompute Tab 3 analytics in real time.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setFocusMode(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Screenshot View
            </button>
          </div>
        </div>
      )}

      {/* Interactive Zoho Books-Inspired Workspace Frame */}
      <div
        className={`bg-white border border-slate-200 rounded-xl overflow-hidden ${
          focusMode ? 'shadow-sm' : ''
        }`}
      >
        {/* Prototype Sub-Toolbar with 3-Screen Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 bg-slate-50 border-b border-slate-200">
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg"
            role="tablist"
            aria-label="Prototype Screens"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'input'}
              onClick={() => setActiveTab('input')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'input'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Input Screen
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'output'}
              onClick={() => setActiveTab('output')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'output'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2. Output &amp; Ledger ({invoices.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'report'}
              onClick={() => setActiveTab('report')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'report'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3. Analytics &amp; GST Report
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="hidden sm:inline font-mono">
              {VENTURE_PROFILE.companyLegalName} · {VENTURE_PROFILE.companyState}
            </span>
            {focusMode && (
              <button
                type="button"
                onClick={() => setFocusMode(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                Exit Screenshot View
              </button>
            )}
          </div>
        </div>

        {/* Zoho Books Ergonomic Split: Dark Slate Sidebar + Crisp Main Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-[224px_1fr] min-h-[650px]">
          {/* Zoho-style Dark Left Navigation Rail */}
          <aside className="bg-slate-900 text-slate-300 p-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
            <div>
              <div className="px-2.5 pb-4 border-b border-slate-800">
                <div className="text-sm font-bold text-white tracking-tight">LedgerPulse Books</div>
                <div className="text-xs text-slate-400 mt-0.5">SME GST Workspace</div>
              </div>

              <div className="mt-4 space-y-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('input')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md transition-colors text-left ${
                    activeTab === 'input'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span className="truncate">New GST Invoice</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('output')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md transition-colors text-left ${
                    activeTab === 'output'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Receipt className="w-4 h-4 shrink-0" />
                  <span className="truncate">Invoices &amp; Ledger</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('report')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md transition-colors text-left ${
                    activeTab === 'report'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span className="truncate">P&amp;L &amp; GST Reports</span>
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 px-2.5 space-y-3 text-xs">
                <div>
                  <div className="text-slate-400">Open Receivables</div>
                  <div className="text-sm font-mono tabular-nums text-white font-semibold mt-0.5">
                    {formatINR(analytics.totalReceivables, true)}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Net GST Payable</div>
                  <div className="text-sm font-mono tabular-nums text-white font-semibold mt-0.5">
                    {formatINR(analytics.netGstPayable, true)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 px-2.5 text-xs text-slate-400">
              <div className="text-slate-200 font-medium">GSTIN Registered</div>
              <div className="font-mono text-[11px] mt-0.5 text-slate-300">
                {VENTURE_PROFILE.companyGstin}
              </div>
            </div>
          </aside>

          {/* Main Active Screen Canvas */}
          <div className="p-5 sm:p-7 bg-white overflow-x-auto">
            {/* ============================================================== */}
            {/* TAB 1: INPUT SCREEN                                            */}
            {/* ============================================================== */}
            {activeTab === 'input' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500">
                      Sales / Invoices / New GST Tax Invoice
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      Create GST Invoice · <span className="font-mono">{nextInvoiceNumber}</span>
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowExpenseForm((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {showExpenseForm ? 'Close Expense Log' : 'Log Vendor Expense (ITC)'}
                  </button>
                </div>

                {/* Optional Quick Expense & ITC Entry Bar */}
                {showExpenseForm && (
                  <form
                    onSubmit={handleExpenseSubmit}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800">
                        Record Vendor Expense &amp; Claim Input Tax Credit (ITC)
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowExpenseForm(false)}
                        className="text-slate-400 hover:text-slate-700"
                        aria-label="Close expense form"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <input
                        type="text"
                        required
                        value={expVendor}
                        onChange={(e) => setExpVendor(e.target.value)}
                        placeholder="Vendor name (e.g., Delhivery)"
                        className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <select
                        value={expCategory}
                        onChange={(e) => setExpCategory(e.target.value)}
                        className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option>Freight &amp; Dispatch</option>
                        <option>Raw Material Inventory</option>
                        <option>Warehouse Lease</option>
                        <option>Software &amp; Cloud Hosting</option>
                      </select>
                      <input
                        type="number"
                        required
                        min={1}
                        value={expAmount}
                        onChange={(e) => setExpAmount(e.target.value)}
                        placeholder="Amount (INR)"
                        className="px-3 py-2 text-xs font-mono tabular-nums bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <div className="flex items-center gap-2">
                        <select
                          value={expGstPct}
                          onChange={(e) => setExpGstPct(e.target.value)}
                          className="w-24 px-2 py-2 text-xs font-mono bg-white border border-slate-300 rounded-md"
                        >
                          <option value="5">5% GST</option>
                          <option value="12">12% GST</option>
                          <option value="18">18% GST</option>
                          <option value="28">28% GST</option>
                        </select>
                        <button
                          type="submit"
                          className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md whitespace-nowrap"
                        >
                          Save Expense
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Validation Error Banner */}
                {formErrors.length > 0 && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 space-y-1"
                  >
                    <div className="font-semibold">Validation Error — Please review before issuing:</div>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {formErrors.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Customer & Invoice Header Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="cust-select"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Select B2B Customer *
                    </label>
                    <select
                      id="cust-select"
                      value={selectedCustomerId}
                      onChange={(e) => handleCustomerSelect(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {INITIAL_CUSTOMERS.map((cust) => (
                        <option key={cust.id} value={cust.id}>
                          {cust.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cust-gstin"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Customer GSTIN (15-Char) *
                    </label>
                    <input
                      id="cust-gstin"
                      type="text"
                      maxLength={15}
                      value={customerGstin}
                      onChange={(e) => setCustomerGstin(e.target.value.toUpperCase())}
                      className={`w-full px-3 py-2 text-sm font-mono uppercase border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                        isValidGSTIN(customerGstin) ? 'border-slate-300' : 'border-red-400 bg-red-50/40'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="place-supply"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Place of Supply *
                    </label>
                    <select
                      id="place-supply"
                      value={placeOfSupply}
                      onChange={(e) => setPlaceOfSupply(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="inv-date"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Invoice Date
                    </label>
                    <input
                      id="inv-date"
                      type="date"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="due-date"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Due Date
                    </label>
                    <input
                      id="due-date"
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pay-terms"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Payment Terms &amp; Tax Mode
                    </label>
                    <div className="flex items-center justify-between px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md">
                      <span className="font-medium text-slate-800">{terms}</span>
                      <span className="text-xs font-mono text-slate-600">
                        {computedTotals.isIntraState ? 'Intra-State (CGST+SGST)' : 'Inter-State (IGST)'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Itemized Line Grid */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-slate-800">
                      Itemized Line Entries (HSN/SAC &amp; GST Auto-Calculation)
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddLineRow}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Line Item
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-lg overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2.5 px-3 font-semibold min-w-[230px]">Item &amp; Quick SKU</th>
                          <th className="py-2.5 px-2 font-semibold w-24">HSN/SAC</th>
                          <th className="py-2.5 px-2 font-semibold w-20 text-right">Qty</th>
                          <th className="py-2.5 px-2 font-semibold w-28 text-right">Rate (₹)</th>
                          <th className="py-2.5 px-2 font-semibold w-20 text-right">Disc %</th>
                          <th className="py-2.5 px-2 font-semibold w-20 text-right">GST %</th>
                          <th className="py-2.5 px-3 font-semibold w-28 text-right">Line Total</th>
                          <th className="py-2.5 px-2 w-10" aria-label="Remove" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {lineItems.map((item) => {
                          const lineNet =
                            item.quantity * item.rate * (1 - item.discountPercent / 100);
                          const lineWithTax = lineNet * (1 + item.gstRate / 100);
                          return (
                            <tr key={item.id} className="align-top">
                              <td className="p-2.5 space-y-1.5">
                                <input
                                  type="text"
                                  value={item.description}
                                  onChange={(e) =>
                                    handleUpdateLineItem(item.id, 'description', e.target.value)
                                  }
                                  className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                <select
                                  aria-label="Quick fill from catalog"
                                  value=""
                                  onChange={(e) => handleApplyCatalogItem(item.id, e.target.value)}
                                  className="w-full px-2 py-1 text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded"
                                >
                                  <option value="">Quick-fill SKU from catalog...</option>
                                  {ITEM_CATALOG.map((cat) => (
                                    <option key={cat.sku} value={cat.sku}>
                                      {cat.sku} · {cat.name} (₹{cat.defaultRate})
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="text"
                                  value={item.hsn}
                                  onChange={(e) =>
                                    handleUpdateLineItem(item.id, 'hsn', e.target.value)
                                  }
                                  className="w-full px-2 py-1.5 text-xs font-mono border border-slate-300 rounded"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="number"
                                  min={1}
                                  value={item.quantity}
                                  onChange={(e) =>
                                    handleUpdateLineItem(
                                      item.id,
                                      'quantity',
                                      Math.max(1, Number(e.target.value) || 0)
                                    )
                                  }
                                  className="w-full px-2 py-1.5 text-xs text-right font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="number"
                                  min={0}
                                  value={item.rate}
                                  onChange={(e) =>
                                    handleUpdateLineItem(
                                      item.id,
                                      'rate',
                                      Math.max(0, Number(e.target.value) || 0)
                                    )
                                  }
                                  className="w-full px-2 py-1.5 text-xs text-right font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="number"
                                  min={0}
                                  max={50}
                                  value={item.discountPercent}
                                  onChange={(e) =>
                                    handleUpdateLineItem(
                                      item.id,
                                      'discountPercent',
                                      Math.min(50, Math.max(0, Number(e.target.value) || 0))
                                    )
                                  }
                                  className="w-full px-2 py-1.5 text-xs text-right font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </td>
                              <td className="p-2.5">
                                <select
                                  value={item.gstRate}
                                  onChange={(e) =>
                                    handleUpdateLineItem(
                                      item.id,
                                      'gstRate',
                                      Number(e.target.value) as 5 | 12 | 18 | 28
                                    )
                                  }
                                  className="w-full px-1.5 py-1.5 text-xs text-right font-mono border border-slate-300 rounded bg-white"
                                >
                                  <option value={5}>5%</option>
                                  <option value={12}>12%</option>
                                  <option value={18}>18%</option>
                                  <option value={28}>28%</option>
                                </select>
                              </td>
                              <td className="p-2.5 text-right font-mono tabular-nums font-medium text-slate-900 pt-4">
                                {formatINR(lineWithTax)}
                              </td>
                              <td className="p-2.5 pt-3.5 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveLineRow(item.id)}
                                  disabled={lineItems.length <= 1}
                                  className="text-slate-400 hover:text-red-600 disabled:opacity-30"
                                  aria-label="Remove line item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Notes + Live Tax Breakdown Footer */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 pt-2">
                  <div>
                    <label
                      htmlFor="inv-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Customer Notes &amp; Bank Payment Instructions
                    </label>
                    <textarea
                      id="inv-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Taxable Subtotal</span>
                      <span className="font-mono tabular-nums font-medium text-slate-900">
                        {formatINR(computedTotals.subtotal)}
                      </span>
                    </div>
                    {computedTotals.discountTotal > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Total Discount Applied</span>
                        <span className="font-mono tabular-nums text-emerald-700">
                          - {formatINR(computedTotals.discountTotal)}
                        </span>
                      </div>
                    )}
                    {computedTotals.isIntraState ? (
                      <>
                        <div className="flex justify-between text-slate-600">
                          <span>CGST (Central Tax)</span>
                          <span className="font-mono tabular-nums text-slate-900">
                            {formatINR(computedTotals.cgst)}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>SGST (State Tax)</span>
                          <span className="font-mono tabular-nums text-slate-900">
                            {formatINR(computedTotals.sgst)}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex justify-between text-slate-600">
                        <span>IGST (Inter-State Tax)</span>
                        <span className="font-mono tabular-nums text-slate-900">
                          {formatINR(computedTotals.igst)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2.5 mt-1 border-t border-slate-200 text-sm font-bold text-slate-900">
                      <span>Grand Total (INR)</span>
                      <span className="font-mono tabular-nums">
                        {formatINR(computedTotals.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => handleSubmitInvoice('Draft')}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSubmitInvoice('Sent')}
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Save &amp; Issue Invoice
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 2: OUTPUT / PROCESSING SCREEN                              */}
            {/* ============================================================== */}
            {activeTab === 'output' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500">
                      Sales / Invoices / Receivables Processing &amp; Reconciliation Queue
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      Invoices Ledger &amp; Payment Matching
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('input')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    New Invoice
                  </button>
                </div>

                {/* Search + Status Segmented Filters */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(['All', 'Paid', 'Sent', 'Overdue', 'Draft'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setStatusFilter(status)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          statusFilter === status
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter invoice #, customer, GSTIN..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                {/* Payment Recording Inline Bar */}
                {paymentModalInvoiceId && (
                  <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-lg flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-800">
                      <span className="font-semibold">Record Bank Settlement</span> for{' '}
                      <span className="font-mono font-semibold">
                        {invoices.find((i) => i.id === paymentModalInvoiceId)?.invoiceNumber}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={bankRefInput}
                        onChange={(e) => setBankRefInput(e.target.value)}
                        placeholder="NEFT / UPI Reference ID"
                        className="px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onRecordPayment(paymentModalInvoiceId, bankRefInput.trim() || 'BANK-NEFT-AUTO');
                          setPaymentModalInvoiceId(null);
                        }}
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md whitespace-nowrap"
                      >
                        Confirm Full Payment
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentModalInvoiceId(null)}
                        className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* High-Density Zoho-Style Ledger Table */}
                <div className="border border-slate-200 rounded-lg overflow-x-auto">
                  {filteredInvoices.length === 0 ? (
                    <div className="py-12 text-center text-sm text-slate-500">
                      No invoices match the current filter. Clear your search or issue a new GST invoice.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2.5 px-3 font-semibold">Invoice #</th>
                          <th className="py-2.5 px-3 font-semibold">Customer &amp; GSTIN</th>
                          <th className="py-2.5 px-3 font-semibold">Due Date</th>
                          <th className="py-2.5 px-3 font-semibold">Tax Split</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Total (₹)</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Balance Due</th>
                          <th className="py-2.5 px-3 font-semibold">Status</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredInvoices.map((inv) => {
                          const balance = Math.max(0, inv.totalAmount - inv.amountPaid);
                          const isSelected = inspectedInvoiceId === inv.id;
                          return (
                            <tr
                              key={inv.id}
                              className={`transition-colors ${
                                isSelected ? 'bg-blue-50/50' : 'hover:bg-slate-50/80'
                              }`}
                            >
                              <td className="py-3 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                                {inv.invoiceNumber}
                              </td>
                              <td className="py-3 px-3">
                                <div className="font-medium text-slate-900">{inv.customerName}</div>
                                <div className="text-[11px] font-mono text-slate-500">
                                  {inv.customerGstin} · {inv.placeOfSupply}
                                </div>
                              </td>
                              <td className="py-3 px-3 font-mono text-slate-600 whitespace-nowrap">
                                {inv.dueDate}
                              </td>
                              <td className="py-3 px-3 font-mono text-slate-600 whitespace-nowrap">
                                {inv.igst > 0 ? 'IGST' : 'CGST+SGST'}
                              </td>
                              <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                                {formatINR(inv.totalAmount)}
                              </td>
                              <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                                {formatINR(balance)}
                              </td>
                              <td className={`py-3 px-3 whitespace-nowrap ${statusTextClass(inv.status)}`}>
                                {inv.status}
                              </td>
                              <td className="py-3 px-3 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-2">
                                  {inv.status !== 'Paid' && (
                                    <button
                                      type="button"
                                      onClick={() => setPaymentModalInvoiceId(inv.id)}
                                      className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Pay
                                    </button>
                                  )}
                                  {(inv.status === 'Overdue' || inv.status === 'Sent') && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onNotify(
                                          `Dispatched automated payment reminder to ${inv.customerName} for ${inv.invoiceNumber}.`
                                        )
                                      }
                                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium"
                                    >
                                      <Bell className="w-3.5 h-3.5" />
                                      Remind
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setInspectedInvoiceId(isSelected ? null : inv.id)
                                    }
                                    className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-950 font-medium"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    Inspect
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Printable GST Invoice Inspection Panel */}
                {inspectedInvoice && (
                  <div className="border border-slate-200 rounded-lg p-5 bg-slate-50/70 space-y-4">
                    <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
                      <div>
                        <div className="text-xs text-slate-500">
                          Statutory Tax Invoice Preview · {inspectedInvoice.status}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">
                          {inspectedInvoice.invoiceNumber} — {inspectedInvoice.customerName}
                        </h3>
                        <div className="text-xs font-mono text-slate-600 mt-1">
                          Buyer GSTIN: {inspectedInvoice.customerGstin} · Place of Supply:{' '}
                          {inspectedInvoice.placeOfSupply}
                          {inspectedInvoice.reconciledBankRef
                            ? ` · Bank Ref: ${inspectedInvoice.reconciledBankRef}`
                            : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInspectedInvoiceId(null)}
                        className="text-slate-400 hover:text-slate-700"
                        aria-label="Close invoice preview"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500">
                            <th className="py-2 pr-3 font-semibold">Item Description</th>
                            <th className="py-2 px-2 font-semibold">HSN</th>
                            <th className="py-2 px-2 font-semibold text-right">Qty</th>
                            <th className="py-2 px-2 font-semibold text-right">Rate</th>
                            <th className="py-2 px-2 font-semibold text-right">GST</th>
                            <th className="py-2 pl-2 font-semibold text-right">Taxable Value</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70">
                          {inspectedInvoice.items.map((li) => (
                            <tr key={li.id}>
                              <td className="py-2 pr-3 text-slate-800">{li.description}</td>
                              <td className="py-2 px-2 font-mono text-slate-600">{li.hsn}</td>
                              <td className="py-2 px-2 text-right font-mono tabular-nums">
                                {li.quantity}
                              </td>
                              <td className="py-2 px-2 text-right font-mono tabular-nums">
                                {formatINR(li.rate)}
                              </td>
                              <td className="py-2 px-2 text-right font-mono tabular-nums">
                                {li.gstRate}%
                              </td>
                              <td className="py-2 pl-2 text-right font-mono tabular-nums font-medium">
                                {formatINR(li.quantity * li.rate * (1 - li.discountPercent / 100))}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200 text-xs">
                      <div className="text-slate-600">
                        {inspectedInvoice.notes || 'Standard B2B GST invoice terms apply.'}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
                        <span>Subtotal: {formatINR(inspectedInvoice.subtotal)}</span>
                        {inspectedInvoice.igst > 0 ? (
                          <span>IGST: {formatINR(inspectedInvoice.igst)}</span>
                        ) : (
                          <span>
                            CGST: {formatINR(inspectedInvoice.cgst)} · SGST:{' '}
                            {formatINR(inspectedInvoice.sgst)}
                          </span>
                        )}
                        <span className="font-bold text-slate-900">
                          Total: {formatINR(inspectedInvoice.totalAmount)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 3: ANALYTICS / REPORT SCREEN                               */}
            {/* ============================================================== */}
            {activeTab === 'report' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500">
                      Reports / Executive Cash Flow, AR Aging &amp; GSTR-3B Liability
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      Financial Analytics &amp; GST Tax Report
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                      {(['Q3 FY26', 'Q4 FY26', 'FY 2025-26'] as const).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setReportPeriod(period)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                            reportPeriod === period
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        exportInvoicesCsv(invoices);
                        onNotify('Downloaded GSTR-1 & Receivables CSV report.');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                  </div>
                </div>

                {/* 4-Column Tabular KPI Strip (No nested cards, clean hairline dividers) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                  <div className="p-4">
                    <div className="text-xs text-slate-500">Total Invoiced Revenue</div>
                    <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                      {formatINR(analytics.totalInvoiced, true)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {reportPeriod} · {invoices.length} invoices
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-slate-500">Collected Cash Inflow</div>
                    <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                      {formatINR(analytics.totalCollected, true)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {Math.round(
                        (analytics.totalCollected / Math.max(1, analytics.totalInvoiced)) * 100
                      )}
                      % collection efficiency
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-slate-500">Outstanding Receivables</div>
                    <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-amber-700 mt-1">
                      {formatINR(analytics.totalReceivables, true)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      Across open Sent &amp; Overdue bills
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-slate-500">Net GST Payable (GSTR-3B)</div>
                    <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-blue-700 mt-1">
                      {formatINR(analytics.netGstPayable, true)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      After {formatINR(analytics.eligibleItc, true)} ITC offset
                    </div>
                  </div>
                </div>

                {/* Cash Flow Chart + AR Aging Split */}
                <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-6">
                  {/* SVG Cash Flow Grouped Column Chart */}
                  <div className="border border-slate-200 rounded-lg p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          Monthly Cash Inflow vs. Operating Expenses
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Hover any month column to inspect net operating surplus ({reportPeriod})
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 bg-blue-700 rounded-xs inline-block" />
                          Inflow
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 bg-slate-300 rounded-xs inline-block" />
                          Expense
                        </span>
                      </div>
                    </div>

                    <div className="h-56 flex items-end justify-between gap-4 pt-4 border-b border-slate-200 pb-2 px-2">
                      {analytics.monthlySeries.map((pt) => {
                        const inflowH = Math.max(
                          12,
                          Math.round((pt.inflow / analytics.maxSeriesValue) * 170)
                        );
                        const expH = Math.max(
                          12,
                          Math.round((pt.expense / analytics.maxSeriesValue) * 170)
                        );
                        const isHovered = hoveredMonth === pt.month;
                        return (
                          <div
                            key={pt.month}
                            onMouseEnter={() => setHoveredMonth(pt.month)}
                            onMouseLeave={() => setHoveredMonth(null)}
                            className="flex-1 flex flex-col items-center gap-2 cursor-default"
                          >
                            <div className="text-[11px] font-mono tabular-nums text-slate-600 h-4">
                              {isHovered ? formatINR(pt.inflow - pt.expense, true) : ''}
                            </div>
                            <div className="flex items-end gap-1.5 h-[172px]">
                              <div
                                style={{ height: `${inflowH}px` }}
                                className="w-7 sm:w-9 bg-blue-700 rounded-t-sm transition-opacity"
                                title={`${pt.month} Inflow: ${formatINR(pt.inflow)}`}
                              />
                              <div
                                style={{ height: `${expH}px` }}
                                className="w-7 sm:w-9 bg-slate-300 rounded-t-sm transition-opacity"
                                title={`${pt.month} Expense: ${formatINR(pt.expense)}`}
                              />
                            </div>
                            <div className="text-xs font-medium text-slate-700">{pt.month}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
                      <span>Operating Expenses Logged: {formatINR(analytics.totalExpenses, true)}</span>
                      <span className="text-emerald-700 font-semibold">
                        Est. Net Cash Surplus:{' '}
                        {formatINR(analytics.totalCollected - analytics.totalExpenses, true)}
                      </span>
                    </div>
                  </div>

                  {/* AR Aging Summary Table */}
                  <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Accounts Receivable Aging Schedule
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Live aging buckets based on unpaid invoice due dates
                      </p>

                      <div className="mt-4 divide-y divide-slate-100 text-xs">
                        {analytics.aging.map((row) => {
                          const share =
                            analytics.totalReceivables > 0
                              ? Math.round((row.amount / analytics.totalReceivables) * 100)
                              : 0;
                          return (
                            <div key={row.label} className="py-3 space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="font-medium text-slate-700">{row.label}</span>
                                <span className="font-mono tabular-nums font-semibold text-slate-900">
                                  {formatINR(row.amount)}
                                </span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-slate-800 rounded-full"
                                  style={{ width: `${Math.min(100, share)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-500">Total Open Receivables</span>
                      <span className="font-mono tabular-nums font-bold text-slate-900">
                        {formatINR(analytics.totalReceivables)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* GSTR-1 / GSTR-3B Statutory Computation Table */}
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-slate-700" />
                      <h3 className="text-sm font-semibold text-slate-900">
                        GSTR-1 &amp; GSTR-3B Tax Liability Summary ({reportPeriod})
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      Home State: {VENTURE_PROFILE.companyState}
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 px-5 font-semibold">Statutory Component</th>
                          <th className="py-2.5 px-4 font-semibold text-right">CGST</th>
                          <th className="py-2.5 px-4 font-semibold text-right">SGST</th>
                          <th className="py-2.5 px-4 font-semibold text-right">IGST</th>
                          <th className="py-2.5 px-5 font-semibold text-right">Total (INR)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                        <tr>
                          <td className="py-3 px-5 font-sans font-medium text-slate-800">
                            Outward Taxable Supplies (GSTR-1 Output Tax)
                          </td>
                          <td className="py-3 px-4 text-right">{formatINR(analytics.totalCgst)}</td>
                          <td className="py-3 px-4 text-right">{formatINR(analytics.totalSgst)}</td>
                          <td className="py-3 px-4 text-right">{formatINR(analytics.totalIgst)}</td>
                          <td className="py-3 px-5 text-right font-semibold text-slate-900">
                            {formatINR(analytics.grossOutputGst)}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-5 font-sans font-medium text-slate-800">
                            Less: Eligible Input Tax Credit (ITC from Expenses)
                          </td>
                          <td className="py-3 px-4 text-right text-emerald-700">
                            - {formatINR(analytics.eligibleItc * 0.35)}
                          </td>
                          <td className="py-3 px-4 text-right text-emerald-700">
                            - {formatINR(analytics.eligibleItc * 0.35)}
                          </td>
                          <td className="py-3 px-4 text-right text-emerald-700">
                            - {formatINR(analytics.eligibleItc * 0.3)}
                          </td>
                          <td className="py-3 px-5 text-right font-semibold text-emerald-700">
                            - {formatINR(analytics.eligibleItc)}
                          </td>
                        </tr>
                        <tr className="bg-slate-50 font-bold text-slate-900">
                          <td className="py-3 px-5 font-sans">
                            Net GST Cash Payable (GSTR-3B Electronic Cash Ledger)
                          </td>
                          <td className="py-3 px-4 text-right">
                            {formatINR(Math.max(0, analytics.totalCgst - analytics.eligibleItc * 0.35))}
                          </td>
                          <td className="py-3 px-4 text-right">
                            {formatINR(Math.max(0, analytics.totalSgst - analytics.eligibleItc * 0.35))}
                          </td>
                          <td className="py-3 px-4 text-right">
                            {formatINR(Math.max(0, analytics.totalIgst - analytics.eligibleItc * 0.3))}
                          </td>
                          <td className="py-3 px-5 text-right text-blue-700">
                            {formatINR(analytics.netGstPayable)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Structured UI Specification Table (Required in 3d) */}
      {showSpecTable && !focusMode && (
        <div className="pt-4 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              UI Specification Matrix — Input, Output, and Report Screens
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Academic design specification detailing interactive controls, validation constraints,
              and live data bindings across all three prototype screens.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                  <th className="py-3 px-4 font-semibold w-44">Screen</th>
                  <th className="py-3 px-4 font-semibold w-52">UI Element</th>
                  <th className="py-3 px-4 font-semibold w-48">Controls / Widgets</th>
                  <th className="py-3 px-4 font-semibold">Validation &amp; Business Rules</th>
                  <th className="py-3 px-4 font-semibold">Data Captured / Displayed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {UI_SPEC_TABLE.map((row, idx) => (
                  <tr key={`${row.screen}-${idx}`} className="align-top hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                      {row.screen}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{row.elementName}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.controlType}</td>
                    <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                      {row.validationOrRule}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                      {row.dataDisplayedOrCaptured}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
