"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type SolutionId = "erp" | "crm";

interface SubModule {
  id: string;
  label: string;
  headlineMetric: string;
  headlineDelta: string;
  headlineLabel: string;
  chartPoints: string;
  chartArea: string;
  bars: { label: string; value: string; pct: number; tag: string }[];
  floatingTop: { kicker: string; value: string; sub: string };
  floatingBottom: { title: string; meta: string };
}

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
  modules: SubModule[];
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
    consoleTitle: "SYSHUB // ERP COMMAND",
    modules: [
      {
        id: "finance",
        label: "Finance",
        headlineMetric: "99.8%",
        headlineDelta: "+14.2%",
        headlineLabel: "Automated ledger reconciliation",
        chartPoints: "0,58 38,48 76,52 114,34 152,38 190,20 228,24 266,10",
        chartArea: "0,58 38,48 76,52 114,34 152,38 190,20 228,24 266,10 266,72 0,72",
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
        chartPoints: "0,50 38,54 76,38 114,42 152,24 190,28 228,14 266,18",
        chartArea: "0,50 38,54 76,38 114,42 152,24 190,28 228,14 266,18 266,72 0,72",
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
        chartPoints: "0,62 38,44 76,46 114,28 152,30 190,16 228,19 266,8",
        chartArea: "0,62 38,44 76,46 114,28 152,30 190,16 228,19 266,8 266,72 0,72",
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
    consoleTitle: "SYSHUB // CRM PIPELINE",
    modules: [
      {
        id: "pipeline",
        label: "Pipeline",
        headlineMetric: "$840k",
        headlineDelta: "+38% win",
        headlineLabel: "Active qualified deal volume",
        chartPoints: "0,60 38,52 76,40 114,44 152,26 190,22 228,12 266,6",
        chartArea: "0,60 38,52 76,40 114,44 152,26 190,22 228,12 266,6 266,72 0,72",
        bars: [
          { label: "Discovery & Qualified", value: "$180k · 14", pct: 58, tag: "Stage 1" },
          { label: "Solution Proposal", value: "$240k · 9", pct: 78, tag: "Stage 2" },
          { label: "Negotiation & Closing", value: "$420k · 6", pct: 94, tag: "Hot" },
        ],
        floatingTop: { kicker: "Close Velocity", value: "+38%", sub: "Quarter-over-quarter" },
        floatingBottom: { title: "Enterprise Deal Moved -> Closing", meta: "Paystream · $115k ARR" },
      },
      {
        id: "scoring",
        label: "AI Scoring",
        headlineMetric: "94/100",
        headlineDelta: "High Intent",
        headlineLabel: "Top-tier buyer readiness index",
        chartPoints: "0,54 38,46 76,49 114,30 152,20 190,25 228,11 266,9",
        chartArea: "0,54 38,46 76,49 114,30 152,20 190,25 228,11 266,9 266,72 0,72",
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
        chartPoints: "0,56 38,42 76,36 114,32 152,22 190,18 228,14 266,7",
        chartArea: "0,56 38,42 76,36 114,32 152,22 190,18 228,14 266,7 266,72 0,72",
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
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const current = solutions[activeSolution];
  const currentModule = current.modules[activeModuleIdx] ?? current.modules[0];

  const handleSolutionSwitch = (id: SolutionId) => {
    setActiveSolution(id);
    setActiveModuleIdx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--sol-rx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--sol-ry", `${(x * 9).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--sol-rx", "2deg");
    el.style.setProperty("--sol-ry", "-6deg");
  };

  return (
    <section id="solutions" className="reveal py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Solutions</p>
          <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
            Enterprise <strong className="font-semibold">Command Platforms.</strong>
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
                onClick={() => handleSolutionSwitch(id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[#020c21] text-white shadow-[0_10px_24px_rgba(2,12,33,0.28)]"
                    : "text-[#4d5b77] hover:text-[#020c21]"
                }`}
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
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] px-6 py-3 text-xs font-semibold text-white shadow-[0_12px_28px_rgba(21,149,211,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(21,149,211,0.45)]"
            >
              <span>Explore {current.tabLabel}</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>

            <Link
              href="/contact"
              className="glass-surface inline-flex items-center justify-center rounded-full border border-[#1595d3]/25 px-6 py-3 text-xs font-semibold text-[#020c21] transition hover:border-[#1595d3] hover:text-[#1595d3]"
            >
              Scope a Custom Build
            </Link>
          </div>
        </div>

        {/* Right: 3D Tilting Spatial Command Console */}
        <div
          className="relative py-4 lg:col-span-7"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
        >
          {/* Ambient Cyan Stage Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1595d3]/25 blur-3xl sm:h-96 sm:w-96"
          />

          <div
            ref={stageRef}
            style={
              {
                "--sol-rx": "2deg",
                "--sol-ry": "-6deg",
                transform: "perspective(1400px) rotateX(var(--sol-rx)) rotateY(var(--sol-ry))",
                transformStyle: "preserve-3d",
              } as React.CSSProperties
            }
            className="relative mx-auto w-full max-w-[600px] transition-transform duration-300 ease-out"
          >
            {/* Floating Z-Layer 1: Top-Right KPI Pill */}
            <div
              style={{ transform: "translateZ(42px)" }}
              className="glass-strong float-card absolute -right-2 -top-5 z-20 hidden rounded-2xl border border-white/90 bg-white/90 px-4 py-3 shadow-[0_18px_40px_rgba(2,12,33,0.16)] sm:block"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#4d5b77]">
                  {currentModule.floatingTop.kicker}
                </p>
              </div>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-[#020c21]">
                {currentModule.floatingTop.value}
              </p>
              <p className="text-[10px] text-[#1595d3]">{currentModule.floatingTop.sub}</p>
            </div>

            {/* Main Dark-Obsidian Glass Console */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/25 bg-gradient-to-br from-[#020c21] via-[#071a38] to-[#0a2b56] p-5 text-white shadow-[0_32px_80px_rgba(2,12,33,0.42)] sm:p-7">
              {/* Subtle Architectural Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(125,211,252,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.16)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(circle_at_80%_15%,#000,transparent_75%)]"
              />

              {/* Top Console Chrome + Module Tabs */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#7dd3fc]">
                    {current.consoleTitle}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1" role="group" aria-label="Console module tabs">
                  {current.modules.map((mod, idx) => {
                    const active = idx === activeModuleIdx;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveModuleIdx(idx)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                          active
                            ? "bg-[#1595d3] text-white shadow-[0_4px_14px_rgba(21,149,211,0.5)]"
                            : "bg-white/8 text-white/70 hover:bg-white/15 hover:text-white"
                        }`}
                      >
                        {mod.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Console Body: Live Curve + Telemetry Bars */}
              <div className="relative z-10 mt-5 grid gap-5 sm:grid-cols-[0.95fr_1.05fr]">
                {/* Left Panel: Big Metric + SVG Sparkline */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                        Live Signal
                      </span>
                      <span className="rounded-full bg-[#38bdf8]/15 px-2 py-0.5 text-[10px] font-bold text-[#7dd3fc]">
                        {currentModule.headlineDelta}
                      </span>
                    </div>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {currentModule.headlineMetric}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-white/70">{currentModule.headlineLabel}</p>
                  </div>

                  {/* Animated Cyan Telemetry Curve */}
                  <div className="mt-4">
                    <svg viewBox="0 0 266 72" className="h-16 w-full overflow-visible" aria-hidden="true">
                      <defs>
                        <linearGradient id={`sol-grad-${current.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points={currentModule.chartArea}
                        fill={`url(#sol-grad-${current.id})`}
                      />
                      <polyline
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={currentModule.chartPoints}
                      />
                    </svg>
                  </div>
                </div>

                {/* Right Panel: Progress Bars */}
                <div className="flex flex-col justify-center space-y-3 rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-md">
                  {currentModule.bars.map((bar) => (
                    <div key={bar.label} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-medium text-white/90">{bar.label}</span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-semibold text-[#7dd3fc]">{bar.value}</span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/80">
                            {bar.tag}
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1595d3] to-[#7dd3fc] transition-all duration-500 ease-out"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Console Footer Strip */}
              <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-[11px] text-white/65">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  All nodes synchronized · TLS 1.3
                </span>
                <span className="text-[#7dd3fc]">Move cursor to inspect depth</span>
              </div>
            </div>

            {/* Floating Z-Layer 2: Bottom-Left Live Event Toast */}
            <div
              style={{ transform: "translateZ(34px)" }}
              className="glass-strong float-card-delayed mt-3 flex w-fit items-center gap-3 rounded-2xl border border-white/90 bg-white/92 px-4 py-2.5 shadow-[0_18px_40px_rgba(2,12,33,0.16)] sm:-mt-5 sm:ml-6"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1595d3]/15 text-[#1595d3]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#020c21]">{currentModule.floatingBottom.title}</p>
                <p className="text-[10px] text-[#4d5b77]">{currentModule.floatingBottom.meta}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
