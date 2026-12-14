"use client";

import blogPosts from "@/data/blogPosts.json";
import PageHeading from "@/components/PageHeading";
import ContactSection from "@/components/ContactSection";
import AboutSection from "@/components/AboutSection";
import { useEffect, useRef, useState } from "react";

const serviceLinks = [
  { name: "Enterprise Web Systems", slug: "web-development" },
  { name: "AI Integration", slug: "ai-integration" },
  { name: "UI/UX Product Design", slug: "ui-ux-design" },
  { name: "Cloud Infrastructure", slug: "cloud-solutions" },
  { name: "Digital Marketing", slug: "digital-marketing" },
  { name: "Cybersecurity Defense", slug: "cybersecurity" },
  { name: "Software Licensing", slug: "software-licensing" },
  { name: "Graphic Design", slug: "graphic-design" },
  { name: "ERP Solutions", slug: "erp-solutions" },
  { name: "CRM Solutions", slug: "crm-solutions" },
  { name: "Mobile App Development", slug: "mobile-apps" },
  { name: "E-Commerce Development", slug: "ecommerce-development" },
  { name: "Data & Analytics", slug: "data-analytics" },
  { name: "Product Strategy & MVP", slug: "product-strategy" },
  { name: "Managed IT & Support", slug: "managed-services" },
];

