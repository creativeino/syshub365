"use client";

import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";
import { useState } from "react";
import SolutionConsole, { type ConsoleModule } from "./SolutionConsole";

type SolutionId = "erp" | "crm";

interface SolutionConfig {
  id: SolutionId;
  num: string;
  tabLabel: string;
  kicker: string;
  title: string;
  desc: string;
  slug: string;
  highlights: string[];
  consoleTitle: string;
  modules: ConsoleModule[];
}

const solutions: Record<SolutionId, SolutionConfig> = {
  erp: {
    id: "erp",
    num: "01",
    tabLabel: "Enterprise ERP",
    kicker: "Unified Core Operations",
    title: "ERP Systems Built Around How Your Teams Actually Work.",
    desc: "Replace scattered spreadsheets with one real-time backbone connecting finance, multi-hub inventory, procurement, and role-based approvals.",
    slug: "erp-solutions",
    highlights: [
      "Multi-entity ledgers with automated reconciliation",
      "Live warehouse & transit telemetry across regions",
      "Custom role-based approval workflows in < 4 mins",
    ],
    consoleTitle: "SysHub ERP",
    modules: [
      {
        id: "finance",
        label: "Finance",
        headlineMetric: "99.8%",
        headlineDelta: "+14.2%",
        headlineLabel: "Automated ledger reconciliation",
        weeks: [87.4, 90.2, 89.1, 94.5, 93.3, 97, 96.1, 99.8],
        bars: [
          { label: "Multi-Entity Cashflow", value: "$1.84M", pct: 88, tag: "Synced" },
          { label: "Vendor Payables Cleared", value: "142 / 145", pct: 96, tag: "98%" },
          { label: "SOC-Ready Audit Trail", value: "Zero gaps", pct: 100, tag: "Locked" },
        ],
        floatingTop: { kicker: "Closing Speed", value: "3.4x Faster", sub: "Month-end close" },
        floatingBottom: { title: "PO #4829 Auto-Reconciled", meta: "Finance Hub · Just now" },
      },
      {
        id: "inventory",
        label: "Supply Chain",
        headlineMetric: "46.2k",
        headlineDelta: "99.4% SLA",
        headlineLabel: "Active SKUs tracked across hubs",
        weeks: [39.6, 38.9, 42, 41.2, 44.5, 43.8, 47.1, 46.2],
        bars: [
          { label: "Karachi Central Hub", value: "94% cap", pct: 94, tag: "Optimal" },
          { label: "Dubai Port Transit", value: "18 pallets", pct: 76, tag: "In-route" },
          { label: "Auto-Reorder Triggers", value: "12 active", pct: 64, tag: "Armed" },
        ],
        floatingTop: { kicker: "Stockouts Cut", value: "-81%", sub: "Predictive alerts" },
        floatingBottom: { title: "Container #KHI-92 Cleared", meta: "Customs API · 12s ago" },
      },
      {
        id: "approvals",
        label: "Approvals",
        headlineMetric: "< 4m",
        headlineDelta: "-68% wait",
        headlineLabel: "Median procurement sign-off",
        weeks: [11.4, 9.1, 9.5, 7.1, 7.3, 5.3, 5.7, 3.7],
        bars: [
          { label: "Tier-2 CapEx Sign-off", value: "3 pending", pct: 82, tag: "Review" },
          { label: "Payroll Batch #11", value: "Approved", pct: 100, tag: "Done" },
          { label: "Budget Guardrails", value: "Enforced", pct: 92, tag: "Active" },
        ],
        floatingTop: { kicker: "Policy Compliance", value: "100%", sub: "Role-gated" },
        floatingBottom: { title: "CFO Signature Verified", meta: "2FA Audit · 1m ago" },
      },
    ],
  },
  crm: {
    id: "crm",
    num: "02",
    tabLabel: "Revenue CRM",
    kicker: "Intelligent Revenue Engine",
    title: "Custom CRM Workflows That Close Deals Without Manual Busywork.",
    desc: "Give sales and success teams one shared cockpit with AI lead scoring, WhatsApp & email auto-logging, and zero-friction pipeline automation.",
    slug: "crm-solutions",
    highlights: [
      "Visual deal stages with real-time velocity alerts",
      "AI buyer-intent scoring from live touchpoints",
      "Native WhatsApp, email, and 1-click contract flows",
    ],
    consoleTitle: "SysHub CRM",
    modules: [
      {
        id: "pipeline",
        label: "Pipeline",
        headlineMetric: "$840k",
        headlineDelta: "+38% win",
        headlineLabel: "Active qualified deal volume",
        weeks: [455, 518, 606, 574, 701, 730, 797, 840],
        bars: [
          { label: "Discovery & Qualified", value: "$180k · 14", pct: 58, tag: "Stage 1" },
          { label: "Solution Proposal", value: "$240k · 9", pct: 78, tag: "Stage 2" },
          { label: "Negotiation & Closing", value: "$420k · 6", pct: 94, tag: "Hot" },
        ],
        floatingTop: { kicker: "Close Velocity", value: "+38%", sub: "Quarter-over-quarter" },
        floatingBottom: { title: "Enterprise deal moved to closing", meta: "Paystream · $115k ARR" },
      },
      {
        id: "scoring",
        label: "AI Scoring",
        headlineMetric: "94/100",
        headlineDelta: "High Intent",
        headlineLabel: "Top-tier buyer readiness index",
        weeks: [64, 70, 68, 81, 87, 84, 93, 94],
        bars: [
          { label: "Pricing & Docs Visits", value: "5 sessions", pct: 90, tag: "+28 pts" },
          { label: "Decision-Maker Thread", value: "CTO active", pct: 95, tag: "+36 pts" },
          { label: "Technical Brief Sent", value: "Opened 3x", pct: 86, tag: "+30 pts" },
        ],
        floatingTop: { kicker: "Lead Conversion", value: "2.7x", sub: "AI-prioritized" },
        floatingBottom: { title: "AI Next-Best-Action Ready", meta: "Send SLA pack · 94% fit" },
      },
      {
        id: "automation",
        label: "Automation",
        headlineMetric: "14 hrs",
        headlineDelta: "Saved / wk",
        headlineLabel: "Manual CRM entry eliminated per rep",
        weeks: [3, 6.2, 7.5, 8.4, 10.7, 11.6, 12.4, 14],
        bars: [
          { label: "WhatsApp & Email Sync", value: "Auto-logged", pct: 100, tag: "Live" },
          { label: "1-Click Proposal PDF", value: "Generated", pct: 88, tag: "Ready" },
          { label: "Renewal Playbooks", value: "30d trigger", pct: 92, tag: "Armed" },
        ],
        floatingTop: { kicker: "Response SLA", value: "< 12m", sub: "Zero dropped leads" },
        floatingBottom: { title: "WhatsApp Thread Synced to Deal", meta: "OmniStore · Auto-tagged" },
      },
    ],
  },
};

