import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import NotFoundArt from "./NotFoundArt";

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

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-10">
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

          <NotFoundArt />
        </section>
      </main>
    </div>
  );
}
