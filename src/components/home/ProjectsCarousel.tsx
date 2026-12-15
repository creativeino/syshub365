"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ProjectItem {
  title: string;
  category: string;
  metric: string;
  desc: string;
  image: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tech: string[];
  impactStats: { label: string; value: string }[];
}

const projects: ProjectItem[] = [
  {
    title: "InsTranz",
    category: "Luxury Logistics",
    metric: "4.2x Faster Routing",
    desc: "A logistics platform that uses AI to plan air and sea routes for sensitive shipments.",
    image: "/projects/InsTranz.webp",
    challenge:
      "A luxury logistics operator needed sub-hour routing decisions across 40 countries while keeping white-glove service standards.",
    solution:
      "We built an AI routing engine on a low-latency event backbone, with a dispatch console that surfaces the single best route per consignment.",
    deliverables: ["AI Routing Engine", "Dispatch Console", "Carrier API"],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    impactStats: [
      { label: "Routing speed", value: "4.2x" },
      { label: "Countries live", value: "40" },
      { label: "On-time rate", value: "98.6%" },
    ],
  },
  {
    title: "VRlogic",
    category: "Enterprise VR Solutions",
    metric: "60 FPS Spatial UI",
    desc: "High-fidelity VR command interface platform for real-time monitoring of global operations and spatial computing.",
    image: "/projects/VRlogic.webp",
    challenge: "Operations teams needed to monitor thousands of live signals without drowning in dashboards.",
    solution:
      "A spatial command room where each data domain becomes a physical station, rendered at a locked 60 FPS on standalone headsets.",
    deliverables: ["Spatial UI Kit", "Realtime Data Bridge", "Operator Training Mode"],
    tech: ["WebXR", "Three.js", "WebSockets", "Rust"],
    impactStats: [
      { label: "Frame rate", value: "60 FPS" },
      { label: "Signals live", value: "12k" },
      { label: "Setup time", value: "-64%" },
    ],
  },
  {
    title: "NexusAI",
    category: "Enterprise AI Automation",
    metric: "Sub-1ms Latency",
    desc: "High-performance platform for deploying autonomous agent swarms and custom AI systems with sub-millisecond latency.",
    image: "/projects/NexusAI.webp",
    challenge: "Enterprise clients wanted autonomous agents but could not tolerate the latency of hosted inference.",
    solution:
      "An agent orchestration layer with local model routing, giving sub-millisecond tool calls and full audit trails.",
    deliverables: ["Agent Runtime", "Tool Registry", "Audit Console"],
    tech: ["Python", "gRPC", "Kubernetes", "Vector DB"],
    impactStats: [
      { label: "Tool latency", value: "<1ms" },
      { label: "Agents running", value: "300+" },
      { label: "Manual steps cut", value: "71%" },
    ],
  },
  {
    title: "Obvis AI Medical Intelligence",
    category: "AI & Healthcare",
    metric: "HIPAA-Ready AI",
    desc: "AI-powered medical intelligence platform transforming healthcare data into actionable insights.",
    image: "/projects/Obvis-AI-Medical-Intelligence.webp",
    challenge: "Clinicians were buried in unstructured records and needed compliant summarization at the point of care.",
    solution:
      "A HIPAA-compliant pipeline that extracts, de-identifies, and summarises patient history into a single clinical brief.",
    deliverables: ["Clinical Summariser", "De-identification Layer", "Clinician Portal"],
    tech: ["Python", "FastAPI", "PostgreSQL", "AWS"],
    impactStats: [
      { label: "Chart review time", value: "-58%" },
      { label: "Records parsed", value: "2.4M" },
      { label: "Compliance", value: "HIPAA" },
    ],
  },
  {
    title: "AlgoTrader",
    category: "Fintech & AI Trading",
    metric: "1.4ms Execution",
    desc: "Institutional-grade algorithmic trading terminal with real-time market telemetry, backtesting, and automated risk controls.",
    image: "/projects/algotrader.webp",
    challenge: "A proprietary desk needed institutional tooling without institutional licensing costs.",
    solution:
      "A trading terminal with streaming market data, vectorised backtests, and hard risk limits enforced server-side.",
    deliverables: ["Trading Terminal", "Backtest Engine", "Risk Gateway"],
    tech: ["TypeScript", "Rust", "ClickHouse", "WebSockets"],
    impactStats: [
      { label: "Execution", value: "1.4ms" },
      { label: "Strategies live", value: "24" },
      { label: "Max drawdown", value: "-4.1%" },
    ],
  },
  {
    title: "Adresta",
    category: "Luxury & Web3",
    metric: "100% Provenance",
    desc: "Swiss digital twin and blockchain provenance platform for luxury watchmaking, authenticating ownership and service history.",
    image: "/projects/adresta.webp",
    challenge: "Luxury watch owners had no trustworthy record of ownership or service history across dealers.",
    solution:
      "A digital twin per timepiece with on-chain provenance, verified service events, and a dealer-facing verification API.",
    deliverables: ["Digital Twin Registry", "Provenance Chain", "Dealer Verification API"],
    tech: ["Next.js", "Solidity", "The Graph", "IPFS"],
    impactStats: [
      { label: "Provenance", value: "100%" },
      { label: "Watches registered", value: "18k" },
      { label: "Dealer network", value: "120+" },
    ],
  },
  {
    title: "Cretronix",
    category: "Hardware & IoT",
    metric: "99.95% Uptime",
    desc: "Smart industrial IoT and embedded telemetry platform unifying firmware updates, device health, and predictive alerts.",
    image: "/projects/cretronix.webp",
    challenge: "Field devices were updated manually, and failures were discovered only after downtime.",
    solution: "An OTA firmware platform with staged rollouts, device health telemetry, and predictive failure alerts.",
    deliverables: ["OTA Firmware Service", "Device Health Console", "Predictive Alerts"],
    tech: ["React", "Go", "MQTT", "TimescaleDB"],
    impactStats: [
      { label: "Platform uptime", value: "99.95%" },
      { label: "Devices managed", value: "46k" },
      { label: "Downtime", value: "-82%" },
    ],
  },
  {
    title: "ExImport Hub",
    category: "Global Trade",
    metric: "3.5x Faster Customs",
    desc: "Cross-border B2B trade and automated freight documentation platform connecting verified exporters with global buyers.",
    image: "/projects/eximporthub.webp",
    challenge: "Exporters lost days to manual customs paperwork and unverified counterparties.",
    solution: "A verified trade network with auto-generated customs documentation and escrow-backed transactions.",
    deliverables: ["Trade Network", "Document Automation", "Escrow Engine"],
    tech: ["Next.js", "NestJS", "PostgreSQL", "Stripe"],
    impactStats: [
      { label: "Customs speed", value: "3.5x" },
      { label: "Trade corridors", value: "62" },
      { label: "Disputes", value: "-81%" },
    ],
  },
];

