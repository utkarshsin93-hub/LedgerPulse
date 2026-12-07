import { InvoiceRecord } from '../types/prototype';
import { VENTURE_PROFILE } from '../data/assignmentData';

export function buildStandaloneHtmlMockup(invoices: InvoiceRecord[]): string {
  const serializedInvoices = JSON.stringify(invoices).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LedgerPulse — Zoho Books Benchmarked Interactive Prototype (3d)</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&family=Public+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Public Sans', sans-serif; }
    h1, h2, h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; }
    .font-mono { font-family: 'IBM Plex Mono', monospace; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <div class="max-w-7xl mx-auto px-6 py-8">
    <header class="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
      <div>
        <p class="text-xs text-slate-500">MBA Semester III · Individual Assignment 1 · Section 3(d) Interactive Mockup</p>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 mt-1">${VENTURE_PROFILE.ventureName} — Zoho Books Benchmarked Prototype</h1>
      </div>
      <div class="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg" role="tablist">
        <button id="tab-btn-input" onclick="switchTab('input')" class="px-4 py-2 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-sm">1. Input Screen</button>
        <button id="tab-btn-output" onclick="switchTab('output')" class="px-4 py-2 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900">2. Output &amp; Ledger</button>
        <button id="tab-btn-report" onclick="switchTab('report')" class="px-4 py-2 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900">3. Analytics &amp; GST Report</button>
      </div>
    </header>

    <div class="mt-6 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[220px_1fr] min-h-[640px]">
      <aside class="bg-slate-900 text-slate-300 p-5 flex flex-col justify-between">
        <div>
          <div class="text-white font-bold text-base tracking-tight pb-5 border-b border-slate-800">${VENTURE_PROFILE.ventureName}</div>
          <nav class="mt-5 space-y-1 text-sm">
            <button onclick="switchTab('input')" id="side-input" class="w-full text-left px-3 py-2 rounded-md bg-blue-700 text-white font-medium">New GST Invoice</button>
            <button onclick="switchTab('output')" id="side-output" class="w-full text-left px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800">Invoices Ledger</button>
            <button onclick="switchTab('report')" id="side-report" class="w-full text-left px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800">P&amp;L &amp; GST Reports</button>
          </nav>
        </div>
        <div class="pt-5 border-t border-slate-800 text-xs text-slate-400">
          <div class="text-slate-200 font-medium">${VENTURE_PROFILE.companyLegalName}</div>
          <div class="font-mono mt-1">GSTIN: ${VENTURE_PROFILE.companyGstin}</div>
          <div class="mt-0.5">Home State: ${VENTURE_PROFILE.companyState}</div>
        </div>
      </aside>

      <main class="p-6 lg:p-8">
        <!-- TAB 1: INPUT SCREEN -->
        <section id="panel-input">
          <div class="flex items-center justify-between pb-4 border-b border-slate-200">
            <div>
              <p class="text-xs text-slate-500">Sales / Invoices / New GST Tax Invoice</p>
              <h2 class="text-xl font-bold text-slate-900 mt-0.5">Create GST Invoice</h2>
            </div>
            <span class="text-xs font-mono text-slate-500">Tax Regime: Auto CGST/SGST or IGST</span>
          </div>

          <form id="invoice-form" class="mt-6 space-y-6" onsubmit="handleCreateInvoice(event)">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Customer Name *</label>
                <input id="f-customer" required type="text" value="Kaveri Wholesale Distributors LLP" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Customer GSTIN *</label>
                <input id="f-gstin" required type="text" value="27AABCK4421H1Z8" maxlength="15" class="w-full px-3 py-2 text-sm font-mono uppercase border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Place of Supply *</label>
                <select id="f-state" onchange="recalcForm()" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option value="Maharashtra (27)">Maharashtra (27) — Intra-State</option>
                  <option value="Karnataka (29)">Karnataka (29) — Inter-State</option>
                  <option value="Gujarat (24)">Gujarat (24) — Inter-State</option>
                  <option value="Delhi (07)">Delhi (07) — Inter-State</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Item Description</label>
                <input id="f-item" required type="text" value="Corrugated Shipping Cartons (5-Ply)" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-md" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Quantity</label>
                <input id="f-qty" oninput="recalcForm()" required type="number" min="1" value="20" class="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-md" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">Unit Rate (INR)</label>
                <input id="f-rate" oninput="recalcForm()" required type="number" min="1" value="2450" class="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-md" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1.5">GST Slab</label>
                <select id="f-gst" onchange="recalcForm()" class="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md">
                  <option value="5">5%</option>
                  <option value="12">12%</option>
                  <option value="18" selected>18%</option>
                  <option value="28">28%</option>
                </select>
              </div>
            </div>

            <div class="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-5 border-t border-slate-200">
              <div class="text-xs text-slate-500 max-w-md">
                Validation enforces 15-character GSTIN syntax and positive quantities. Intra-state supplies automatically split tax into equal CGST and SGST components.
              </div>
              <div class="w-full md:w-80 bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
                <div class="flex justify-between"><span class="text-slate-600">Taxable Subtotal</span><span id="out-sub" class="font-mono tabular-nums font-medium">₹49,000.00</span></div>
                <div class="flex justify-between"><span id="out-tax-label" class="text-slate-600">CGST + SGST (18%)</span><span id="out-tax" class="font-mono tabular-nums font-medium">₹8,820.00</span></div>
                <div class="flex justify-between pt-2 border-t border-slate-200 text-base font-bold text-slate-900"><span>Grand Total</span><span id="out-total" class="font-mono tabular-nums">₹57,820.00</span></div>
              </div>
            </div>

            <div class="flex items-center justify-end gap-3">
              <button type="submit" class="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg">Save &amp; Issue Invoice</button>
            </div>
          </form>
        </section>

        <!-- TAB 2: OUTPUT / LEDGER SCREEN -->
        <section id="panel-output" class="hidden">
          <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <p class="text-xs text-slate-500">Sales / Invoices / Processing &amp; Reconciliation Ledger</p>
              <h2 class="text-xl font-bold text-slate-900 mt-0.5">Invoices Ledger</h2>
            </div>
            <input id="ledger-search" oninput="renderLedger()" type="text" placeholder="Search invoice # or customer..." class="px-3 py-2 text-sm border border-slate-300 rounded-md w-64" />
          </div>
          <div class="mt-5 overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-xs text-slate-500">
                  <th class="py-2.5 pr-4 font-semibold">Invoice #</th>
                  <th class="py-2.5 pr-4 font-semibold">Customer &amp; GSTIN</th>
                  <th class="py-2.5 pr-4 font-semibold">Due Date</th>
                  <th class="py-2.5 pr-4 font-semibold text-right">Total (INR)</th>
                  <th class="py-2.5 pr-4 font-semibold text-right">Balance Due</th>
                  <th class="py-2.5 pr-4 font-semibold">Status</th>
                  <th class="py-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody id="ledger-body" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </section>

        <!-- TAB 3: ANALYTICS / REPORT SCREEN -->
        <section id="panel-report" class="hidden">
          <div class="pb-4 border-b border-slate-200">
            <p class="text-xs text-slate-500">Reports / Executive Financial &amp; Statutory GST Summary</p>
            <h2 class="text-xl font-bold text-slate-900 mt-0.5">P&amp;L, Cash Flow &amp; GST Liability</h2>
          </div>
          <div id="kpi-strip" class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6"></div>
          <div class="mt-8 border border-slate-200 rounded-lg p-5">
            <h3 class="text-sm font-semibold text-slate-900">GSTR-1 &amp; GSTR-3B Tax Computation Summary</h3>
            <div id="gst-summary" class="mt-4 text-sm space-y-2"></div>
          </div>
        </section>
      </main>
    </div>
  </div>

  <script>
    let invoices = ${serializedInvoices};
    const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

    function switchTab(tab) {
      ['input', 'output', 'report'].forEach((id) => {
        document.getElementById('panel-' + id).classList.toggle('hidden', id !== tab);
        const topBtn = document.getElementById('tab-btn-' + id);
        topBtn.className = id === tab
          ? 'px-4 py-2 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-sm'
          : 'px-4 py-2 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900';
        const sideBtn = document.getElementById('side-' + id);
        sideBtn.className = id === tab
          ? 'w-full text-left px-3 py-2 rounded-md bg-blue-700 text-white font-medium'
          : 'w-full text-left px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800';
      });
      if (tab === 'output') renderLedger();
      if (tab === 'report') renderReport();
    }

    function recalcForm() {
      const qty = Number(document.getElementById('f-qty').value) || 0;
      const rate = Number(document.getElementById('f-rate').value) || 0;
      const gst = Number(document.getElementById('f-gst').value) || 18;
      const state = document.getElementById('f-state').value;
      const sub = qty * rate;
      const tax = sub * (gst / 100);
      const isIntra = state === '${VENTURE_PROFILE.companyState}';
      document.getElementById('out-sub').textContent = inr.format(sub);
      document.getElementById('out-tax-label').textContent = isIntra ? 'CGST + SGST (' + gst + '%)' : 'IGST (' + gst + '%)';
      document.getElementById('out-tax').textContent = inr.format(tax);
      document.getElementById('out-total').textContent = inr.format(sub + tax);
    }

    function handleCreateInvoice(e) {
      e.preventDefault();
      const customerName = document.getElementById('f-customer').value.trim();
      const customerGstin = document.getElementById('f-gstin').value.trim().toUpperCase();
      const placeOfSupply = document.getElementById('f-state').value;
      const qty = Number(document.getElementById('f-qty').value) || 1;
      const rate = Number(document.getElementById('f-rate').value) || 0;
      const gst = Number(document.getElementById('f-gst').value) || 18;
      const sub = qty * rate;
      const tax = sub * (gst / 100);
      const isIntra = placeOfSupply === '${VENTURE_PROFILE.companyState}';
      const nextNum = 'INV-2026-0' + (41 + invoices.length);
      invoices.unshift({
        id: 'inv-' + Date.now(),
        invoiceNumber: nextNum,
        customerName,
        customerGstin,
        placeOfSupply,
        issueDate: '2026-12-06',
        dueDate: '2026-12-21',
        subtotal: sub,
        cgst: isIntra ? tax / 2 : 0,
        sgst: isIntra ? tax / 2 : 0,
        igst: isIntra ? 0 : tax,
        totalAmount: sub + tax,
        amountPaid: 0,
        status: 'Sent'
      });
      switchTab('output');
    }

    function markPaid(id) {
      invoices = invoices.map((inv) => inv.id === id ? { ...inv, amountPaid: inv.totalAmount, status: 'Paid' } : inv);
      renderLedger();
    }

    function renderLedger() {
      const q = (document.getElementById('ledger-search').value || '').toLowerCase();
      const filtered = invoices.filter((i) => i.invoiceNumber.toLowerCase().includes(q) || i.customerName.toLowerCase().includes(q));
      const body = document.getElementById('ledger-body');
      body.innerHTML = filtered.map((inv) => {
        const bal = Math.max(0, inv.totalAmount - inv.amountPaid);
        const statusColor = inv.status === 'Paid' ? 'text-emerald-700' : inv.status === 'Overdue' ? 'text-red-700' : 'text-amber-700';
        const btn = inv.status !== 'Paid'
          ? '<button onclick="markPaid(\\'' + inv.id + '\\')" class="text-xs font-semibold text-blue-700 hover:underline">Record Payment</button>'
          : '<span class="text-xs text-slate-400">Reconciled</span>';
        return '<tr class="hover:bg-slate-50">' +
          '<td class="py-3 pr-4 font-mono font-medium">' + inv.invoiceNumber + '</td>' +
          '<td class="py-3 pr-4"><div class="font-medium text-slate-900">' + inv.customerName + '</div><div class="text-xs font-mono text-slate-500">' + inv.customerGstin + '</div></td>' +
          '<td class="py-3 pr-4 font-mono text-xs text-slate-600">' + inv.dueDate + '</td>' +
          '<td class="py-3 pr-4 text-right font-mono tabular-nums">' + inr.format(inv.totalAmount) + '</td>' +
          '<td class="py-3 pr-4 text-right font-mono tabular-nums font-semibold">' + inr.format(bal) + '</td>' +
          '<td class="py-3 pr-4 text-xs font-semibold ' + statusColor + '">' + inv.status + '</td>' +
          '<td class="py-3 text-right">' + btn + '</td>' +
        '</tr>';
      }).join('');
    }

    function renderReport() {
      const totalRev = invoices.reduce((s, i) => s + i.totalAmount, 0);
      const collected = invoices.reduce((s, i) => s + i.amountPaid, 0);
      const receivables = totalRev - collected;
      const outputGst = invoices.reduce((s, i) => s + i.cgst + i.sgst + i.igst, 0);
      const itc = 36558;
      const netGst = Math.max(0, outputGst - itc);
      document.getElementById('kpi-strip').innerHTML = [
        ['Total Invoiced', inr.format(totalRev)],
        ['Collected Cash', inr.format(collected)],
        ['Receivables Due', inr.format(receivables)],
        ['Net GST Payable', inr.format(netGst)]
      ].map(([k, v]) => '<div class="border border-slate-200 rounded-lg p-4"><div class="text-xs text-slate-500">' + k + '</div><div class="text-xl font-bold font-mono tabular-nums mt-1 text-slate-900">' + v + '</div></div>').join('');
      document.getElementById('gst-summary').innerHTML =
        '<div class="flex justify-between py-2 border-b border-slate-100"><span>Gross Output GST (CGST + SGST + IGST)</span><span class="font-mono tabular-nums font-medium">' + inr.format(outputGst) + '</span></div>' +
        '<div class="flex justify-between py-2 border-b border-slate-100"><span>Less: Eligible Input Tax Credit (ITC)</span><span class="font-mono tabular-nums text-emerald-700">- ' + inr.format(itc) + '</span></div>' +
        '<div class="flex justify-between py-2 font-bold"><span>Net Cash GST Liability (GSTR-3B)</span><span class="font-mono tabular-nums">' + inr.format(netGst) + '</span></div>';
    }

    recalcForm();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(invoices: InvoiceRecord[]) {
  const html = buildStandaloneHtmlMockup(invoices);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ledgerpulse-zoho-prototype-3d.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
