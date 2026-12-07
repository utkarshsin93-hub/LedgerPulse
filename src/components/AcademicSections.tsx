import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  BUSINESS_REQUIREMENTS,
  COMPETITIVE_MATRIX,
  MERMAID_WORKFLOW_CODE,
  PROTOTYPE_LIMITATIONS,
  USER_PERSONAS,
  VENTURE_PROFILE,
  WORKFLOW_STEPS,
  ZOHO_PARITY_FEATURES,
} from '../data/assignmentData';
import { PersonaProfile } from '../types/prototype';

const PersonaAvatar: React.FC<{ persona: PersonaProfile }> = ({ persona }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="w-16 h-16 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-bold text-slate-700 shrink-0">
        {persona.initials}
      </div>
    );
  }

  return (
    <img
      src={persona.avatarPath}
      alt={`${persona.name} — ${persona.title}`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0 bg-slate-100"
    />
  );
};

/* ============================================================================
 * SECTION 3(a): TARGET USERS AND BUSINESS REQUIREMENTS
 * ============================================================================ */
export const UsersAndRequirementsSection: React.FC = () => {
  const [reqFilter, setReqFilter] = useState<'All' | 'Functional' | 'Non-Functional'>('All');

  const filteredReqs = BUSINESS_REQUIREMENTS.filter(
    (r) => reqFilter === 'All' || r.category === reqFilter
  );

  return (
    <section className="space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500">
          Section 3(a) · 1 Mark · Bloom&apos;s L4 — Analyze
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance">
          Target Users and Business Requirements
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
          {VENTURE_PROFILE.description} Below is an analytical decomposition of three distinct user
          personas whose operational friction translates directly into testable functional and
          non-functional requirements.
        </p>
      </div>

      {/* 3 Persona Profiles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {USER_PERSONAS.map((persona) => (
          <article
            key={persona.id}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <PersonaAvatar persona={persona} />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-blue-700">{persona.roleType}</div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">{persona.name}</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{persona.title}</p>
                </div>
              </div>

              <div className="text-xs text-slate-500 pb-3 border-b border-slate-100">
                {persona.ageAndLocation}
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{persona.businessContext}</p>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-900">Primary Objectives</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                  {persona.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-900">Analyzed Pain Points</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                  {persona.painPoints.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500">Translated Requirement</div>
              <p className="text-xs font-medium text-slate-900 mt-1 leading-relaxed">
                {persona.keyRequirement}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Functional & Non-Functional Requirements Matrix */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Functional &amp; Non-Functional Requirements Specification
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Traceable mapping from persona pain points to measurable engineering acceptance criteria.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['All', 'Functional', 'Non-Functional'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setReqFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  reqFilter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <th className="py-3 px-4 font-semibold w-24">ID</th>
                <th className="py-3 px-4 font-semibold w-36">Type</th>
                <th className="py-3 px-4 font-semibold w-48">Capability Area</th>
                <th className="py-3 px-4 font-semibold">Requirement Specification</th>
                <th className="py-3 px-4 font-semibold w-44">Linked Persona</th>
                <th className="py-3 px-4 font-semibold w-64">Acceptance Metric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReqs.map((req) => (
                <tr key={req.id} className="align-top hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                    {req.id}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                    {req.category}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{req.area}</td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{req.requirement}</td>
                  <td className="py-3.5 px-4 text-slate-600">{req.linkedPersona}</td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                    {req.acceptanceMetric}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
 * SECTION 3(b): FIVE FUNCTIONALITIES TO BE REPLICATED FROM ZOHO BOOKS
 * ============================================================================ */
export const ZohoParityFeaturesSection: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => {
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const handleCopyPlaceholder = (idx: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedIdx(idx);
    onNotify(`Copied screenshot placeholder instruction #${idx}.`);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  return (
    <section className="space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500">
          Section 3(b) · 2 Marks · Bloom&apos;s L4 — Analyze · Reference Benchmark: Zoho Books
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance">
          Five Core Functionalities Replicated from Zoho Books
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
          Benchmarking Zoho Books&apos; highest-leverage SME workflows isolates the 20% of accounting
          capabilities that drive 80% of daily billing velocity, receivables discipline, and GST
          compliance. Each feature below includes exact instructions for capturing reference
          screenshots from a Zoho Books demo account.
        </p>
      </div>

      <div className="space-y-5">
        {ZOHO_PARITY_FEATURES.map((feat) => (
          <article
            key={feat.index}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {feat.index}. {feat.title}
              </h3>
              <span className="text-xs font-mono text-slate-500">{feat.zohoModule}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-xs font-semibold text-slate-900">
                  How It Works in Zoho Books
                </h4>
                <p className="text-slate-600 mt-1.5 leading-relaxed">{feat.howZohoWorks}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-900">
                  Strategic Criticality for LedgerPulse
                </h4>
                <p className="text-slate-600 mt-1.5 leading-relaxed">{feat.whyCritical}</p>
              </div>
            </div>

            {/* Mechanism-to-Outcome Chain */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
              <div>
                <div className="font-semibold text-slate-500">User Goal</div>
                <p className="text-slate-800 mt-1 leading-relaxed">
                  {feat.mechanismToOutcome.userGoal}
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-500">Replicated Interface Mechanism</div>
                <p className="text-slate-800 mt-1 leading-relaxed">
                  {feat.mechanismToOutcome.interfaceMechanism}
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-500">Measurable Venture Benefit</div>
                <p className="text-emerald-800 font-medium mt-1 leading-relaxed">
                  {feat.mechanismToOutcome.measurableBenefit}
                </p>
              </div>
            </div>

            {/* Reference Screenshot Capture Instruction */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-700 font-mono leading-relaxed flex-1 min-w-[240px]">
                {feat.screenshotPlaceholder}
              </div>
              <button
                type="button"
                onClick={() => handleCopyPlaceholder(feat.index, feat.screenshotPlaceholder)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedIdx === feat.index ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Caption
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

/* ============================================================================
 * SECTION 3(c): WORKFLOW DIAGRAM — SEQUENCE OF OPERATIONS
 * ============================================================================ */
export const WorkflowDiagramSection: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => {
  const [activeStepId, setActiveStepId] = useState<string>('wf-2');
  const [copiedMermaid, setCopiedMermaid] = useState(false);

  const handleCopyMermaid = () => {
    navigator.clipboard?.writeText(MERMAID_WORKFLOW_CODE).catch(() => {});
    setCopiedMermaid(true);
    onNotify('Copied Mermaid.js flowchart source to clipboard.');
    setTimeout(() => setCopiedMermaid(false), 1800);
  };

  return (
    <section className="space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500">
          Section 3(c) · 1.5 Marks · Bloom&apos;s L6 — Create
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance">
          Workflow Diagram — End-to-End Sequence of Operations
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
          Interactive operational architecture mapping every user action, automated GST validation
          gate, payment reconciliation loop, and statutory report output. Click any stage in the
          diagram to highlight its data artifact below, or copy the Mermaid.js source block directly
          for external rendering.
        </p>
      </div>

      {/* Interactive Visual Flowchart Canvas (SVG + Structured Nodes) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Visual Operational Flowchart (Interactive)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any node to inspect actor responsibility and system output artifact.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span>Blue: User Input</span>
            <span aria-hidden="true">·</span>
            <span>Amber: Decision Gate</span>
            <span aria-hidden="true">·</span>
            <span>Slate: System Engine</span>
            <span aria-hidden="true">·</span>
            <span>Emerald: Report Output</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[820px] grid grid-cols-7 gap-3 items-stretch pt-2">
            {WORKFLOW_STEPS.map((step, index) => {
              const isSelected = activeStepId === step.id;
              const topAccent =
                step.actor === 'User Action'
                  ? 'border-blue-600 bg-blue-50/40'
                  : step.actor === 'Decision Gate'
                    ? 'border-amber-500 bg-amber-50/40'
                    : step.actor === 'Report Output'
                      ? 'border-emerald-600 bg-emerald-50/40'
                      : 'border-slate-700 bg-slate-50';

              return (
                <div key={step.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    className={`flex-1 h-full text-left p-3.5 rounded-lg border transition-all flex flex-col justify-between ${
                      isSelected
                        ? `${topAccent} ring-2 ring-blue-600/25`
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                        <span>0{step.stepNumber}</span>
                        <span>{step.actor === 'Decision Gate' ? 'Gate' : 'Step'}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 mt-2 leading-snug">
                        {step.stageLabel}
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-3 leading-snug">
                      {step.actor}
                    </div>
                  </button>
                  {index < WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlighted Step Inspector */}
        {(() => {
          const active = WORKFLOW_STEPS.find((s) => s.id === activeStepId) ?? WORKFLOW_STEPS[0];
          return (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-slate-500">
                  Stage 0{active.stepNumber} · {active.actor}
                </div>
                <div className="text-sm font-bold text-slate-900">{active.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  {active.description}
                </p>
              </div>
              <div className="md:text-right shrink-0">
                <div className="text-[11px] text-slate-500">Generated Data Artifact</div>
                <div className="text-xs font-mono font-semibold text-slate-900 mt-0.5">
                  {active.dataArtifact}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Step-by-Step Operational Walkthrough Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <th className="py-3 px-4 font-semibold w-16">Step</th>
              <th className="py-3 px-4 font-semibold w-36">Actor / Layer</th>
              <th className="py-3 px-4 font-semibold w-56">Operation Title</th>
              <th className="py-3 px-4 font-semibold">Sequence Walkthrough</th>
              <th className="py-3 px-4 font-semibold w-52">Output Artifact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {WORKFLOW_STEPS.map((step) => (
              <tr
                key={step.id}
                onClick={() => setActiveStepId(step.id)}
                className={`cursor-pointer transition-colors align-top ${
                  activeStepId === step.id ? 'bg-blue-50/50' : 'hover:bg-slate-50/70'
                }`}
              >
                <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                  0{step.stepNumber}
                </td>
                <td className="py-3.5 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                  {step.actor}
                </td>
                <td className="py-3.5 px-4 font-semibold text-slate-900">{step.title}</td>
                <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{step.description}</td>
                <td className="py-3.5 px-4 font-mono text-xs text-slate-700">
                  {step.dataArtifact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Copyable Mermaid.js Source Block */}
      <div className="bg-slate-900 text-slate-100 rounded-xl overflow-hidden border border-slate-800">
        <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-slate-300">
            Mermaid.js Flowchart Definition (Ready for Mermaid Live / Markdown Docs)
          </div>
          <button
            type="button"
            onClick={handleCopyMermaid}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {copiedMermaid ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Copied Code
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Mermaid Code
              </>
            )}
          </button>
        </div>
        <pre className="p-5 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
          <code>{MERMAID_WORKFLOW_CODE}</code>
        </pre>
      </div>
    </section>
  );
};

/* ============================================================================
 * SECTION 3(e): VALUE PROPOSITION AND EXPECTED LIMITATIONS
 * ============================================================================ */
export const EvaluationSection: React.FC = () => {
  return (
    <section className="space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500">
          Section 3(e) · 1 Mark · Bloom&apos;s L5 — Evaluate
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance">
          Unique Value Proposition and Prototype-Stage Limitations
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
          A critical MBA-level evaluation contrasting LedgerPulse&apos;s differentiated positioning
          against incumbent accounting solutions, paired with an objective risk assessment of
          technical, compliance, and scalability constraints at the pre-development prototype stage.
        </p>
      </div>

      {/* Unique Value Proposition Evaluation */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold text-blue-700">
            Unique Value Proposition (UVP) Assessment
          </div>
          <h3 className="text-xl font-bold text-slate-900 mt-1">
            Zero-Bloat GST &amp; Cash-Flow Clarity for Non-Accountant SME Owners
          </h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            While Zoho Books serves as the gold-standard multi-module cloud suite and TallyPrime
            dominates desktop bookkeeping, Indian micro and small enterprises (₹1 Cr – ₹15 Cr
            turnover) frequently suffer from feature overwhelm, steep pricing tiers, or desktop
            lock-in. LedgerPulse captures the high-frequency 80/20 workflow—sub-minute GST
            invoicing, automated CGST/IGST routing, instant bank-ref matching, and live ITC-offset
            tax visibility—at a fraction of enterprise complexity.
          </p>
        </div>

        {/* Competitive Benchmark Matrix */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <th className="py-3 px-4 font-semibold w-44">Evaluation Dimension</th>
                <th className="py-3 px-4 font-semibold text-blue-800 bg-blue-50/40">
                  LedgerPulse (Proposed)
                </th>
                <th className="py-3 px-4 font-semibold">Zoho Books (Benchmark)</th>
                <th className="py-3 px-4 font-semibold">TallyPrime</th>
                <th className="py-3 px-4 font-semibold">Manual Spreadsheets</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPETITIVE_MATRIX.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.dimension}</td>
                  <td className="py-3.5 px-4 text-slate-900 font-medium bg-blue-50/20 leading-relaxed">
                    {row.ledgerPulse}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{row.zohoBooks}</td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{row.tallyPrime}</td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                    {row.spreadsheets}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Critical Evaluation of 4 Prototype Limitations */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Critical Evaluation of Expected Initial Prototype Limitations
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Four realistic architectural and operational constraints acknowledged prior to full MVP
            engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROTOTYPE_LIMITATIONS.map((lim, idx) => (
            <article
              key={lim.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-500">
                  0{idx + 1} · {lim.dimension} Constraint
                </div>
                <h4 className="text-base font-bold text-slate-900">{lim.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lim.criticalEvaluation}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500">
                  Planned MVP Phase 2 Mitigation
                </div>
                <p className="text-xs text-slate-800 font-medium mt-1 leading-relaxed">
                  {lim.v2Mitigation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
