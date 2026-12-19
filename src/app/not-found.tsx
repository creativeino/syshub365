import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import NotFoundArt from "./NotFoundArt";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f8fc] text-[#020c21]">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(21,149,211,0.16)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(2,12,33,0.1)_0%,transparent_70%)]"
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
                className="hero-button inline-flex"
              >
                <ButtonLabel><span>Back to Home</span>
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
                </svg></ButtonLabel>
              </Link>

              <Link
                href="/projects"
                className="hero-button inline-flex"
              >
                <ButtonLabel>Explore Projects</ButtonLabel>
              </Link>

              <Link
                href="/contact"
                className="hero-button inline-flex"
              >
                <ButtonLabel>Contact Support →</ButtonLabel>
              </Link>
            </div>
          </div>

          <NotFoundArt />
        </section>
      </main>
    </div>
  );
}
