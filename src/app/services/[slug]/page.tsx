import ButtonLabel from "@/components/ButtonLabel";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ServiceScene from "./ServiceScene";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";
import { getServiceResearch } from "@/data/serviceDetailsResearch";

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const [titleStart, ...rest] = service.title.split(" ");
  const titleEnd = rest.join(" ");

  const relatedServices = servicesData
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => Number(b.category === service.category) - Number(a.category === service.category))
    .slice(0, 6);

  const research = getServiceResearch(service.slug, service.title);

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">

      <main className="relative overflow-x-clip px-4 pb-20 pt-28 sm:px-6">
        {/* Ambient Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(21,149,211,0.16)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-28 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.28)_0%,transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl">
          <BackLink href="/services#catalog" label="All Services" />

          <section className="service-intro">
              <div>
                <p className="service-kicker">{service.category}</p>
                <PageHeading intro={titleStart} emphasis={titleEnd} />
                <p>{service.shortDesc}</p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link href={`/contact?service=${service.slug}`} className="hero-button inline-flex"><ButtonLabel arrow>Discuss your project</ButtonLabel></Link>
                  <a className="hero-button inline-flex" href="#tech-stack"><ButtonLabel>Tech stack ↓</ButtonLabel></a>
                </div>
              </div>
              <ServiceScene slug={service.slug} />
            </section>
            <nav className="service-index" aria-label="Service sections">
              <a href="#overview">Overview</a>
              <a href="#features">Capabilities</a>
              <a href="#challenges">Challenges</a>
              <a href="#deliverables">Deliverables</a>
              <a href="#approach">Approach</a>
              <a href="#engagement">Engagement</a>
              <a href="#faq">FAQ</a>
            </nav>

            {/* Executive Research Brief & Scope Benchmarks */}
            <section id="overview" className="mx-auto mt-6 max-w-5xl scroll-mt-28">
              <div className="glass-surface rounded-3xl p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1595d3]/15 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                    Executive Research &amp; Scope Brief
                  </p>
                  <span className="rounded-full border border-[#1595d3]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#020c21]">
                    Typical Timeline: {research.engagementTimeline}
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#020c21]">
                  {research.executiveBrief}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4d5b77]">
                  {service.heroDescription}
                </p>

                <div className="mt-6 grid gap-4 border-t border-[#1595d3]/15 pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#4d5b77]">
                      Best Suited For
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#020c21]">
                      {research.idealFor}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#4d5b77]">
                      Standards &amp; Benchmarks
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {research.standards.map((std) => (
                        <span
                          key={std}
                          className="rounded-full border border-[#1595d3]/20 bg-white/90 px-3 py-1 text-xs font-semibold text-[#1595d3]"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Detailed Core Capabilities */}
          <section id="features" className="mt-14 scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Engineering &amp; Domain Depth
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Core <strong className="font-semibold">Capabilities.</strong>
              </h2>
              <p className="mt-2 text-sm text-[#4d5b77]">
                Every capability below is scoped, architected, and tested around real operational edge cases in {service.title.toLowerCase()}.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {research.capabilities.length > 0
                ? research.capabilities.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className="glass-surface flex flex-col rounded-2xl p-6 transition hover:border-[#1595d3]/35"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1595d3]/12 text-xs font-bold text-[#1595d3]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-sm font-bold text-[#020c21]">{cap.title}</h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[#4d5b77]">{cap.detail}</p>
                    </div>
                  ))
                : service.coreFeatures.map((feature, idx) => (
                    <div
                      key={feature}
                      className="glass-surface flex items-center gap-3.5 rounded-2xl p-5 transition hover:border-[#1595d3]/35"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1595d3]/12 text-xs font-bold text-[#1595d3]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-[#020c21]">{feature}</span>
                    </div>
                  ))}
            </div>
          </section>

          {/* Industry Challenges & Engineering Solutions */}
          {research.challenges.length > 0 && (
            <section id="challenges" className="mt-16 scroll-mt-28">
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                  Problem Diagnostics
                </p>
                <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                  Common Bottlenecks &amp; <strong className="font-semibold">How We Solve Them.</strong>
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {research.challenges.map((item, idx) => (
                  <div
                    key={item.challenge}
                    className="glass-surface flex flex-col justify-between rounded-3xl p-6"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-rose-600">
                        Challenge 0{idx + 1}
                      </span>
                      <h3 className="mt-2 text-sm font-bold leading-snug text-[#020c21]">
                        {item.challenge}
                      </h3>
                    </div>
                    <div className="mt-4 border-t border-[#1595d3]/15 pt-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                        SysHub365 Solution
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4d5b77]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Concrete Deliverables & Handover Artifacts */}
          <section id="deliverables" className="mt-16 scroll-mt-28">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Tangible Artifacts &amp; IP Ownership
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Key <strong className="font-semibold">Deliverables.</strong>
              </h2>
              <p className="mt-2 text-sm text-[#4d5b77]">
                Everything handed over to your team during and at the completion of a {service.title} engagement—with 100% client ownership.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {research.deliverables.map((del, idx) => (
                <div key={del.artifact} className="glass-surface rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#020c21] text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-[#020c21]">{del.artifact}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4d5b77]">
                    {del.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Our Proven Approach */}
          <section id="approach" className="mt-16">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Methodology
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Our Proven <strong className="font-semibold">Approach.</strong>
              </h2>
              <p className="mt-2 text-sm text-[#4d5b77]">
                How we plan and deliver your project, step by step.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.approach.map((step) => (
                <article key={step.step} className="group relative">
                  <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-16 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                    <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                      {step.description}
                    </p>
                  </div>
                  <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-xs font-bold text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 ease-out group-hover:scale-100"
                    />
                    {step.step}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Engagement Models */}
          <section id="engagement" className="mt-16 scroll-mt-28">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                How We Work Together
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Engagement <strong className="font-semibold">Models.</strong>
              </h2>
              <p className="mt-2 text-sm text-[#4d5b77]">
                Flexible delivery structures designed around your timeline, internal team, and governance requirements.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="glass-surface rounded-3xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  Model 01 · Fixed Scope
                </span>
                <h3 className="mt-2 text-base font-bold text-[#020c21]">
                  Milestone-Based Delivery
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                  Ideal for well-defined {service.title.toLowerCase()} builds, MVPs, and system integrations with a clear budget, timeline, and acceptance criteria.
                </p>
              </div>
              <div className="glass-surface rounded-3xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  Model 02 · Embedded
                </span>
                <h3 className="mt-2 text-base font-bold text-[#020c21]">
                  Dedicated Sprint Team
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                  Cross-functional engineers, designers, and QA working in 2-week agile sprints alongside your product leads for continuous iteration.
                </p>
              </div>
              <div className="glass-surface rounded-3xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">
                  Model 03 · Retainer
                </span>
                <h3 className="mt-2 text-base font-bold text-[#020c21]">
                  Advisory &amp; Managed SLA
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                  Ongoing architecture reviews, performance optimization, security patching, and priority support after your system goes live.
                </p>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section id="advantages" className="mt-16">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                The SysHub365 Advantage
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Why <strong className="font-semibold">Choose Us.</strong>
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {service.whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="glass-surface rounded-3xl p-6 transition hover:border-[#1595d3]/35"
                >
                  <h3 className="text-base font-bold text-[#020c21]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Stack */}
          <section id="tech-stack" className="mt-16 scroll-mt-28">
            <div className="glass-surface rounded-3xl p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Technologies
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Tech <strong className="font-semibold">Stack.</strong>
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#1595d3]/20 bg-white/85 px-4 py-2 text-xs font-semibold text-[#020c21] shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Domain-Specific FAQ */}
          <section id="faq" className="mt-16 scroll-mt-28">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Buyer &amp; Technical Questions
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Frequently Asked <strong className="font-semibold">Questions.</strong>
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {research.faqs.map((faq) => (
                <div key={faq.question} className="glass-surface rounded-2xl p-6">
                  <h3 className="text-sm font-bold text-[#020c21]">{faq.question}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="mt-16 overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-[0_24px_64px_rgba(28,52,92,0.1)] backdrop-blur-2xl sm:p-12">
            <h2 className="text-2xl font-light tracking-tight text-[#020c21] sm:text-4xl">
              Ready to transform your business with our{" "}
              <strong className="font-semibold">expertise?</strong>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4d5b77] sm:text-base">
              Get in touch with our specialists today to discuss your project requirements and receive a detailed consultation.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/contact?service=${service.slug}`}
                className="hero-button inline-flex"
              >
                <ButtonLabel>Start Your Project</ButtonLabel>
              </Link>
              <Link
                href="/services"
                className="hero-button inline-flex"
              >
                <ButtonLabel>View All Services</ButtonLabel>
              </Link>
            </div>
          </section>

          {/* Keep Exploring */}
          <section className="mt-16">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Keep Exploring
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                More <strong className="font-semibold">Services.</strong>
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <article data-service key={rel.slug} className="group relative">
                  <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                    <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4d5b77]">
                      {rel.shortDesc}
                    </p>
                    <div className="mt-auto pt-5">
                      <Link
                        href={`/services/${rel.slug}`}
                        className="hero-button hero-button-small inline-flex"
                      >
                        <ButtonLabel arrow>Explore More</ButtonLabel>
                      </Link>
                    </div>
                  </div>
                  <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white">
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
                      <path d={rel.icon} />
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
