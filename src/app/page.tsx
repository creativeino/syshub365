import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import PageHeading from "@/components/PageHeading";
import BlogSection from "@/components/home/BlogSection";
import CountUp from "@/components/home/CountUp";
import HeroBackgroundVideo from "@/components/home/HeroBackgroundVideo";
import ProcessShowcase from "@/components/home/ProcessShowcase";
import ProjectsCarousel from "@/components/home/ProjectsCarousel";
import RevealObserver from "@/components/home/RevealObserver";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import SolutionsShowcase from "@/components/home/SolutionsShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import Link from "next/link";

const stats = [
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
];

export default function Home() {
  return (
    <div className="relative z-10">
      <RevealObserver />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <HeroBackgroundVideo />

        <section className="relative z-10 mx-auto flex min-h-screen w-[min(1220px,92vw)] flex-col justify-center pb-14 pt-28 sm:pt-32">
          <div className="max-w-3xl">
            <div className="flex flex-col items-start">
              <div className="glass-surface hero-anim delay-1 mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#4d5b77]">
                <span className="h-2 w-2 rounded-full bg-[#1595d3]" />
                <span>Premium Development Studio · Karachi, Pakistan</span>
              </div>

              <PageHeading intro="Software Development" emphasis="That Drives Growth." className="hero-anim delay-2" />

              <p className="hero-anim delay-3 mb-8 max-w-xl text-base leading-relaxed text-[#2f3d57] sm:text-lg">
                SYSHUB365 is a software development company in Karachi, Pakistan. From fast-moving startups to
                established enterprises, we engineer scalable web applications, AI integrations, mobile apps, and
                digital platforms that deliver real business results.
              </p>

              <div className="hero-anim delay-4 flex flex-wrap gap-3.5">
                <Link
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
                </Link>

                <Link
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
                </Link>
              </div>

              <div className="hero-anim delay-5 mt-10 flex flex-wrap items-center gap-6 border-t border-[#0f182f]/10 pt-6 sm:gap-8">
                <div>
                  <p className="text-2xl font-light text-[#020c21]">8+ years</p>
                  <p className="text-xs text-[#4d5b77]">of experience</p>
                </div>
                <div className="h-8 w-px bg-[#0f182f]/15" />
                <div>
                  <p className="text-2xl font-light text-[#020c21]">150+</p>
                  <p className="text-xs text-[#4d5b77]">projects shipped</p>
                </div>
                <div className="h-8 w-px bg-[#0f182f]/15" />
                <div>
                  <p className="text-sm font-medium italic text-[#020c21]">
                    &ldquo;Quality is not an act, it is a habit.&rdquo;
                  </p>
                  <p className="text-xs text-[#4d5b77]">The SysHub365 Ethos</p>
                </div>
              </div>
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
            {stats.map((stat, idx) => (
              <div key={stat.label} style={{ transitionDelay: `${idx * 90}ms` }} className="group reveal relative">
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
                    <path d={stat.icon} />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services with Category Filter + Expand Toggle */}
        <ServicesShowcase />

        {/* Interactive ERP & CRM Solutions */}
        <SolutionsShowcase />

        {/* Process with 3D Isometric Stack */}
        <ProcessShowcase />

        {/* Featured Projects 3D Coverflow + Quick Grid + Case Study Modal */}
        <ProjectsCarousel />

        {/* Balanced 2 + 6 Testimonials */}
        <TestimonialsSection />

        {/* Insights / Articles */}
        <BlogSection />

        {/* Contact Section with 3D Phone & Brief Form */}
        <ContactSection />
      </main>
    </div>
  );
}