/** Spatial 3D command-console showcase for ERP & CRM Solutions. */
export default function SolutionsShowcase() {
  const [activeSolution, setActiveSolution] = useState<SolutionId>("erp");

  const current = solutions[activeSolution];

  return (
    <section id="solutions" className="reveal py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Solutions</p>
          <h2 className="mb-3 text-3xl font-medium tracking-tight text-[#020c21] sm:text-4xl">
            Enterprise <strong className="font-extrabold">Command Platforms.</strong>
          </h2>
          <p className="text-base leading-relaxed text-[#4d5b77]">
            Purpose-built ERP and CRM architectures engineered for real operational speed — inspect the live system
            layers below.
          </p>
        </div>

        {/* Solution Segmented Toggle */}
        <div
          role="tablist"
          aria-label="Choose enterprise solution"
          className="glass-surface inline-flex w-fit items-center gap-1.5 rounded-full border border-white/80 p-1.5"
        >
          {(["erp", "crm"] as SolutionId[]).map((id) => {
            const item = solutions[id];
            const active = activeSolution === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSolution(id)}
                className="hero-button hero-button-small inline-flex"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    active ? "bg-[#38bdf8]" : "bg-[#1595d3]/40"
                  }`}
                />
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Narrative & Outcomes */}
        <div key={current.id} className="phase-anim lg:col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#1595d3]">
            <span>{current.num}</span>
            <span>·</span>
            <span>{current.kicker}</span>
          </div>

          <h3 className="text-2xl font-bold leading-snug tracking-tight text-[#020c21] sm:text-3xl">
            {current.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#4d5b77] sm:text-base">{current.desc}</p>

          <ul className="mt-6 space-y-3">
            {current.highlights.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm text-[#231f20]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1595d3]/12 text-[#1595d3] ring-1 ring-inset ring-[#1595d3]/25">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="leading-relaxed">{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${current.slug}`}
              className="hero-button inline-flex"
            >
              <ButtonLabel><span>Explore {current.tabLabel}</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                &rarr;
              </span></ButtonLabel>
            </Link>

            <Link
              href="/contact"
              className="hero-button inline-flex"
            >
              <ButtonLabel>Scope a Custom Build</ButtonLabel>
            </Link>
          </div>
        </div>

        <SolutionConsole
          key={`console-${current.id}`}
          title={current.consoleTitle}
          solution={current.id}
          modules={current.modules}
        />
      </div>
    </section>
  );
}