/** 3D coverflow featured projects carousel with quick grid overlay and accessible case study modal. */
export default function ProjectsCarousel() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const safeIndex = projects.length > 0 ? carouselIndex % projects.length : 0;
  const activeModalProject = selectedProjectIndex !== null ? projects[selectedProjectIndex] : null;

  useEffect(() => {
    if (isCarouselPaused || selectedProjectIndex !== null || showAllProjects) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => prev + 1);
    }, 3800);
    return () => clearInterval(timer);
  }, [isCarouselPaused, selectedProjectIndex, showAllProjects]);

  useEffect(() => {
    const isModalOpen = selectedProjectIndex !== null || showAllProjects;
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectIndex(null);
        setShowAllProjects(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProjectIndex, showAllProjects]);

  return (
    <section id="projects" className="reveal py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Work</p>
          <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
            Featured <strong className="font-semibold">Projects.</strong>
          </h2>
          <p className="text-base leading-relaxed text-[#4d5b77]">
            Scalable web applications, AI platforms, and enterprise ecosystems engineered for fintech, healthcare,
            e-commerce, and SaaS leaders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAllProjects(true)}
            className="glass-surface inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1595d3]/25 px-5 py-3 text-xs font-semibold text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
          >
            Quick Grid ({projects.length})
          </button>

          <Link
            href="/projects"
            className="group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/30 bg-white/75 px-7 py-3 text-sm font-semibold text-[#231f20] shadow-[0_8px_24px_rgba(21,149,211,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3] hover:text-white hover:shadow-[0_14px_34px_rgba(21,149,211,0.38)]"
          >
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-60 group-hover:w-60"
            />
            <span className="relative inline-flex h-5 items-center justify-center overflow-hidden">
              <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                View All Projects
              </span>
              <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                View All Projects
              </span>
            </span>
          </Link>
        </div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1595d3]/20 blur-3xl sm:h-96 sm:w-96"
        />
        <div
          className="relative mx-auto flex h-[430px] w-full items-center justify-center overflow-hidden sm:h-[450px]"
          style={{ perspective: "1200px" }}
        >
          {projects.map((proj, idx) => {
            const len = projects.length;
            let offset = idx - safeIndex;
            if (len > 2) {
              if (offset > len / 2) offset -= len;
              if (offset < -len / 2) offset += len;
            }
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            return (
              <div
                key={proj.title}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                onClick={() => {
                  if (isCenter) setSelectedProjectIndex(idx);
                  else setCarouselIndex(idx);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) setSelectedProjectIndex(idx);
                    else setCarouselIndex(idx);
                  }
                }}
                style={{
                  transform: `translateX(${offset * 54}%) scale(${
                    isCenter ? 1 : absOffset === 1 ? 0.85 : 0.72
                  }) rotateY(${offset * -8}deg)`,
                  zIndex: 30 - absOffset * 10,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.75 : 0.35,
                }}
                className={`group absolute w-[290px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none sm:w-[360px] ${
                  isCenter ? "" : "hover:opacity-90"
                }`}
              >
                <div
                  className={`glass-surface mask-inner-round flex h-full flex-col overflow-hidden border bg-white/85 backdrop-blur-xl ${
                    isCenter
                      ? "border-[#1595d3]/45 shadow-[0_28px_70px_rgba(21,149,211,0.22)]"
                      : "border-white/60 shadow-[0_14px_34px_rgba(28,52,92,0.12)]"
                  }`}
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 640px) 290px, 360px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-5">
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1595d3]">
                          {proj.category}
                        </span>
                        <span className="text-[11px] font-semibold text-[#231f20]">{proj.metric}</span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3] sm:text-xl">
                        {proj.title}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4d5b77]">{proj.desc}</p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {proj.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#231f20]/10 bg-white/60 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#4d5b77]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-surface absolute right-0 top-0 z-10 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 ease-out group-hover:scale-100"
                  />
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {projects.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div className="flex shrink-0 items-center gap-3">
              <span className="shrink-0 whitespace-nowrap text-xs font-semibold tabular-nums tracking-widest text-[#231f20]">
                {String(safeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-1.5">
                {projects.map((p, idx) => (
                  <button
                    key={p.title}
                    type="button"
                    aria-label={`Go to ${p.title}`}
                    aria-current={idx === safeIndex ? "true" : undefined}
                    onClick={() => setCarouselIndex(idx)}
                    className="group/dot -my-2 flex h-8 cursor-pointer items-center px-0.5"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        idx === safeIndex ? "w-8 bg-[#1595d3]" : "w-2 bg-[#231f20]/20 group-hover/dot:bg-[#1595d3]/50"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={isCarouselPaused ? "Resume auto-play" : "Pause auto-play"}
                onClick={() => setIsCarouselPaused((prev) => !prev)}
                className="glass-surface flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/60 px-3.5 text-[11px] font-semibold text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCarouselPaused ? "bg-[#4d5b77]" : "animate-pulse bg-[#1595d3]"
                  }`}
                />
                {isCarouselPaused ? "Paused" : "Auto"}
              </button>
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => setCarouselIndex((safeIndex - 1 + projects.length) % projects.length)}
                className="glass-surface flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/60 text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => setCarouselIndex((safeIndex + 1) % projects.length)}
                className="glass-surface flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/60 text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* All Projects Grid Overlay */}
      {showAllProjects && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Projects"
          className="fixed inset-0 z-50 overflow-y-auto bg-[#020c21]/70 p-4 backdrop-blur-md"
          onClick={() => setShowAllProjects(false)}
        >
          <div
            className="mx-auto my-6 w-full max-w-6xl rounded-3xl border border-white/40 bg-[#e6edf6]/95 p-6 text-[#231f20] shadow-[0_32px_80px_rgba(2,12,33,0.45)] backdrop-blur-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Work</p>
                <h3 className="text-2xl font-light tracking-tight sm:text-3xl">
                  All <strong className="font-semibold">Projects.</strong>
                </h3>
                <p className="mt-1 text-sm text-[#4d5b77]">
                  {projects.length} delivered engagements across fintech, healthcare, e-commerce and SaaS.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close all projects"
                onClick={() => setShowAllProjects(false)}
                className="glass-surface flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/60 text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj, idx) => (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => {
                    setShowAllProjects(false);
                    setSelectedProjectIndex(idx);
                  }}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/60 bg-white/70 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#1595d3]/45 hover:shadow-[0_18px_44px_rgba(21,149,211,0.18)]"
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#1595d3]">
                        {proj.category}
                      </span>
                      <span className="text-[10px] font-semibold text-[#231f20]">{proj.metric}</span>
                    </div>
                    <h4 className="text-sm font-bold tracking-tight text-[#231f20] transition-colors group-hover:text-[#1595d3]">
                      {proj.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#4d5b77]">{proj.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Case Study Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalProject.title} Case Study`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020c21]/70 p-4 backdrop-blur-md"
          onClick={() => setSelectedProjectIndex(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/40 bg-[#e6edf6]/95 text-[#231f20] shadow-[0_32px_80px_rgba(2,12,33,0.45)] backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full overflow-hidden sm:h-64">
              <Image
                src={activeModalProject.image}
                alt={activeModalProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020c21]/85 to-transparent" />
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedProjectIndex(null)}
                className="glass-surface absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/50 text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  {activeModalProject.category}
                </p>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">{activeModalProject.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6 grid grid-cols-3 gap-3">
                {activeModalProject.impactStats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/60 bg-white/60 p-3 text-center">
                    <p className="text-lg font-bold text-[#1595d3]">{stat.value}</p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-wider text-[#4d5b77]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="mb-1.5 text-xs font-bold uppercase tracking-widest text-[#1595d3]">The Challenge</h4>
                  <p className="text-sm leading-relaxed text-[#4d5b77]">{activeModalProject.challenge}</p>
                </div>
                <div>
                  <h4 className="mb-1.5 text-xs font-bold uppercase tracking-widest text-[#1595d3]">Our Solution</h4>
                  <p className="text-sm leading-relaxed text-[#4d5b77]">{activeModalProject.solution}</p>
                </div>
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#1595d3]">Deliverables</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalProject.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-2.5 py-1 text-[10px] font-semibold text-[#1595d3]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#1595d3]">Tech Stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#231f20]/10 bg-white/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#4d5b77]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#231f20]/10 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProjectIndex((selectedProjectIndex! - 1 + projects.length) % projects.length)
                  }
                  className="glass-surface flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/60 px-3.5 text-[11px] font-semibold text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
                >
                  <span aria-hidden="true">&larr;</span> Prev
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProjectIndex((selectedProjectIndex! + 1) % projects.length)}
                  className="glass-surface flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/60 px-3.5 text-[11px] font-semibold text-[#231f20] transition hover:border-[#1595d3] hover:text-[#1595d3]"
                >
                  Next <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