const primaryNav = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const mobileNav = [...primaryNav, { label: "Contact Us", href: "/contact" }];

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * end));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const testimonials = [
    {
      quote:
        "SysHub365 delivered our complex web app ahead of schedule. The quality of the code and the attention to design were simply outstanding.",
      name: "Sarah Jenkins",
      role: "CEO, TechFlow",
      avatar: "/testimonials/sarah-jenkins.jpg",
      metric: "Ahead of schedule",
    },
    {
      quote:
        "Their AI integration completely automated our customer support triage. We saved hundreds of hours within the first month.",
      name: "Marcus Thorne",
      role: "VP Operations, NeuralSync",
      avatar: "/testimonials/marcus-thorne.jpg",
      metric: "Hundreds of hours saved",
    },
    {
      quote:
        "Finding a development agency that truly understands both enterprise architecture and beautiful UI is rare. SysHub365 does both, perfectly.",
      name: "Aisha Rahman",
      role: "Founder, OmniStore",
      avatar: "/testimonials/aisha-rahman.jpg",
      metric: "Enterprise + UI",
    },
    {
      quote:
        "Our payments platform needed a rebuild without a single day of downtime. They planned the migration down to the minute and shipped it cleanly.",
      name: "Daniel Okafor",
      role: "CTO, Paystream",
      avatar: "/testimonials/daniel-okafor.jpg",
      metric: "Zero downtime",
    },
    {
      quote:
        "They treated our patient portal like their own product. Compliance reviews that usually stall us for weeks were handled before we asked.",
      name: "Priya Nair",
      role: "Head of Product, Medix Health",
      avatar: "/testimonials/priya-nair.jpg",
      metric: "Compliance-ready",
    },
    {
      quote:
        "Fleet tracking across three countries, one dashboard. The team understood logistics operations better than vendors we had paid far more to.",
      name: "Tomás Herrera",
      role: "Director, Northwind Logistics",
      avatar: "/testimonials/tomas-herrera.jpg",
      metric: "Multi-country rollout",
    },
    {
      quote:
        "Clear sprints, honest estimates, no surprises on the invoice. After two failed agencies, that alone was worth the switch.",
      name: "Hana Suzuki",
      role: "COO, Kite Retail",
      avatar: "/testimonials/hana-suzuki.jpg",
      metric: "On-time, on-budget",
    },
    {
      quote:
        "They rebuilt our storefront in six weeks and conversion jumped 38%. The handover documentation was better than anything our own team had written.",
      name: "Liam Fischer",
      role: "Head of E-commerce, Northlane",
      avatar: "/testimonials/liam-fischer.jpg",
      metric: "+38% conversion",
    },
  ];

  const services = [
    {
      num: "01",
      title: "Enterprise Web Systems",
      slug: "web-development",
      desc: "Build web applications that stay responsive during peak traffic and support complex business workflows.",
      icon: "M2 3h20v14H2zM8 21h8M12 17v4",
    },
    {
      num: "02",
      title: "AI Integration",
      slug: "ai-integration",
      desc: "Connect AI tools to existing workflows for document review, customer support and routine tasks.",
      icon: "M12 2a3 3 0 0 0-3 3v1H7a2 2 0 0 0-2 2v2H4a2 2 0 0 0 0 4h1v2a2 2 0 0 0 2 2h2v1a3 3 0 0 0 6 0v-1h2a2 2 0 0 0 2-2v-2h1a2 2 0 0 0 0-4h-1V8a2 2 0 0 0-2-2h-2V5a3 3 0 0 0-3-3z",
    },
    {
      num: "03",
      title: "UI/UX Product Design",
      slug: "ui-ux-design",
      desc: "Design interfaces that help people find what they need and complete tasks with fewer steps.",
      icon: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586M11 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    },
    {
      num: "04",
      title: "Cloud Infrastructure",
      slug: "cloud-solutions",
      desc: "Set up cloud infrastructure and automated deployments on AWS, Microsoft Azure or Google Cloud.",
      icon: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z",
    },
    {
      num: "05",
      title: "Digital Marketing",
      slug: "digital-marketing",
      desc: "Reach potential customers through search, paid advertising and targeted campaigns.",
      icon: "M3 11l18-8v18l-18-8zM3 11v6",
    },
    {
      num: "06",
      title: "Cybersecurity Defense",
      slug: "cybersecurity",
      desc: "Identify security risks in your applications and infrastructure and prioritize practical fixes.",
      icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    },
    {
      num: "07",
      title: "Software Licensing",
      slug: "software-licensing",
      desc: "Choose and manage software licenses for operating systems, business applications and cloud tools.",
      icon: "M9 12l2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    },
    {
      num: "08",
      title: "Graphic Design",
      slug: "graphic-design",
      desc: "Create a consistent visual identity across logos, marketing materials and digital products.",
      icon: "M12 19l7-7 3 3-7 7-3-3zM2 2l7.586 7.586M11 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    },
    {
      num: "09",
      title: "ERP Solutions",
      slug: "erp-solutions",
      desc: "Connect finance, inventory and operations so teams can work from the same records.",
      icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    },
    {
      num: "10",
      title: "CRM Solutions",
      slug: "crm-solutions",
      desc: "Give sales and support teams a shared view of customer conversations and follow-ups.",
      icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    },
    {
      num: "11",
      title: "Mobile App Development",
      slug: "mobile-apps",
      desc: "Create native or cross-platform apps for iOS and Android, with support for offline use.",
      icon: "M5 2h14v20H5zM12 18h.01",
    },
    {
      num: "12",
      title: "E-Commerce Development",
      slug: "ecommerce-development",
      desc: "Build online stores with clear product pages, simple checkout and integrated payments.",
      icon: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
    },
    {
      num: "13",
      title: "Data & Analytics",
      slug: "data-analytics",
      desc: "Bring data from different systems into dashboards that answer everyday business questions.",
      icon: "M3 3v18h18M7 15l4-4 3 3 5-6",
    },
    {
      num: "14",
      title: "Product Strategy & MVP",
      slug: "product-strategy",
      desc: "Test your idea with real users before investing in a full product.",
      icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    },
    {
      num: "15",
      title: "Managed IT & Support",
      slug: "managed-services",
      desc: "Keep applications and infrastructure running with monitoring, maintenance and technical support.",
      icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    },
  ];

  const projects = [
    {
      title: "InsTranz",
      category: "Luxury Logistics",
      metric: "4.2x Faster Routing",
      desc: "A logistics platform that uses AI to plan air and sea routes for sensitive shipments.",
      image: "/projects/InsTranz.webp",
      challenge: "A luxury logistics operator needed sub-hour routing decisions across 40 countries while keeping white-glove service standards.",
      solution: "We built an AI routing engine on a low-latency event backbone, with a dispatch console that surfaces the single best route per consignment.",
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
      solution: "A spatial command room where each data domain becomes a physical station, rendered at a locked 60 FPS on standalone headsets.",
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
      solution: "An agent orchestration layer with local model routing, giving sub-millisecond tool calls and full audit trails.",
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
      image: "/projects/Obvis-–-AI-Medical-Intelligence.webp",
      challenge: "Clinicians were buried in unstructured records and needed compliant summarization at the point of care.",
      solution: "A HIPAA-compliant pipeline that extracts, de-identifies, and summarises patient history into a single clinical brief.",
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
      solution: "A trading terminal with streaming market data, vectorised backtests, and hard risk limits enforced server-side.",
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
      solution: "A digital twin per timepiece with on-chain provenance, verified service events, and a dealer-facing verification API.",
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




  const blogPerPage = 2;
  const blogPageCount = Math.ceil(blogPosts.length / blogPerPage);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [activeProcess, setActiveProcess] = useState("Enterprise Web");
  const [activePhase, setActivePhase] = useState(0);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [blogPage, setBlogPage] = useState(0);

  const safeIndex = projects.length > 0 ? carouselIndex % projects.length : 0;
  const activeModalProject = selectedProjectIndex !== null ? projects[selectedProjectIndex] : null;

  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const navBarRef = useRef<HTMLDivElement | null>(null);
  const navPillRef = useRef<HTMLSpanElement | null>(null);
  const navProgressRef = useRef<HTMLSpanElement | null>(null);
  const navActiveRef = useRef(-1);
  const navHoverRef = useRef(false);

  const placeNavPill = (el: HTMLElement) => {
    const nav = navRef.current;
    const pill = navPillRef.current;
    if (!nav || !pill) return;
    const rect = el.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    pill.style.left = `${rect.left - navRect.left - nav.clientLeft}px`;
    pill.style.width = `${rect.width}px`;
    pill.style.opacity = "1";
  };

  const syncNavPill = () => {
    const nav = navRef.current;
    const pill = navPillRef.current;
    if (!nav || !pill) return;
    const links = nav.querySelectorAll<HTMLElement>("[data-nav-link]");
    const el = navActiveRef.current >= 0 ? links[navActiveRef.current] : null;
    if (!el || nav.offsetParent === null) {
      pill.style.opacity = "0";
      return;
    }
    placeNavPill(el);
  };

  const handleNavEnter = (e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) => {
    navHoverRef.current = true;
    placeNavPill(e.currentTarget);
  };

  const handleNavLeave = () => {
    navHoverRef.current = false;
    syncNavPill();
  };

  const handleNavPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = navBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    bar.style.setProperty("--nav-mx", `${e.clientX - rect.left}px`);
    bar.style.setProperty("--nav-my", `${e.clientY - rect.top}px`);
  };

  // Compact the bar + draw scroll progress as the page scrolls (no React re-renders)
  useEffect(() => {
    const header = headerRef.current;
    const progress = navProgressRef.current;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (header) header.setAttribute("data-nav-scrolled", y > 16 ? "true" : "false");
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      onScroll();
      syncNavPill();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) window.cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Park the highlight pill on the section currently in view
  useEffect(() => {
    const ids = ["services", "projects", "about", "blog"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = ids.indexOf(entry.target.id);
          if (idx < 0 || idx === navActiveRef.current) return;
          navActiveRef.current = idx;
          if (!navHoverRef.current) syncNavPill();
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (q.matches) {
        v.pause();
        v.currentTime = 0;
      } else {
        v.play().catch(() => {});
      }
    };
    q.addEventListener("change", sync);
    const onVis = () => {
      if (!document.hidden) sync();
    };
    document.addEventListener("visibilitychange", onVis);
    v.addEventListener("canplay", sync);
    sync();
    return () => {
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
      v.removeEventListener("canplay", sync);
    };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (isCarouselPaused || selectedProjectIndex !== null) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => prev + 1);
    }, 3800);
    return () => clearInterval(timer);
  }, [isCarouselPaused, selectedProjectIndex]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };



  return (
    <>
      <div className="relative z-10">
        <div className="relative overflow-hidden">
          <div className="bg-wrap">
            <video
              ref={videoRef}
              className="bg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4"
            />
            <div className="tint" />
          </div>

          <section className="relative z-10 mx-auto flex min-h-screen w-[min(1220px,92vw)] flex-col items-start justify-center pb-16 pt-28 sm:pt-32">
            <div className="glass-surface hero-anim delay-1 mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#4d5b77]">
              <span className="h-2 w-2 rounded-full bg-[#1595d3]" />
              <span>Premium Development Studio · Karachi, Pakistan</span>
            </div>

            <PageHeading intro="Software Development" emphasis="That Drives Growth." className="hero-anim delay-2" />

            <p className="hero-anim delay-3 mb-8 max-w-xl text-base leading-relaxed text-[#2f3d57] sm:text-lg">
              SYSHUB365 is a software development company in Karachi, Pakistan. From fast-moving startups to established
              enterprises, we engineer scalable web applications, AI integrations, mobile apps, and digital platforms
              that deliver real business results.
            </p>

            <div className="hero-anim delay-4 flex flex-wrap gap-3.5">
              <a
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-[#1595d3]/40 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#231f20] shadow-[0_10px_28px_rgba(21,149,211,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3] hover:text-white hover:shadow-[0_16px_36px_rgba(21,149,211,0.4)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-96 group-hover:w-96"
                />
                <span className="relative inline-flex h-5 items-center justify-center overflow-hidden">
                  <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    Start a Project
                  </span>
                  <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    Start a Project
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
              <a
                href="/services"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-[#1595d3]/30 bg-white/75 px-7 py-3.5 text-sm font-semibold text-[#231f20] shadow-[0_10px_28px_rgba(28,52,92,0.1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3] hover:text-white hover:shadow-[0_16px_36px_rgba(21,149,211,0.38)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-96 group-hover:w-96"
                />
                <span className="relative inline-flex h-5 items-center justify-center overflow-hidden">
                  <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    Explore Services
                  </span>
                  <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    Explore Services
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-[#0f182f]/10 pt-6">
              <div>
                <p className="text-2xl font-light text-[#020c21]">8+ years</p>
                <p className="text-xs text-[#4d5b77]">of experience</p>
              </div>
              <div className="h-8 w-px bg-[#0f182f]/15" />
              <div>
                <p className="text-sm font-medium italic text-[#020c21]">“Quality is not an act, it is a habit.”</p>
                <p className="text-xs text-[#4d5b77]">The SysHub365 Ethos</p>
              </div>
            </div>
          </section>
        </div>

        <main className="mx-auto w-[min(1220px,92vw)]">

          {/* About */}
          <AboutSection animate />


          {/* Animated Counter */}
          <section className="reveal py-10">
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {[
                {
                  end: 150,
                  suffix: "+",
                  label: "Projects Delivered",
                  sub: "Global Deployments",
                  icon: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3",
                },
                {
                  end: 12,
                  suffix: "+",
                  label: "Countries Served",
                  sub: "Worldwide Reach",
                  icon: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 0v20M2 12h20",
                },
                {
                  end: 99,
                  suffix: "%",
                  label: "Client Satisfaction",
                  sub: "Verified Retention",
                  icon: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
                },
                {
                  end: 8,
                  suffix: "+",
                  label: "Years Experience",
                  sub: "Engineering Excellence",
                  icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
                },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className="group reveal relative"
                >
                  <div className="glass-surface mask-top-center flex h-full flex-col items-center justify-center p-3 pt-11 text-center sm:p-4 sm:pt-12">
                    <p className="bg-gradient-to-br from-[#231f20] to-[#1595d3] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                      <CountUp end={stat.end} suffix={stat.suffix} />
                    </p>
                    <div className="mt-2">
                      <p className="text-xs font-semibold leading-snug text-[#231f20] sm:text-sm">{stat.label}</p>
                      <p className="mt-0.5 text-[10px] leading-snug text-[#4d5b77] sm:text-xs">{stat.sub}</p>
                    </div>
                  </div>

                  <div className="glass-surface absolute left-1/2 top-[22px] grid h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:left-[84%] group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 ease-out group-hover:scale-100"
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                      <path d={stat.icon} />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Services */}
          <section id="services" className="reveal py-16">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">What We Do</p>
                <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
                  Comprehensive <strong className="font-semibold">Digital Solutions.</strong>
                </h2>
                <p className="text-base leading-relaxed text-[#4d5b77]">
                  We provide end-to-end software development, from conceptual design and prototyping to deployment and
                  scaling.
                </p>
              </div>
              <a
                href="/services"
                className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/30 bg-white/75 px-7 py-3 text-sm font-semibold text-[#231f20] shadow-[0_8px_24px_rgba(21,149,211,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3] hover:text-white hover:shadow-[0_14px_34px_rgba(21,149,211,0.38)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-60 group-hover:w-60"
                />
                <span className="relative inline-flex h-5 items-center justify-center overflow-hidden">
                  <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    View All Services
                  </span>
                  <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    View All Services
                  </span>
                </span>
              </a>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {(showAllServices ? services : services.slice(0, 6)).map((svc) => (
                <article key={svc.title} className="group relative">
                  <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                    <span className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                      {svc.num}
                    </span>
                    <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">{svc.desc}</p>
                    <div className="mt-auto pt-5">
                      <a
                        href={`/services/${svc.slug}`}
                        aria-label={`Explore More about ${svc.title}`}
                        className="group/btn relative z-20 isolate inline-flex items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#231f20] shadow-sm transition-all duration-300 hover:border-transparent hover:text-white hover:shadow-[0_10px_24px_rgba(2,12,33,0.28)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] transition-all duration-400 ease-out group-hover/btn:h-60 group-hover/btn:w-60"
                        />
                        <span className="relative z-10 inline-flex h-4 items-center justify-center overflow-hidden">
                          <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
                            Explore More
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                              <path d="M7 17 17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </span>
                          <span className="absolute left-0 top-full inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
                            Explore More
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                              <path d="M7 17 17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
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
                      <path d={svc.icon} />
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </section>


          {/* Solutions */}
          <section id="solutions" className="reveal py-16">
            <div className="mb-10 max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Solutions</p>
              <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
                Powerful <strong className="font-semibold">Solutions.</strong>
              </h2>
              <p className="text-base leading-relaxed text-[#4d5b77]">
                From enterprise resource planning to CRM platforms, integrated solutions that drive real business
                outcomes.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "ERP Solutions",
                  desc: "Stop juggling disconnected tools. We build centralized ERP systems that connect your finance, operations, and people in one place.",
                  points: ["Unified finance & operations", "Real-time inventory", "Role-based approvals"],
                },
                {
                  title: "CRM Solutions",
                  desc: "Turn customer data into relationships. Custom CRM workflows that help your team close deals faster without the manual busywork.",
                  points: ["Pipeline automation", "Lead scoring", "Native integrations"],
                },
              ].map((sol) => (
                <article key={sol.title} className="group relative">
                  <div className="glass-surface mask-inner-round flex h-full flex-col p-7 pr-24 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                    <h3 className="text-xl font-bold tracking-tight text-[#020c21] transition-colors duration-300 group-hover:text-[#1595d3]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4d5b77]">{sol.desc}</p>
                    <ul className="mt-4 space-y-1.5">
                      {sol.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-[#4d5b77]">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1595d3]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="/contact"
                      className="mt-5 inline-flex w-fit items-center gap-1.5 py-1.5 text-[11px] font-semibold text-[#1595d3] transition-all hover:gap-2.5"
                    >
                      Learn More <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>

                  <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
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
                      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Process */}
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

            {(() => {
              const processByService: Record<
                string,
                Array<{
                  phase: string;
                  num: string;
                  time: string;
                  title: string;
                  desc: string;
                  deliverables: string[];
                  outcome: string;
                }>
              > = {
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
              const phases = processByService[activeProcess] ?? processByService["Enterprise Web"];
              const currentIdx = activePhase;
              const currentStep = phases[currentIdx] ?? phases[0];
              const phaseIcons = [
                <>
                  <path d="M12 2 2 7l10 5 10-5Z" />
                  <path d="m2 17 10 5 10-5" />
                  <path d="m2 12 10 5 10-5" />
                </>,
                <>
                  <path d="m16 18 6-6-6-6" />
                  <path d="m8 6-6 6 6 6" />
                  <path d="M14 4 10 20" />
                </>,
                <>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="m9 12 2 2 4-4" />
                </>,
                <>
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </>,
              ];

              return (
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
                              transform: `translateX(${shiftX}px) translateZ(${liftZ}px) scale(${
                                isHovered ? 1.02 : 1
                              })`,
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
                                    isHovered
                                      ? "bg-white/15 ring-white/25"
                                      : "bg-[#1595d3]/12 ring-[#1595d3]/20"
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                                      isHovered
                                        ? "bg-white"
                                        : idx < currentIdx
                                          ? "bg-[#1595d3]"
                                          : idx === currentIdx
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
                                <h3
                                  className={`text-lg font-bold tracking-tight sm:text-xl ${
                                    isHovered ? "text-white" : "text-[#020c21]"
                                  }`}
                                >
                                  {step.title}
                                </h3>
                                <p className={`mt-1 text-xs ${isHovered ? "text-white/75" : "text-[#4d5b77]"}`}>
                                  {activeProcess}
                                </p>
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

                  {/* Active Phase Details (No Card) */}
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

                      <h3 className="text-2xl font-bold tracking-tight text-[#020c21] sm:text-3xl">
                        {currentStep.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#4d5b77] sm:text-base">
                        {currentStep.desc}
                      </p>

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
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true">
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
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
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
              );
            })()}
          </section>

          {/* Projects */}
          <section id="projects" className="reveal py-16">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Our Work</p>
                <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
                  Featured <strong className="font-semibold">Projects.</strong>
                </h2>
                <p className="text-base leading-relaxed text-[#4d5b77]">
                  Scalable web applications, AI platforms, and enterprise ecosystems engineered for fintech,
                  healthcare, e-commerce, and SaaS leaders.
                </p>
              </div>

              <a
                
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
              </a>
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
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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

                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4d5b77]">
                              {proj.desc}
                            </p>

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
                              idx === safeIndex
                                ? "w-8 bg-[#1595d3]"
                                : "w-2 bg-[#231f20]/20 group-hover/dot:bg-[#1595d3]/50"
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
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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
                    <img
                      src={activeModalProject.image}
                      alt={activeModalProject.title}
                      className="h-full w-full object-cover"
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
                        <h4 className="mb-1.5 text-xs font-bold uppercase tracking-widest text-[#1595d3]">
                          The Challenge
                        </h4>
                        <p className="text-sm leading-relaxed text-[#4d5b77]">{activeModalProject.challenge}</p>
                      </div>
                      <div>
                        <h4 className="mb-1.5 text-xs font-bold uppercase tracking-widest text-[#1595d3]">
                          Our Solution
                        </h4>
                        <p className="text-sm leading-relaxed text-[#4d5b77]">{activeModalProject.solution}</p>
                      </div>
                      <div>
                        <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#1595d3]">
                          Deliverables
                        </h4>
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
                          setSelectedProjectIndex(
                            (selectedProjectIndex! - 1 + projects.length) % projects.length
                          )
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

          {/* Testimonials */}
          <section id="testimonials" className="reveal py-16">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Client Success</p>
                <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
                  Don&apos;t Just Take Our <strong className="font-semibold">Word For It.</strong>
                </h2>
                <p className="text-base leading-relaxed text-[#4d5b77]">
                  Real feedback from the teams we build with, from the first sprint to global launch.
                </p>
              </div>

              <div className="flex items-center gap-5">
                <div className="text-right">
                  <p className="text-2xl font-bold tracking-tight text-[#231f20]">150+</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#4d5b77]">Projects delivered</p>
                </div>
                <div className="h-10 w-px bg-[#231f20]/10" />
                <div className="text-right">
                  <p className="text-2xl font-bold tracking-tight text-[#231f20]">99%</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#4d5b77]">Client satisfaction</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="group relative break-inside-avoid">
                  <div className="glass-surface mask-inner-round relative flex h-full flex-col border-white/60 p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#1595d3]">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <svg
                            key={s}
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                          </svg>
                        ))}
                      </div>
                      <span className="whitespace-nowrap rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#1595d3]">
                        {t.metric}
                      </span>
                    </div>

                    <blockquote className="text-sm font-semibold leading-relaxed text-[#231f20]">
                      <span aria-hidden="true" className="mr-0.5 text-[#1595d3]">
                        &ldquo;
                      </span>
                      {t.quote}
                      <span aria-hidden="true" className="ml-0.5 text-[#1595d3]">
                        &rdquo;
                      </span>
                    </blockquote>

                    <figcaption className="mt-auto flex items-center gap-3 border-t border-[#231f20]/10 pt-4">
                      <img
                        src={t.avatar}
                        alt=""
                        aria-hidden="true"
                        className="h-9 w-9 rounded-full border border-white/80 object-cover shadow-[0_6px_16px_rgba(28,52,92,0.16)]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#231f20]">{t.name}</p>
                        <p className="text-[10px] leading-snug uppercase tracking-wider text-[#4d5b77]">{t.role}</p>
                      </div>
                    </figcaption>
                  </div>

                  <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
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
                      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
                    </svg>
                  </div>
                </figure>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/60 bg-white/45 px-6 py-4 backdrop-blur-md sm:flex-row">
              <p className="text-sm text-[#4d5b77]">
                <strong className="font-semibold text-[#231f20]">Building something similar?</strong> Talk to the team
                behind these builds.
              </p>
              <a
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#231f20] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#1595d3]"
              >
                Start a Project
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </section>

          {/* Blog / Insights */}
          <section id="blog" className="reveal py-16">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Insights</p>
                <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
                  Latest <strong className="font-semibold">Articles.</strong>
                </h2>
                <p className="text-base leading-relaxed text-[#4d5b77]">
                  Practical guides to software architecture, design and delivery from our team.
                </p>
              </div>
              <a
                href="/blog"
                className="group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/30 bg-white/75 px-7 py-3 text-sm font-semibold text-[#231f20] shadow-[0_8px_24px_rgba(21,149,211,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3] hover:text-white hover:shadow-[0_14px_34px_rgba(21,149,211,0.38)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-60 group-hover:w-60"
                />
                <span className="relative inline-flex h-5 items-center justify-center overflow-hidden">
                  <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    View All Articles
                  </span>
                  <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    View All Articles
                  </span>
                </span>
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {blogPosts.slice(0, 2).map((post) => (
                <a
                  key={post.title}
                  href={post.href}
                  className="blog-card group glass-surface relative flex flex-col overflow-hidden rounded-3xl border border-white/60 transition-all duration-500 hover:border-[#1595d3]/40 hover:shadow-[0_24px_54px_rgba(21,149,211,0.18)] sm:h-[350px] sm:flex-row"
                >
                  {/* Stacked on phones, full-bleed image that splits on hover from sm up */}
                  <div className="blog-card-media relative h-52 w-full shrink-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-full sm:group-hover:w-[44%]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out sm:group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020c21]/90 via-[#020c21]/35 to-transparent transition-opacity duration-400 sm:group-hover:opacity-0"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-[#020c21]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {post.category}
                    </span>
                    <div className="blog-card-overlay absolute inset-x-0 bottom-0 hidden p-6 transition-all duration-400 sm:block sm:group-hover:translate-y-4 sm:group-hover:opacity-0">
                      <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                        {post.title}
                      </h3>
                    </div>
                  </div>

                  {/* Details: always visible on phones/touch, slides in on hover from sm up */}
                  <div className="blog-card-panel flex min-w-0 flex-1 flex-col justify-between p-5 transition-all duration-500 sm:p-6 sm:opacity-0 sm:group-hover:opacity-100">
                    <div>
                      <div className="mb-2.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#4d5b77]">
                        <span>{post.date}</span>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#4d5b77]/40" />
                        <span>{post.read}</span>
                      </div>
                      <h3 className="text-xl font-bold leading-snug tracking-tight text-[#020c21] transition-colors duration-300 group-hover:text-[#1595d3] sm:text-2xl">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4d5b77] sm:text-sm">
                        {post.excerpt}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(21,149,211,0.25)] transition-all duration-300 group-hover:gap-3 group-hover:shadow-[0_12px_26px_rgba(21,149,211,0.38)]">
                      Read more
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>


          <ContactSection />
        </main>


      </div>
    </>
  );
}
