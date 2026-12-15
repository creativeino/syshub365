"use client";

import { useState } from "react";

interface ProcessPhase {
  phase: string;
  num: string;
  time: string;
  title: string;
  desc: string;
  deliverables: string[];
  outcome: string;
}

const processByService: Record<string, ProcessPhase[]> = {
  "Enterprise Web": [
    {
      phase: "Phase 01",
      num: "01",
      time: "1 week",
      title: "Discovery & Architecture",
      desc: "We dive deep into your business logic, user flows, and technical constraints to define the optimal stack and map out a scalable, future-proof web architecture.",
      deliverables: [
        "Technical requirements, scope & risk blueprint",
        "System architecture, API contracts & database schema",
        "Interactive wireframes & milestone delivery roadmap",
        "Infrastructure & security compliance planning",
      ],
      outcome: "Clear technical blueprint with zero guesswork before a single line of production code is written.",
    },
    {
      phase: "Phase 02",
      num: "02",
      time: "1-2 weeks",
      title: "Agile Development",
      desc: "Our engineers build your web platform in focused, iterative sprints — delivering working features every week with full transparency over the product roadmap.",
      deliverables: [
        "Modular, type-safe frontend & backend implementation",
        "Weekly sprint demos & live staging environment",
        "Automated CI checks, linting & peer code reviews",
        "Third-party API, auth & payment integrations",
      ],
      outcome: "Production-grade codebase shipped incrementally with continuous stakeholder feedback.",
    },
    {
      phase: "Phase 03",
      num: "03",
      time: "2-6 weeks",
      title: "Quality Assurance",
      desc: "Rigorous automated and manual testing guarantees a fast, resilient, and bug-free experience across every browser, screen size, and edge case.",
      deliverables: [
        "End-to-end, integration & cross-browser testing",
        "Core Web Vitals, caching & load performance tuning",
        "OWASP security audit & WCAG accessibility checks",
        "User acceptance testing (UAT) & bug-bash sign-off",
      ],
      outcome: "Verified reliability, sub-second responsiveness, and launch-ready stability.",
    },
    {
      phase: "Phase 04",
      num: "04",
      time: "Ongoing",
      title: "Deployment & Scaling",
      desc: "We deploy through modern CI/CD pipelines with zero-downtime releases, real-time observability, and proactive scaling as your traffic grows.",
      deliverables: [
        "Zero-downtime production rollout & DNS/SSL setup",
        "24/7 uptime, error tracking & telemetry dashboards",
        "Automated backups, failover & CDN edge caching",
        "Post-launch optimization & continuous feature scaling",
      ],
      outcome: "A resilient live product built to handle growth without operational bottlenecks.",
    },
  ],
  "AI Integration": [
    {
      phase: "Phase 01",
      num: "01",
      time: "1 week",
      title: "AI Audit & Data Mapping",
      desc: "We evaluate your workflows, data sources, and compliance boundaries to identify high-ROI automation opportunities and select the right LLM or ML models.",
      deliverables: [
        "Use-case feasibility & ROI assessment",
        "Data pipeline, vector store & privacy audit",
        "Model selection & latency/cost benchmarking",
        "Guardrails & human-in-the-loop architecture",
      ],
      outcome: "A grounded AI strategy focused on measurable business impact, not hype.",
    },
    {
      phase: "Phase 02",
      num: "02",
      time: "1-2 weeks",
      title: "RAG & Agent Engineering",
      desc: "We build custom retrieval pipelines, tool-calling agents, and prompt workflows tightly integrated with your existing APIs, CRMs, and knowledge bases.",
      deliverables: [
        "Document ingestion, chunking & semantic search",
        "Structured-output agents & function calling",
        "Streaming UI responses & citation grounding",
        "Fallback routing & rate-limit resilience",
      ],
      outcome: "Accurate, context-aware AI features that act reliably on your live business data.",
    },
    {
      phase: "Phase 03",
      num: "03",
      time: "1-2 weeks",
      title: "Eval & Safety Testing",
      desc: "Every AI workflow is stress-tested against golden datasets, adversarial prompts, and edge cases to prevent hallucinations and enforce strict safety.",
      deliverables: [
        "Automated accuracy & hallucination eval suites",
        "Prompt-injection & PII redaction testing",
        "Latency, token cost & throughput profiling",
        "Stakeholder review on real-world test cases",
      ],
      outcome: "Predictable, auditable AI behavior ready for enterprise production traffic.",
    },
    {
      phase: "Phase 04",
      num: "04",
      time: "Ongoing",
      title: "Monitoring & Fine-Tuning",
      desc: "Post-launch, we track real-user feedback, token economics, and model drift — continuously refining prompts and upgrading models as capabilities evolve.",
      deliverables: [
        "Live trace logging & quality scorecards",
        "Cost-per-query optimization & caching",
        "Feedback-driven prompt & retrieval tuning",
        "Seamless model version upgrades",
      ],
      outcome: "An AI system that gets smarter, faster, and more cost-efficient over time.",
    },
  ],
  "Mobile Apps": [
    {
      phase: "Phase 01",
      num: "01",
      time: "1 week",
      title: "Product & Device Strategy",
      desc: "We map out native iOS/Android user journeys, offline requirements, and hardware integrations to architect a smooth cross-platform mobile experience.",
      deliverables: [
        "iOS & Android feature parity & UX flows",
        "Offline-first sync & local storage architecture",
        "Push notification, biometrics & deep-link plan",
        "App Store & Play Store compliance checklist",
      ],
      outcome: "A mobile architecture engineered for 60fps responsiveness on real devices.",
    },
    {
      phase: "Phase 02",
      num: "02",
      time: "2-4 weeks",
      title: "Native-Feel Development",
      desc: "We craft fluid gestures, native navigation, and clean state management — shipping weekly TestFlight and internal Android builds for hands-on testing.",
      deliverables: [
        "Responsive screens & gesture-driven animations",
        "Secure auth, biometrics & payment SDKs",
        "Weekly TestFlight & Firebase App Distribution builds",
        "Background sync & real-time WebSocket updates",
      ],
      outcome: "Tactile, reliable mobile builds you can test on your own phone every week.",
    },
    {
      phase: "Phase 03",
      num: "03",
      time: "1-2 weeks",
      title: "Device Lab & QA",
      desc: "We test across physical iOS and Android devices, low-bandwidth networks, and battery conditions to eliminate crashes before public release.",
      deliverables: [
        "Physical device matrix testing (iOS & Android)",
        "Memory, battery & cold-start profiling",
        "Offline/flaky network recovery verification",
        "Crashlytics & analytics event validation",
      ],
      outcome: "Crash-free mobile releases that feel fast even on older hardware.",
    },
    {
      phase: "Phase 04",
      num: "04",
      time: "Ongoing",
      title: "Store Launch & OTA Updates",
      desc: "We handle App Store and Google Play submissions, monitor crash-free sessions, and ship instant over-the-air updates without waiting on store reviews.",
      deliverables: [
        "App Store & Play Store review management",
        "OTA hotfix & feature flag rollouts",
        "Crash-free session & retention monitoring",
        "OS version updates & ongoing feature sprints",
      ],
      outcome: "Smooth store approvals and effortless post-launch iteration.",
    },
  ],
  "UI/UX Design": [
    {
      phase: "Phase 01",
      num: "01",
      time: "1 week",
      title: "UX Research & Flows",
      desc: "We audit your existing product, interview stakeholders, and map every user journey to remove friction and clarify the core value proposition.",
      deliverables: [
        "Heuristic UX audit & competitor benchmark",
        "User personas & end-to-end task flows",
        "Information architecture & sitemap",
        "Low-fidelity wireframes for rapid alignment",
      ],
      outcome: "Crystal-clear user flows validated before visual styling begins.",
    },
    {
      phase: "Phase 02",
      num: "02",
      time: "1-2 weeks",
      title: "Visual Direction & UI",
      desc: "We craft a distinctive, conversion-focused visual language — combining typography, color, motion, and micro-interactions tailored to your brand.",
      deliverables: [
        "High-fidelity responsive desktop & mobile screens",
        "Interactive Figma prototypes for user testing",
        "Custom iconography, illustrations & motion specs",
        "Dark/light & state-variant explorations",
      ],
      outcome: "A cohesive, memorable interface that builds instant trust with users.",
    },
    {
      phase: "Phase 03",
      num: "03",
      time: "1 week",
      title: "Design System & Handoff",
      desc: "We organize every component, token, and responsive rule into a scalable design system so developers can build pixel-accurately without guesswork.",
      deliverables: [
        "Reusable Figma component library & variants",
        "Design tokens (colors, spacing, type, shadows)",
        "WCAG contrast & accessibility annotations",
        "Developer-ready specs & asset exports",
      ],
      outcome: "A living design system that speeds up engineering by 2x.",
    },
    {
      phase: "Phase 04",
      num: "04",
      time: "Ongoing",
      title: "Design QA & Iteration",
      desc: "We partner with engineers during implementation for pixel-level QA and use real-world analytics to refine conversion and usability.",
      deliverables: [
        "Live staging design-to-code QA reviews",
        "Heatmap & funnel drop-off analysis",
        "A/B test variants for key conversion flows",
        "Continuous design system expansion",
      ],
      outcome: "A polished live product that continuously improves key user metrics.",
    },
  ],
};

