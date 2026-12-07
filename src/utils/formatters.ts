import { InvoiceLineItem, InvoiceRecord } from '../types/prototype';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrCompactFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number, compact = false): string {
  return compact ? inrCompactFormatter.format(amount) : inrFormatter.format(amount);
}

export function isValidGSTIN(gstin: string): boolean {
  const cleaned = gstin.trim().toUpperCase();
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(cleaned);
}

export function calculateInvoiceTotals(
  items: InvoiceLineItem[],
  placeOfSupply: string,
  homeState: string
) {
  let grossAmount = 0;
  let discountTotal = 0;
  let taxableSubtotal = 0;
  let totalTax = 0;

  for (const item of items) {
    const qty = Math.max(0, Number(item.quantity) || 0);
    const rate = Math.max(0, Number(item.rate) || 0);
    const discPct = Math.min(50, Math.max(0, Number(item.discountPercent) || 0));
    const lineGross = qty * rate;
    const lineDiscount = lineGross * (discPct / 100);
    const lineTaxable = lineGross - lineDiscount;
    const lineTax = lineTaxable * (item.gstRate / 100);

    grossAmount += lineGross;
    discountTotal += lineDiscount;
    taxableSubtotal += lineTaxable;
    totalTax += lineTax;
  }

  const isIntraState = placeOfSupply.trim() === homeState.trim();
  const cgst = isIntraState ? Number((totalTax / 2).toFixed(2)) : 0;
  const sgst = isIntraState ? Number((totalTax / 2).toFixed(2)) : 0;
  const igst = isIntraState ? 0 : Number(totalTax.toFixed(2));
  const totalAmount = Number((taxableSubtotal + cgst + sgst + igst).toFixed(2));

  return {
    grossAmount: Number(grossAmount.toFixed(2)),
    discountTotal: Number(discountTotal.toFixed(2)),
    subtotal: Number(taxableSubtotal.toFixed(2)),
    cgst,
    sgst,
    igst,
    totalTax: Number((cgst + sgst + igst).toFixed(2)),
    totalAmount,
    isIntraState,
  };
}

export function exportInvoicesCsv(invoices: InvoiceRecord[], filename = 'ledgerpulse-gst-report.csv') {
  const headers = [
    'Invoice Number',
    'Customer Name',
    'Customer GSTIN',
    'Place of Supply',
    'Issue Date',
    'Due Date',
    'Taxable Subtotal (INR)',
    'CGST (INR)',
    'SGST (INR)',
    'IGST (INR)',
    'Grand Total (INR)',
    'Amount Paid (INR)',
    'Balance Due (INR)',
    'Status',
    'Bank Reference',
  ];

  const escapeCell = (value: string | number | undefined) => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = invoices.map((inv) => [
    inv.invoiceNumber,
    inv.customerName,
    inv.customerGstin,
    inv.placeOfSupply,
    inv.issueDate,
    inv.dueDate,
    inv.subtotal.toFixed(2),
    inv.cgst.toFixed(2),
    inv.sgst.toFixed(2),
    inv.igst.toFixed(2),
    inv.totalAmount.toFixed(2),
    inv.amountPaid.toFixed(2),
    Math.max(0, inv.totalAmount - inv.amountPaid).toFixed(2),
    inv.status,
    inv.reconciledBankRef ?? '',
  ]);

  const csvContent = [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
