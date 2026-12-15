"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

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

  useEffect(() => {
    const idx = primaryNav.findIndex((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
    navActiveRef.current = idx;
    if (!navHoverRef.current) syncNavPill();
    setMobileNavOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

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
  }, []);

  return (
    <header
      ref={headerRef}
      data-nav-scrolled="false"
      className="nav-enter fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5"
    >
      <div className="pointer-events-none w-full max-w-[1220px]">
        <div
          ref={navBarRef}
          onMouseMove={handleNavPointerMove}
          className="nav-bar pointer-events-auto relative flex items-center justify-between gap-3 rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-[0_18px_44px_rgba(28,52,92,0.14)] backdrop-blur-2xl sm:px-6"
        >
          <span aria-hidden="true" className="nav-spotlight" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />
          <Link
            href="/"
            aria-label="SYSHUB365 Home"
            className="nav-logo-link relative z-10 flex shrink-0 items-center"
          >
            <img src="/syshub-rgb.svg" alt="SYSHUB365" className="nav-logo h-9 w-auto object-contain sm:h-10" />
          </Link>

          <nav
            ref={navRef}
            onMouseLeave={handleNavLeave}
            className="relative z-10 hidden items-center gap-0.5 rounded-full border border-white/50 bg-white/35 p-1 backdrop-blur md:flex"
            aria-label="Primary"
          >
            <span ref={navPillRef} aria-hidden="true" className="nav-pill" />
            {primaryNav.map((link) => (
              <div key={link.label} className={link.label === "Services" ? "group relative" : "relative"}>
                <Link
                  href={link.href}
                  data-nav-link
                  onMouseEnter={handleNavEnter}
                  onFocus={handleNavEnter}
                  className="nav-link group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold text-[#4d5b77] transition-colors duration-300 group-hover:text-[#020c21] hover:text-[#020c21]"
                >
                  <span className="relative z-10">{link.label}</span>
                  {link.label === "Services" && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                </Link>
                {link.label === "Services" && (
                  <div className="invisible absolute left-0 top-full z-50 w-[min(560px,calc(100vw-2rem))] translate-y-2 scale-[0.96] pt-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 xl:left-1/2 xl:-translate-x-1/2">
                    <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white p-2 shadow-[0_24px_60px_rgba(28,52,92,0.18)] backdrop-blur-2xl">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#1595d3]/25 blur-3xl"
                      />
                      <div className="flex items-center justify-between px-3 pb-2 pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                          All services
                        </span>
                        <span className="text-[10px] font-semibold text-[#4d5b77]/60">
                          {serviceLinks.length} capabilities
                        </span>
                      </div>
                      <div className="mx-3 mb-1 h-px bg-[#020c21]/10" />
                      <div className="grid grid-cols-2 gap-0.5">
                        {serviceLinks.map((svc, svcIndex) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            style={{ "--d": `${svcIndex * 16}ms` } as React.CSSProperties}
                            className="mega-item group/item flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-[#4d5b77] hover:bg-[#1595d3]/10 hover:text-[#020c21]"
                          >
                            <span className="flex items-center gap-2">
                              <span className="h-1 w-1 shrink-0 rounded-full bg-[#1595d3]/40 transition-colors duration-300 group-hover/item:bg-[#1595d3]" />
                              {svc.name}
                            </span>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-3 w-3 shrink-0 text-[#1595d3] opacity-0 transition-opacity group-hover/item:opacity-100"
                              aria-hidden="true"
                            >
                              <path d="M7 17 17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="group/cta mt-2 flex items-center justify-between rounded-2xl bg-[#020c21] px-4 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#0b1526]"
                      >
                        Not sure where to start? Talk to us
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m13 5 7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <Link
              href="/contact"
              className="group relative hidden items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_26px_rgba(21,149,211,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(21,149,211,0.45)] active:scale-[0.97] sm:inline-flex"
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -z-10 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#231f20] to-[#1595d3] transition-all duration-400 ease-out group-hover:h-80 group-hover:w-80"
              />
              <span className="relative inline-flex h-4 items-center justify-center overflow-hidden">
                <span className="transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  Contact Us
                </span>
                <span className="absolute left-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  Contact Us
                </span>
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>

            <button
              type="button"
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              onClick={() => {
                setMobileNavOpen((prev) => {
                  if (prev) setMobileServicesOpen(false);
                  return !prev;
                });
              }}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#020c21]/10 bg-white/70 text-[#020c21] transition-all duration-300 hover:bg-white hover:text-[#1595d3] active:scale-90 md:hidden"
            >
              <span className="nav-toggle-bars" data-open={mobileNavOpen} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          <span aria-hidden="true" className="nav-progress">
            <span ref={navProgressRef} />
          </span>
        </div>

        {mobileNavOpen && (
          <div
            aria-hidden="true"
            onClick={() => {
              setMobileNavOpen(false);
              setMobileServicesOpen(false);
            }}
            className="fixed inset-0 -z-10 bg-[#020c21]/25 backdrop-blur-[2px] md:hidden"
          />
        )}

        <div
          aria-hidden={!mobileNavOpen}
          className={`nav-mobile-panel mt-2.5 overflow-hidden rounded-3xl border border-white/75 bg-white/95 shadow-[0_24px_60px_rgba(28,52,92,0.22)] backdrop-blur-2xl md:hidden ${
            mobileNavOpen ? "is-open" : ""
          }`}
        >
          <nav className="flex max-h-[calc(100vh-7rem)] flex-col gap-1 overflow-y-auto p-3" aria-label="Mobile">
            {mobileNav.map((link, linkIndex) =>
              link.label === "Services" ? (
                <div key={link.label} className="flex flex-col">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    tabIndex={mobileNavOpen ? 0 : -1}
                    style={{ transitionDelay: mobileNavOpen ? `${70 + linkIndex * 45}ms` : "0ms" }}
                    className={`nav-mobile-item flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      mobileServicesOpen
                        ? "bg-[#1595d3]/10 text-[#020c21]"
                        : "text-[#4d5b77] hover:bg-[#1595d3]/10 hover:text-[#020c21]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-4 w-4 text-[#1595d3] transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      mobileServicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-1 flex flex-col gap-0.5 rounded-2xl border border-[#020c21]/5 bg-[#f7f9fc] p-2">
                        {serviceLinks.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            onClick={() => {
                              setMobileNavOpen(false);
                              setMobileServicesOpen(false);
                            }}
                            tabIndex={mobileNavOpen && mobileServicesOpen ? 0 : -1}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[#4d5b77] transition-colors hover:bg-white hover:text-[#020c21]"
                          >
                            <span className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1595d3]" />
                              {svc.name}
                            </span>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-3 w-3 text-[#1595d3]/70"
                              aria-hidden="true"
                            >
                              <path d="M7 17 17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          onClick={() => {
                            setMobileNavOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          tabIndex={mobileNavOpen && mobileServicesOpen ? 0 : -1}
                          className="mt-1 flex items-center justify-between rounded-xl bg-[#020c21] px-3 py-2 text-xs font-semibold text-white"
                        >
                          <span>Explore all services</span>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14" />
                            <path d="m13 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setMobileNavOpen(false);
                    setMobileServicesOpen(false);
                  }}
                  tabIndex={mobileNavOpen ? 0 : -1}
                  style={{ transitionDelay: mobileNavOpen ? `${70 + linkIndex * 45}ms` : "0ms" }}
                  className="nav-mobile-item flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[#4d5b77] hover:bg-[#1595d3]/10 hover:text-[#020c21]"
                >
                  {link.label}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#1595d3]"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
