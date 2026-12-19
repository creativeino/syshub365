import ButtonLabel from "@/components/ButtonLabel";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import Globe from "./Globe";
import TeamArt from "./TeamArt";
import TechCore from "@/components/art/TechCore";
import AboutSection from "@/components/AboutSection";
import Link from "next/link";

export const metadata = {
  title: "About SysHub365 | Software Engineering in Karachi",
  description:
    "Meet the Karachi engineering team behind SysHub365 and learn how we architect, build, secure, and scale digital systems for clients worldwide.",
};

const trackRecord = [
  { metric: "8+ Years", label: "Engineering Delivery", detail: "Shipping production web, mobile, cloud & AI systems since day one." },
  { metric: "150+", label: "Projects Shipped", detail: "Across SaaS, fintech, healthcare, logistics & global commerce." },
  { metric: "99%", label: "Client Satisfaction", detail: "Built on long-term retainers, repeat builds & transparent sprints." },
  { metric: "100%", label: "Client IP Ownership", detail: "Full ownership of source code, cloud accounts & design files." },
];

const values = [
  [
    "Precision",
    "We sweat the edge cases, database constraints, latency budgets, and UX states that separate reliable production systems from brittle demos.",
    "M12 2v5m0 10v5M2 12h5m10 0h5M12 4a8 8 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0",
  ],
  [
    "Collaboration",
    "You work directly with the senior engineers, architects, and designers building your product—inside your Slack, GitHub, and sprint rhythm.",
    "M8 4a4 4 0 1 0 .01 0M2 21v-2a6 5 0 0 1 12 0v2M16 4a4 4 0 0 1 0 8m1 3q5 0 5 6",
  ],
  [
    "Innovation",
    "We adopt AI, cloud automation, and modern frameworks only where they create measurable operational speed or revenue lift—never hype.",
    "M9 18h6m-5 4h4M9 15C9 12 5 12 5 8a7 7 0 0 1 14 0c0 4-4 4-4 7",
  ],
  [
    "Security",
    "Least-privilege access, encrypted data flows, peer code review, and OWASP verification are built into every sprint from commit one.",
    "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6",
  ],
];

const engineeringStandards = [
  {
    num: "01",
    title: "Senior-Led Architecture, Never Blind Outsourcing",
    description:
      "Every engagement is scoped and overseen by senior technical leads who map your database schema, API boundaries, and security posture before sprint execution begins.",
  },
  {
    num: "02",
    title: "Weekly Live Demos & Staging Verification",
    description:
      "You never wait months to see progress. Every 1–2 week sprint ships working features to a private staging URL so stakeholders review and refine continuously.",
  },
  {
    num: "03",
    title: "Your Repos, Your Cloud, Zero Lock-In",
    description:
      "All commits land directly in your organization's GitHub/GitLab repositories, with clean TypeScript, automated tests, Terraform configs, and handover documentation.",
  },
  {
    num: "04",
    title: "Post-Launch Reliability & Long-Term Ownership",
    description:
      "Launch is the beginning of real user feedback. We set up uptime probes, error telemetry, CI/CD rollbacks, and structured SLA support to keep systems fast.",
  },
];

const industries = [
  {
    sector: "Fintech & Payments",
    focus: "Reconciliation ledgers, KYC onboarding, Stripe/FX gateways & strict audit trails.",
  },
  {
    sector: "Logistics & Supply Chain",
    focus: "Multi-hub ERP inventory, fleet/freight tracking, RFID warehouse sync & route intelligence.",
  },
  {
    sector: "B2B SaaS & AI Platforms",
    focus: "Multi-tenant web platforms, citation-grounded RAG agents, billing & embedded analytics.",
  },
  {
    sector: "E-Commerce & Retail",
    focus: "High-speed headless storefronts, 1-page checkouts, POS/3PL webhooks & conversion CRO.",
  },
  {
    sector: "Healthcare & Compliance",
    focus: "Role-gated patient/clinician portals, encrypted records & privacy-first data workflows.",
  },
  {
    sector: "Enterprise Operations",
    focus: "Custom CRMs, executive BI warehouses, cloud migrations & Microsoft/SaaS governance.",
  },
];

