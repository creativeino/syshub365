"use client";

import Link from "next/link";
import { useState } from "react";

type ServiceCategory = "All" | "Engineering" | "AI & Data" | "Design & Growth" | "Cloud & Security";

interface ServiceCardItem {
  num: string;
  title: string;
  slug: string;
  category: Exclude<ServiceCategory, "All">;
  desc: string;
  icon: string;
}

const services: ServiceCardItem[] = [
  {
    num: "01",
    title: "Enterprise Web Systems",
    slug: "web-development",
    category: "Engineering",
    desc: "Build web applications that stay responsive during peak traffic and support complex business workflows.",
    icon: "M2 3h20v14H2zM8 21h8M12 17v4",
  },
  {
    num: "02",
    title: "AI Integration",
    slug: "ai-integration",
    category: "AI & Data",
    desc: "Connect AI tools to existing workflows for document review, customer support and routine tasks.",
    icon: "M12 2a3 3 0 0 0-3 3v1H7a2 2 0 0 0-2 2v2H4a2 2 0 0 0 0 4h1v2a2 2 0 0 0 2 2h2v1a3 3 0 0 0 6 0v-1h2a2 2 0 0 0 2-2v-2h1a2 2 0 0 0 0-4h-1V8a2 2 0 0 0-2-2h-2V5a3 3 0 0 0-3-3z",
  },
  {
    num: "03",
    title: "UI/UX Product Design",
    slug: "ui-ux-design",
    category: "Design & Growth",
    desc: "Design interfaces that help people find what they need and complete tasks with fewer steps.",
    icon: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586M11 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  },
  {
    num: "04",
    title: "Cloud Infrastructure",
    slug: "cloud-solutions",
    category: "Cloud & Security",
    desc: "Set up cloud infrastructure and automated deployments on AWS, Microsoft Azure or Google Cloud.",
    icon: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z",
  },
  {
    num: "05",
    title: "Digital Marketing",
    slug: "digital-marketing",
    category: "Design & Growth",
    desc: "Reach potential customers through search, paid advertising and targeted campaigns.",
    icon: "M3 11l18-8v18l-18-8zM3 11v6",
  },
  {
    num: "06",
    title: "Cybersecurity Defense",
    slug: "cybersecurity",
    category: "Cloud & Security",
    desc: "Identify security risks in your applications and infrastructure and prioritize practical fixes.",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  },
  {
    num: "07",
    title: "Software Licensing",
    slug: "software-licensing",
    category: "Cloud & Security",
    desc: "Choose and manage software licenses for operating systems, business applications and cloud tools.",
    icon: "M9 12l2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  },
  {
    num: "08",
    title: "Graphic Design",
    slug: "graphic-design",
    category: "Design & Growth",
    desc: "Create a consistent visual identity across logos, marketing materials and digital products.",
    icon: "M12 19l7-7 3 3-7 7-3-3zM2 2l7.586 7.586M11 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  },
  {
    num: "09",
    title: "ERP Solutions",
    slug: "erp-solutions",
    category: "Engineering",
    desc: "Connect finance, inventory and operations so teams can work from the same records.",
    icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  },
  {
    num: "10",
    title: "CRM Solutions",
    slug: "crm-solutions",
    category: "Engineering",
    desc: "Give sales and support teams a shared view of customer conversations and follow-ups.",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
  {
    num: "11",
    title: "Mobile App Development",
    slug: "mobile-apps",
    category: "Engineering",
    desc: "Create native or cross-platform apps for iOS and Android, with support for offline use.",
    icon: "M5 2h14v20H5zM12 18h.01",
  },
  {
    num: "12",
    title: "E-Commerce Development",
    slug: "ecommerce-development",
    category: "Engineering",
    desc: "Build online stores with clear product pages, simple checkout and integrated payments.",
    icon: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  },
  {
    num: "13",
    title: "Data & Analytics",
    slug: "data-analytics",
    category: "AI & Data",
    desc: "Bring data from different systems into dashboards that answer everyday business questions.",
    icon: "M3 3v18h18M7 15l4-4 3 3 5-6",
  },
  {
    num: "14",
    title: "Product Strategy & MVP",
    slug: "product-strategy",
    category: "Design & Growth",
    desc: "Test your idea with real users before investing in a full product.",
    icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  },
  {
    num: "15",
    title: "Managed IT & Support",
    slug: "managed-services",
    category: "Cloud & Security",
    desc: "Keep applications and infrastructure running with monitoring, maintenance and technical support.",
    icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  },
];

const categories: ServiceCategory[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Cloud & Security",
  "Design & Growth",
];

/** Interactive Services showcase with category filter pills and expandable full capability list. */
export default function ServicesShowcase() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const [showAllServices, setShowAllServices] = useState(false);

  const filtered =
    activeCategory === "All"
      ? services
      : services.filter((svc) => svc.category === activeCategory);

  const visibleServices =
    activeCategory === "All" && !showAllServices ? filtered.slice(0, 6) : filtered;

  return (
    <section id="services" className="reveal py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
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
        <Link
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
        </Link>
      </div>

      {/* Category Filter Strip */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter services by discipline" className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[#020c21] text-white shadow-[0_8px_20px_rgba(2,12,33,0.2)]"
                    : "glass-surface text-[#4d5b77] hover:border-[#1595d3]/50 hover:text-[#020c21]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span role="status" className="text-xs font-medium text-[#4d5b77]">
          Showing {visibleServices.length} of {filtered.length} capabilities
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((svc) => (
          <article key={svc.slug} className="group relative">
            <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  {svc.num}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4d5b77]">
                  · {svc.category}
                </span>
              </div>
              <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                {svc.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">{svc.desc}</p>
              <div className="mt-auto pt-5">
                <Link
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
                </Link>
              </div>
            </div>

            <Link
              href={`/services/${svc.slug}`}
              aria-label={`Open ${svc.title}`}
              className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]"
            >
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
            </Link>
          </article>
        ))}
      </div>

      {activeCategory === "All" && filtered.length > 6 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllServices((prev) => !prev)}
            className="glass-surface inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1595d3]/25 px-6 py-2.5 text-xs font-semibold text-[#020c21] transition-all duration-300 hover:border-[#1595d3] hover:text-[#1595d3]"
          >
            {showAllServices ? "Show Featured 6" : `Show All ${filtered.length} Capabilities`}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`h-3.5 w-3.5 transition-transform duration-300 ${showAllServices ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
