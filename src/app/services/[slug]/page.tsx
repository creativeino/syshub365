import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ServiceArt from "../ServiceArt";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";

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

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">

      <main className="relative overflow-x-clip px-4 pb-20 pt-28 sm:px-6">
        {/* Ambient Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#1595d3]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#7dd3fc]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <BackLink href="/services#catalog" label="All Services" />

          <section className="service-intro">
              <div>
                <p className="service-kicker">{service.category}</p>
                <PageHeading intro={titleStart} emphasis={titleEnd} />
                <p>{service.shortDesc}</p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link href="/contact" className="service-jump">Discuss your project ↗</Link>
                  <a className="font-semibold text-sky-800 hover:underline" href="#tech-stack">Tech stack ↓</a>
                </div>
              </div>
              <ServiceArt icon={service.icon} />
            </section>
            <nav className="service-index" aria-label="Service sections">
              <a href="#features">Features</a>
              <a href="#approach">Approach</a>
              <a href="#advantages">Why SysHub365</a>
              <a href="#tech-stack">Tech stack</a>
            </nav>
            <p className="mx-auto max-w-4xl text-base leading-8 text-slate-700">{service.heroDescription}</p>

            {/* Core Features */}
          <section id="features" className="mt-14">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1595d3]">
                Capabilities
              </p>
              <h2 className="mt-1 text-2xl font-light tracking-tight text-[#020c21] sm:text-3xl">
                Core <strong className="font-semibold">Features.</strong>
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.coreFeatures.map((feature, idx) => (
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
                href="/contact"
                className="rounded-full bg-[#020c21] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1595d3]"
              >
                Start Your Project
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#020c21] transition hover:border-[#1595d3]/40 hover:text-[#1595d3]"
              >
                View All Services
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
                        className="group/btn relative isolate inline-flex items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#231f20] shadow-sm transition-all duration-300 hover:border-transparent hover:text-white hover:shadow-[0_10px_24px_rgba(2,12,33,0.28)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] transition-all duration-400 ease-out group-hover/btn:h-60 group-hover/btn:w-60"
                        />
                        <span className="relative z-10 inline-flex h-4 items-center justify-center overflow-hidden">
                          <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
                            Explore More <span aria-hidden="true">↗</span>
                          </span>
                          <span className="absolute left-0 top-full inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
                            Explore More <span aria-hidden="true">↗</span>
                          </span>
                        </span>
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