const phaseIcons = [
  <g key="0">
    <path d="M12 2 2 7l10 5 10-5Z" />
    <path d="m2 17 10 5 10-5" />
    <path d="m2 12 10 5 10-5" />
  </g>,
  <g key="1">
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
    <path d="M14 4 10 20" />
  </g>,
  <g key="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </g>,
  <g key="3">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </g>,
];

/** Interactive 3D isometric stacked phase deck paired with deliverable breakdown. */
export default function ProcessShowcase() {
  const [activeProcess, setActiveProcess] = useState("Enterprise Web");
  const [activePhase, setActivePhase] = useState(0);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

  const phases = processByService[activeProcess] ?? processByService["Enterprise Web"];
  const currentIdx = activePhase;
  const currentStep = phases[currentIdx] ?? phases[0];

  return (
    <section id="process" className="reveal overflow-x-clip py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
            Process &amp; Methodology
          </p>
          <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
            How We Execute <strong className="font-semibold">Every Build.</strong>
          </h2>
          <p className="text-base leading-relaxed text-[#4d5b77]">
            Pick a service to see the exact phases we run, from discovery to launch.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["Enterprise Web", "AI Integration", "Mobile Apps", "UI/UX Design"].map((svc) => (
            <button
              key={svc}
              type="button"
              onClick={() => {
                setActiveProcess(svc);
                setActivePhase(0);
              }}
              className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeProcess === svc
                  ? "bg-[#020c21] text-white shadow-[0_8px_20px_rgba(2,12,33,0.22)]"
                  : "glass-surface text-[#231f20] hover:border-[#1595d3]/50 hover:text-[#1595d3]"
              }`}
            >
              {svc}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        {/* 3D Isometric Stack */}
        <div className="relative flex min-h-[360px] scale-[0.78] items-center justify-center py-10 [perspective:1400px] sm:min-h-[480px] sm:scale-100">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[repeating-radial-gradient(circle,#1595d32b_0_1px,transparent_2px_18px)] [transform:rotateX(54deg)_scale(1.3)]"
          />
          <div
            aria-hidden="true"
            className="iso-pulse-glow pointer-events-none absolute h-40 w-40 translate-x-24 -translate-y-20 rounded-full bg-[#7dd3fc]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 h-10 w-64 rounded-[100%] bg-[#020c21]/15 blur-2xl sm:w-80"
          />
          <div className="relative h-[260px] w-[310px] [transform-style:preserve-3d] [transform:rotateX(52deg)_rotateZ(-36deg)] sm:h-[310px] sm:w-[390px]">
            {phases.map((step, idx) => {
              const isActive = idx === currentIdx;
              const isHovered = hoveredPhase === idx;
              const order = (idx - currentIdx + phases.length) % phases.length;
              const topZ = (phases.length - 1) * 34 + 18;
              const baseZ = topZ - order * 34;
              const liftZ = isHovered && !isActive ? baseZ + 10 : baseZ;
              const shiftX = -order * 11;
              return (
                <button
                  key={step.phase}
                  type="button"
                  onMouseEnter={() => setHoveredPhase(idx)}
                  onMouseLeave={() => setHoveredPhase(null)}
                  onClick={() => setActivePhase(idx)}
                  style={{
                    transform: `translateX(${shiftX}px) translateZ(${liftZ}px) scale(${isHovered ? 1.02 : 1})`,
                    zIndex: isActive ? phases.length + 10 : phases.length - order,
                  }}
                  className={`absolute inset-0 flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-6 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-7 ${
                    isHovered
                      ? "border-[#1595d3] bg-gradient-to-br from-[#020c21] via-[#0b2545] to-[#1595d3] text-white shadow-[-20px_26px_52px_rgba(21,149,211,0.42)]"
                      : isActive
                        ? "border-[#1595d3]/60 bg-gradient-to-br from-[#f4f9fd]/95 via-[#e6f3fb]/90 to-[#d5ecfa]/90 text-[#020c21] shadow-[-18px_24px_46px_rgba(21,149,211,0.22)] backdrop-blur-md ring-1 ring-[#1595d3]/25"
                        : "border-[#1595d3]/30 bg-gradient-to-br from-white/70 via-[#eaf4fb]/75 to-[#dceefa]/80 text-[#020c21] shadow-[-12px_16px_30px_rgba(28,52,92,0.12)] backdrop-blur-md"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#1595d3]/70 to-transparent transition-opacity duration-500 ${
                      isHovered || isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`iso-grid absolute inset-0 transition-opacity duration-500 ${
                      isHovered ? "opacity-30" : isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`iso-sheen absolute inset-0 rounded-3xl transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-2xl transition-all duration-500 ${
                      isHovered ? "bg-[#7dd3fc]/30" : isActive ? "bg-[#1595d3]/25" : "bg-[#1595d3]/10"
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest ${
                        isHovered ? "text-[#7dd3fc]" : "text-[#1595d3]"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-lg ring-1 transition-all duration-300 ${
                          isHovered ? "bg-white/15 ring-white/25" : "bg-[#1595d3]/12 ring-[#1595d3]/20"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                            isHovered
                              ? "bg-white"
                              : idx <= currentIdx
                                ? "bg-[#1595d3]"
                                : "bg-[#1595d3]/35"
                          }`}
                        />
                      </span>
                      {step.phase}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        isHovered ? "bg-white/15 text-white" : "bg-[#1595d3]/10 text-[#1595d3]"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {step.time}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span
                        className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-500 ${
                          isHovered
                            ? "border-white/25 bg-white/12 text-white shadow-[0_8px_20px_rgba(2,12,33,0.25)]"
                            : isActive
                              ? "border-[#1595d3]/25 bg-white/70 text-[#1595d3] shadow-[0_8px_18px_rgba(21,149,211,0.18)]"
                              : "border-[#1595d3]/15 bg-white/40 text-[#1595d3]/75"
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                          aria-hidden="true"
                        >
                          {phaseIcons[idx]}
                        </svg>
                      </span>
                      <h3 className={`text-lg font-bold tracking-tight sm:text-xl ${isHovered ? "text-white" : "text-[#020c21]"}`}>
                        {step.title}
                      </h3>
                      <p className={`mt-1 text-xs ${isHovered ? "text-white/75" : "text-[#4d5b77]"}`}>{activeProcess}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none text-5xl font-black leading-none tracking-tighter transition-all duration-500 ${
                        isHovered
                          ? "bg-gradient-to-br from-white/35 via-white/15 to-transparent bg-clip-text text-transparent"
                          : isActive
                            ? "bg-gradient-to-br from-[#1595d3]/30 via-[#1595d3]/12 to-transparent bg-clip-text text-transparent"
                            : "text-[#020c21]/10"
                      }`}
                    >
                      {step.num}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Phase Details */}
        <div className="flex flex-col justify-center">
          <div key={`${activeProcess}-${activePhase}`} className="phase-anim">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1595d3]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#1595d3]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1595d3] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#1595d3]" />
                </span>
                {currentStep.phase}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#4d5b77]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="h-3 w-3"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {currentStep.time}
              </span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[#020c21] sm:text-3xl">{currentStep.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5b77] sm:text-base">{currentStep.desc}</p>

            <ul className="mt-6 space-y-3">
              {currentStep.deliverables.map((item, i) => (
                <li
                  key={item}
                  style={{ animationDelay: `${120 + i * 70}ms` }}
                  className="phase-anim flex items-start gap-3 text-sm text-[#231f20]"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1595d3]/10 text-[#1595d3] ring-1 ring-inset ring-[#1595d3]/20">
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
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-l-2 border-[#1595d3] pl-4 text-xs font-medium leading-relaxed text-[#4d5b77] sm:text-sm">
              <span className="font-semibold text-[#020c21]">Outcome: </span>
              {currentStep.outcome}
            </p>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActivePhase((prev) => (prev - 1 + phases.length) % phases.length)}
                className="group glass-surface inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-xs font-semibold text-[#231f20] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3]/60 hover:text-[#1595d3] hover:shadow-[0_10px_24px_rgba(21,149,211,0.16)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Previous
              </button>

              <button
                type="button"
                onClick={() => setActivePhase((prev) => (prev + 1) % phases.length)}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(21,149,211,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(21,149,211,0.4)]"
              >
                Next
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <span className="ml-auto text-xs font-semibold tracking-wider text-[#4d5b77]">
                {currentStep.num} / 0{phases.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
