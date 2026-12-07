import { useState } from 'react';
import { BookOpen, Download, Printer } from 'lucide-react';
import {
  EvaluationSection,
  UsersAndRequirementsSection,
  WorkflowDiagramSection,
  ZohoParityFeaturesSection,
} from './components/AcademicSections';
import { ZohoPrototypeWorkspace } from './components/ZohoPrototypeWorkspace';
import {
  INITIAL_EXPENSES,
  INITIAL_INVOICES,
  VENTURE_PROFILE,
} from './data/assignmentData';
import { AppSection, ExpenseRecord, InvoiceRecord } from './types/prototype';
import { downloadStandaloneHtml } from './utils/standaloneHtmlExporter';

const TOP_NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'prototype', label: 'Prototype' },
  { id: 'users', label: 'Users & Reqs' },
  { id: 'features', label: 'Zoho Parity' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'evaluation', label: 'Evaluation' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('prototype');
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3400);
  };

  const handleCreateInvoice = (newInvoice: InvoiceRecord) => {
    setInvoices((prev) => [newInvoice, ...prev]);
  };

  const handleRecordPayment = (invoiceId: string, bankRef: string) => {
    let settledNumber = '';
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        settledNumber = inv.invoiceNumber;
        return {
          ...inv,
          amountPaid: inv.totalAmount,
          status: 'Paid',
          reconciledBankRef: bankRef,
        };
      })
    );
    if (settledNumber) {
      showToast(`Reconciled ${settledNumber} as Paid (Ref: ${bankRef}). Analytics updated.`);
    }
  };

  const handleAddExpense = (newExpense: ExpenseRecord) => {
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDownloadHtml = () => {
    downloadStandaloneHtml(invoices);
    showToast('Downloaded standalone single-file HTML + Tailwind mockup (Section 3d).');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('prototype')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {VENTURE_PROFILE.ventureName}
          </button>

          {/* Zone 2: 5 Concise Single-Line Text Navigation Links */}
          <nav
            aria-label="Assignment Sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-slate-950 border-blue-700 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Download HTML
            </button>
          </div>
        </div>

        {/* Mobile Section Switcher */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {TOP_NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                activeSection === item.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Academic Dossier Context Ribbon (Below Top Bar) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">{VENTURE_PROFILE.assignmentTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{VENTURE_PROFILE.courseTitle}</span>
            <span aria-hidden="true">·</span>
            <span>Reference: Zoho Books</span>
            <span aria-hidden="true">·</span>
            <span>{VENTURE_PROFILE.stageLabel}</span>
          </div>

          <div className="no-print flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveSection((prev) => (prev === 'full-dossier' ? 'prototype' : 'full-dossier'))
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'full-dossier'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              {activeSection === 'full-dossier' ? 'Single-Section View' : 'Full Assignment View'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container (1440px-scaled workspace, max-w-7xl) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeSection === 'prototype' && (
          <ZohoPrototypeWorkspace
            invoices={invoices}
            expenses={expenses}
            onCreateInvoice={handleCreateInvoice}
            onRecordPayment={handleRecordPayment}
            onAddExpense={handleAddExpense}
            onNotify={showToast}
          />
        )}

        {activeSection === 'users' && <UsersAndRequirementsSection />}

        {activeSection === 'features' && <ZohoParityFeaturesSection onNotify={showToast} />}

        {activeSection === 'workflow' && <WorkflowDiagramSection onNotify={showToast} />}

        {activeSection === 'evaluation' && <EvaluationSection />}

        {activeSection === 'full-dossier' && (
          <div className="space-y-16">
            <UsersAndRequirementsSection />
            <hr className="border-slate-200" />
            <ZohoParityFeaturesSection onNotify={showToast} />
            <hr className="border-slate-200" />
            <WorkflowDiagramSection onNotify={showToast} />
            <hr className="border-slate-200" />
            <ZohoPrototypeWorkspace
              invoices={invoices}
              expenses={expenses}
              onCreateInvoice={handleCreateInvoice}
              onRecordPayment={handleRecordPayment}
              onAddExpense={handleAddExpense}
              onNotify={showToast}
            />
            <hr className="border-slate-200" />
            <EvaluationSection />
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            {VENTURE_PROFILE.ventureName} · {VENTURE_PROFILE.assignmentTitle} · Benchmarked on Zoho Books
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('full-dossier')}
              className="hover:text-slate-900 transition-colors"
            >
              Read Full Dossier (3a–3e)
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="hover:text-slate-900 transition-colors"
            >
              Export Standalone HTML
            </button>
          </div>
        </div>
      </footer>

      {/* Non-intrusive Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg border border-slate-700"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
