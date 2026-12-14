"use client";

import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ServiceArt from "./ServiceArt";
import Link from "next/link";
import { useState } from "react";

type ServiceCategory = "All" | "Engineering" | "AI & Data" | "Design & Growth" | "Cloud & Security";

interface ServiceItem {
  title: string;
  slug: string;
  category: Exclude<ServiceCategory, "All">;
  description: string;
  icon: string;
}

const services: ServiceItem[] = [
  {
    title: "Enterprise Web Systems",
    slug: "web-development",
    category: "Engineering",
    description:
      "Build web applications that stay responsive during peak traffic and support complex business workflows.",
    icon: "M3 5h18v14H3zM3 9h18M9 21v-2M15 21v-2",
  },
  {
    title: "AI Integration",
    slug: "ai-integration",
    category: "AI & Data",
    description:
      "Connect AI tools to existing workflows for document review, customer support and routine tasks.",
    icon: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  },
  {
    title: "UI/UX Product Design",
    slug: "ui-ux-design",
    category: "Design & Growth",
    description:
      "Design interfaces that help people find what they need and complete tasks with fewer steps.",
    icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12v9M12 12L4 7.5",
  },
  {
    title: "Cloud Infrastructure",
    slug: "cloud-solutions",
    category: "Cloud & Security",
    description:
      "Set up cloud infrastructure and automated deployments on AWS, Microsoft Azure or Google Cloud.",
    icon: "M17.5 19H9a5 5 0 0 1-.5-9.97A6 6 0 0 1 20 11a4.5 4.5 0 0 1-2.5 8Z",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    category: "Design & Growth",
    description:
      "Reach potential customers through search, paid advertising and targeted campaigns.",
    icon: "M3 17l6-6 4 4 8-8M15 7h6v6",
  },
  {
    title: "Cybersecurity Defense",
    slug: "cybersecurity",
    category: "Cloud & Security",
    description:
      "Identify security risks in your applications and infrastructure and prioritize practical fixes.",
    icon: "M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4Zm-2.5 10 2 2 4-4",
  },
  {
    title: "Software Licensing",
    slug: "software-licensing",
    category: "Cloud & Security",
    description:
      "Choose and manage software licenses for operating systems, business applications and cloud tools.",
    icon: "M15 7a4 4 0 1 0-4 4h4V7ZM3 21l8-8M7 17l2 2",
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    category: "Design & Growth",
    description:
      "Create a consistent visual identity across logos, marketing materials and digital products.",
    icon: "M12 19l7-7 3 3-7 7-3-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z",
  },
  {
    title: "ERP Solutions",
    slug: "erp-solutions",
    category: "Engineering",
    description:
      "Connect finance, inventory and operations so teams can work from the same records.",
    icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  },
  {
    title: "CRM Solutions",
    slug: "crm-solutions",
    category: "Engineering",
    description:
      "Give sales and support teams a shared view of customer conversations and follow-ups.",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
  {
    title: "Mobile App Development",
    slug: "mobile-apps",
    category: "Engineering",
    description:
      "Create native or cross-platform apps for iOS and Android, with support for offline use.",
    icon: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 16h.01",
  },
  {
    title: "E-Commerce Development",
    slug: "ecommerce-development",
    category: "Engineering",
    description:
      "Build online stores with clear product pages, simple checkout and integrated payments.",
    icon: "M6 6h15l-1.5 9h-12L6 6ZM6 6L5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  },
  {
    title: "Data & Analytics",
    slug: "data-analytics",
    category: "AI & Data",
    description:
      "Bring data from different systems into dashboards that answer everyday business questions.",
    icon: "M4 20V10M10 20V4M16 20v-6M22 20v-9",
  },
  {
    title: "Product Strategy & MVP",
    slug: "product-strategy",
    category: "Design & Growth",
    description:
      "Test your idea with real users before investing in a full product.",
    icon: "M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7l3-7Z",
  },
  {
    title: "Managed IT & Support",
    slug: "managed-services",
    category: "Cloud & Security",
    description:
      "Keep applications and infrastructure running with monitoring, maintenance and technical support.",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
  },
];

const categories: ServiceCategory[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Design & Growth",
  "Cloud & Security",
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">

      <main className="relative overflow-x-clip px-4 pb-20 pt-28 sm:px-6">
        {/* Ambient Background Glows matching Homepage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#1595d3]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#7dd3fc]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <BackLink />
          <section className="service-intro">
              <div>
                <p className="service-kicker">SYSHUB365 / Services</p>
                <PageHeading intro="Our specialist" emphasis="services." />
                <p>Explore software development, design, AI and cloud services. Choose a specialty to see how we work and which tools we use.</p>
                <a href="#catalog" className="service-jump">Browse services ↓</a>
              </div>
              <ServiceArt icon={activeCategory === "All" ? "M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" : filteredServices[0].icon} />
            </section>

            <div id="catalog" className="service-filters">
            {/* Category Filter Pills */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                    aria-pressed={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#020c21] text-white shadow-md"
                      : "border border-white/80 bg-white/75 text-[#4d5b77] hover:border-[#1595d3]/30 hover:text-[#020c21]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p role="status">{filteredServices.length} services</p>
            </div>
            {/* Services Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, index) => (
              <article data-service key={service.slug} className="group relative">
                <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4d5b77]">
                      · {service.category}
                    </span>
                  </div>

                  <h2 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                    {service.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/services/${service.slug}`} aria-label={`Explore More about ${service.title}`}
                      className="group/btn relative isolate inline-flex items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#231f20] shadow-sm transition-all duration-300 hover:border-transparent hover:text-white hover:shadow-[0_10px_24px_rgba(2,12,33,0.28)]"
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
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 ease-out group-hover:scale-100"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={service.icon} />
                  </svg>
                </Link>
              </article>
            ))}
          </div>

          {/* Bottom CTA Section */}
          <section className="mt-16 overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-[0_24px_64px_rgba(28,52,92,0.1)] backdrop-blur-2xl sm:p-12">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1595d3]/20 bg-[#f4f8fc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#1595d3]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              150+ International Clients
            </p>
            <h2 className="text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
              Ready to accelerate <strong className="font-semibold">your growth?</strong>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4d5b77] sm:text-base">
              Tell us what you want to build and where your team needs support.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[#020c21] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1595d3]"
              >
                Start a Project
              </Link>
              <Link
                href="/"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#020c21] transition hover:border-[#1595d3]/40 hover:text-[#1595d3]"
              >
                Back to Home
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