const globalCoverage = [
  {
    region: "GCC & MENA (UAE, KSA, Qatar)",
    window: "Full Same-Day Overlap",
    detail: "Real-time collaboration throughout your entire workday from kickoff through production support.",
  },
  {
    region: "UK & Continental Europe",
    window: "5–6 Hours Daily Overlap",
    detail: "Dedicated morning-to-afternoon sprint standups, PR reviews, and live stakeholder demos.",
  },
  {
    region: "North America (EST / CST)",
    window: "Morning Overlap + Overnight Shipping",
    detail: "Live morning alignment calls followed by overnight engineering output ready in your inbox each morning.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink />

        {/* Hero */}
        <section className="service-intro">
          <div>
            <p className="service-kicker">About SysHub365</p>
            <PageHeading intro="Meet the team" emphasis="behind SysHub365." />
            <p>
              We bring senior software engineers, product designers, cloud architects, and AI specialists together to build reliable, revenue-driving digital systems for ambitious companies worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link className="hero-button inline-flex" href="/services"><ButtonLabel arrow>Explore our services</ButtonLabel></Link>
              <Link
                className="hero-button inline-flex"
                href="/projects"
              >
                <ButtonLabel>View case studies →</ButtonLabel>
              </Link>
            </div>
          </div>
          <TeamArt />
        </section>

        {/* Track Record Metrics Strip */}
        <section aria-label="Company track record" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trackRecord.map((item) => (
            <div key={item.label} className="glass-surface rounded-3xl p-6">
              <p className="text-3xl font-bold tracking-tight text-[#1595d3]">
                {item.metric}
              </p>
              <p className="mt-1 text-sm font-bold text-[#020c21]">{item.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4d5b77]">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        {/* Technical Partners Overview */}
        <AboutSection />

        {/* How We Deliver / Engineering Standards */}
        <section className="mt-8">
          <div className="mb-8 grid items-center gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
              How We Work
            </p>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Built for trust, <strong className="font-extrabold">engineered to last.</strong>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5b77]">
              Great software agencies don&apos;t disappear behind account managers. Here is the engineering discipline behind every SysHub365 engagement.
            </p>
          </div>
          <div className="mx-auto w-full max-w-md"><TechCore /></div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {engineeringStandards.map((item) => (
              <div key={item.num} className="glass-surface rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#020c21] text-xs font-bold text-white">
                    {item.num}
                  </span>
                  <h3 className="text-base font-bold text-[#020c21]">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4d5b77]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values & Culture */}
        <section className="mt-16">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
            Core principles
          </p>
          <h2 className="mb-8 text-3xl font-medium tracking-tight sm:text-4xl">
            Our values <strong className="font-extrabold">&amp; culture.</strong>
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map(([title, description, path], index) => (
              <article className="group relative" key={title}>
                <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                  <span className="mb-3 text-[10px] font-bold tracking-widest text-[#1595d3]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d5b77]">
                    {description}
                  </p>
                </div>
                <span className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 group-hover:scale-100"
                  />
                  <svg
                    aria-hidden="true"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  >
                    <path d={path} />
                  </svg>
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Industries & Domain Expertise */}
        <section className="mt-16">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
              Domain Depth
            </p>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Industries we <strong className="font-extrabold">build for.</strong>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5b77]">
              Eight years of cross-sector delivery means we already understand the compliance rules, edge cases, and operational bottlenecks in your market.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <div key={ind.sector} className="glass-surface rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#020c21]">{ind.sector}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                  {ind.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Local Roots, Global Reach & Timezone Coverage */}
        <section className="my-16 border-y border-sky-900/10 py-12">
          <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr] md:gap-14">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Global Delivery
              </p>
              <h2 className="text-3xl font-bold tracking-tight">
                Local roots, global reach
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-[#4d5b77]">
                Headquartered in Karachi with 8+ years of hands-on product delivery, our engineering teams collaborate daily with startups and enterprises across the UAE, Saudi Arabia, the UK, Europe, and North America.
              </p>
            <address className="mt-6 flex gap-4 text-sm leading-6 text-[#4d5b77] not-italic">
              <svg
                width="44"
                height="44"
                className="shrink-0 rounded-full bg-sky-100 p-2.5 text-sky-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <strong className="text-base text-[#020c21]">Karachi headquarters</strong>
                <br />
                A-407, Maymar Tower, Sector X-2
                <br />
                Gulshan-e-Maymar, Karachi, Pakistan
                <br />
                <a
                  className="mt-2 inline-block font-semibold text-sky-700 hover:underline"
                  href="https://www.google.com/maps/search/?api=1&query=Maymar+Tower+Gulshan-e-Maymar+Karachi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Maps ↗
                </a>
              </div>
            </address>
            </div>
            <Globe />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {globalCoverage.map((tz) => (
              <div key={tz.region} className="glass-surface rounded-2xl p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  {tz.window}
                </p>
                <h3 className="mt-1.5 text-sm font-bold text-[#020c21]">{tz.region}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4d5b77]">
                  {tz.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="glass-surface relative isolate overflow-hidden rounded-3xl px-6 py-10 text-center sm:p-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,#dff4ff,transparent_45%),radial-gradient(ellipse_at_top_right,#e2f5ff,transparent_42%)]"
          />
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
            What are you <strong className="font-extrabold">building?</strong>
          </h2>
          <p className="mx-auto mt-3 max-w-lg leading-relaxed text-[#4d5b77]">
            Tell us about your product roadmap, timeline, and engineering bottlenecks—we&apos;ll respond within 1 business day with clear next steps.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="hero-button inline-flex"
            >
              <ButtonLabel arrow>Start a Project</ButtonLabel>
            </Link>
            <Link
              href="/services"
              className="hero-button inline-flex"
            >
              <ButtonLabel>View Services</ButtonLabel>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
