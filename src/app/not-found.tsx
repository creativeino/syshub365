import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f8fc] text-[#020c21]">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#1595d3]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-[28rem] w-[28rem] rounded-full bg-[#020c21]/10 blur-3xl"
      />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-4 pb-20 pt-32 sm:px-6 lg:px-10">
        <section className="service-intro w-full items-center">
          <div>
            <p className="service-kicker">Error 404 • Route not found</p>
            <PageHeading intro="Lost in" emphasis="Space." />
            <p className="max-w-xl text-[#4d5b77]">
              The page you&apos;re looking for has moved, been renamed, or doesn&apos;t exist on this
              coordinate. Let&apos;s get you back to solid ground.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(21,149,211,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(21,149,211,0.42)]"
              >
                <span>Back to Home</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 5 7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-full border border-[#020c21]/15 bg-white/80 px-6 py-3 text-sm font-semibold text-[#020c21] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1595d3]/40 hover:bg-white hover:text-[#1595d3]"
              >
                Explore Projects
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold text-[#4d5b77] transition-colors hover:text-[#1595d3]"
              >
                Contact Support →
              </Link>
            </div>
          </div>

          {/* 404 Interactive-style Glassmorphic Illustration */}
          <div className="service-art" aria-hidden="true">
            <span className="service-art-ring" />
            <span className="service-art-ring service-art-ring--2" />

            <div className="service-art-card flex flex-col items-center justify-center gap-3 p-6">
              <div className="flex items-center gap-2 rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#1595d3]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#1595d3]" />
                Signal Lost
              </div>

              <svg
                viewBox="0 0 240 130"
                fill="none"
                className="w-full max-w-[230px] drop-shadow-[0_12px_24px_rgba(21,149,211,0.18)]"
              >
                {/* Broken connection / orbit */}
                <path
                  d="M28 96C52 44 102 22 154 32"
                  stroke="#1595d3"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
                <path
                  d="M178 44C198 58 210 78 214 98"
                  stroke="#020c21"
                  strokeOpacity="0.2"
                  strokeWidth="2"
                  strokeDasharray="4 5"
                  strokeLinecap="round"
                />

                {/* 404 Stylized Digits */}
                <text
                  x="120"
                  y="84"
                  textAnchor="middle"
                  fill="url(#grad404)"
                  fontSize="64"
                  fontWeight="800"
                  letterSpacing="-3"
                  fontFamily="var(--font-sora), sans-serif"
                >
                  404
                </text>

                {/* Floating nodes */}
                <circle cx="38" cy="40" r="6" fill="#1595d3" fillOpacity="0.22" />
                <circle cx="38" cy="40" r="2.5" fill="#1595d3" />
                <circle cx="204" cy="34" r="8" fill="#020c21" fillOpacity="0.08" />
                <circle cx="204" cy="34" r="3" fill="#020c21" />

                <defs>
                  <linearGradient id="grad404" x1="30" y1="20" x2="210" y2="100" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#020c21" />
                    <stop offset="55%" stopColor="#1595d3" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="flex w-full items-center justify-between rounded-xl border border-[#020c21]/10 bg-[#f4f8fc]/90 px-3 py-2 text-[11px] font-medium text-[#4d5b77]">
                <span>status: 404_NOT_FOUND</span>
                <span className="font-semibold text-[#1595d3]">syshub365</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
