export type AppSection =
  | 'prototype'
  | 'users'
  | 'features'
  | 'workflow'
  | 'evaluation'
  | 'full-dossier';

export type PrototypeTab = 'input' | 'output' | 'report';

export type InvoiceStatus = 'Paid' | 'Sent' | 'Overdue' | 'Draft';

export interface CustomerRecord {
  id: string;
  name: string;
  gstin: string;
  state: string;
  email: string;
  creditDays: number;
}

export interface CatalogItem {
  sku: string;
  name: string;
  hsn: string;
  unit: string;
  defaultRate: number;
  gstRate: 5 | 12 | 18 | 28;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  hsn: string;
  quantity: number;
  rate: number;
  gstRate: 5 | 12 | 18 | 28;
  discountPercent: number;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerGstin: string;
  placeOfSupply: string;
  issueDate: string;
  dueDate: string;
  terms: string;
  items: InvoiceLineItem[];
  subtotal: number;
  discountTotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalAmount: number;
  amountPaid: number;
  status: InvoiceStatus;
  reconciledBankRef?: string;
  notes?: string;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  vendor: string;
  category: string;
  amount: number;
  inputGstCredit: number;
  paymentMode: string;
}

export interface PersonaProfile {
  id: string;
  roleType: 'Primary Persona' | 'Secondary Persona' | 'Operational Persona';
  name: string;
  title: string;
  ageAndLocation: string;
  businessContext: string;
  avatarPath: string;
  initials: string;
  goals: string[];
  painPoints: string[];
  keyRequirement: string;
}

export interface RequirementRow {
  id: string;
  category: 'Functional' | 'Non-Functional';
  area: string;
  requirement: string;
  linkedPersona: string;
  acceptanceMetric: string;
}

export interface ZohoParityFeature {
  index: string;
  title: string;
  zohoModule: string;
  howZohoWorks: string;
  whyCritical: string;
  mechanismToOutcome: {
    userGoal: string;
    interfaceMechanism: string;
    measurableBenefit: string;
  };
  screenshotPlaceholder: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  stageLabel: string;
  actor: 'User Action' | 'System Engine' | 'Decision Gate' | 'Report Output';
  title: string;
  description: string;
  dataArtifact: string;
}

export interface ScreenSpecRow {
  screen: 'Input Screen' | 'Output / Processing Screen' | 'Analytics / Report Screen';
  elementName: string;
  controlType: string;
  validationOrRule: string;
  dataDisplayedOrCaptured: string;
}

export interface CompetitiveComparisonRow {
  dimension: string;
  ledgerPulse: string;
  zohoBooks: string;
  tallyPrime: string;
  spreadsheets: string;
}

export interface PrototypeLimitation {
  id: string;
  dimension: 'Technical' | 'Operational' | 'Scalability' | 'Compliance';
  title: string;
  criticalEvaluation: string;
  v2Mitigation: string;
}
