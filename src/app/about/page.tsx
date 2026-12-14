import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import Globe from "./Globe";
import AboutSection from "@/components/AboutSection";
import Link from "next/link";

export const metadata = {
  title: "About SysHub365 | Software Engineering in Karachi",
  description: "Meet the Karachi team behind SysHub365 and learn how we design, build and test software for clients around the world.",
};

const values = [
  ["Precision", "We pay attention to the details in every release.", "M12 2v5m0 10v5M2 12h5m10 0h5M12 4a8 8 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0"],
  ["Collaboration", "We work alongside your team and share responsibility for the outcome.", "M8 4a4 4 0 1 0 .01 0M2 21v-2a6 5 0 0 1 12 0v2M16 4a4 4 0 0 1 0 8m1 3q5 0 5 6"],
  ["Innovation", "We explore where AI and cloud tools can improve your product.", "M9 18h6m-5 4h4M9 15C9 12 5 12 5 8a7 7 0 0 1 14 0c0 4-4 4-4 7"],
  ["Security", "Protecting customer data is part of every design decision.", "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6"],
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink />
        <section className="service-intro">
          <div>
            <p className="service-kicker">About SysHub365</p>
            <PageHeading intro="Meet the team" emphasis="behind SysHub365." />
            <p>We bring software engineers, product designers and AI specialists together to build reliable digital systems for businesses worldwide.</p>
            <Link className="service-jump" href="/services">Explore our services ↗</Link>
          </div>
          <Globe />
        </section>

        <AboutSection />

        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Core principles</p>
          <h2 className="mb-8 text-3xl font-light tracking-tight sm:text-4xl">Our values <strong className="font-semibold">&amp; culture.</strong></h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map(([title, description, path], index) => (
              <article className="group relative" key={title}>
                <div className="glass-surface mask-inner-round flex h-full flex-col p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                  <span className="mb-3 text-[10px] font-bold tracking-widest text-[#1595d3]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-base font-bold tracking-tight text-[#231f20] transition-colors duration-300 group-hover:text-[#1595d3]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d5b77]">{description}</p>
                </div>
                <span className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
                  <span aria-hidden="true" className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 group-hover:scale-100" />
                  <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"><path d={path} /></svg>
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="my-14 grid items-center gap-7 border-y border-sky-900/10 py-9 md:grid-cols-[1.5fr_1fr] md:gap-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Local roots, global reach</h2>
            <p className="mt-3 max-w-xl leading-7 text-[#4d5b77]">With 8+ years of experience, our Karachi team has built software for healthcare, fintech, e-commerce and SaaS. Today we work with teams around the world from the same city.</p>
          </div>
          <address className="flex gap-4 text-sm leading-6 text-[#4d5b77] not-italic">
            <svg width="44" height="44" className="shrink-0 rounded-full bg-sky-100 p-2.5 text-sky-700" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <strong className="text-base text-[#020c21]">Karachi headquarters</strong><br />
              A-407, Maymar Tower, Sector X-2<br />
              Gulshan-e-Maymar, Karachi, Pakistan<br />
              <a className="mt-2 inline-block font-semibold text-sky-700 hover:underline" href="https://www.google.com/maps/search/?api=1&amp;query=Maymar+Tower+Gulshan-e-Maymar+Karachi">Open in Maps ↗</a>
            </div>
          </address>
        </section>

        <section className="relative isolate overflow-hidden rounded-3xl border border-white/80 bg-white/85 px-6 py-10 text-center shadow-[0_24px_64px_rgba(28,52,92,0.1)] backdrop-blur-2xl sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,#dff4ff,transparent_45%),radial-gradient(ellipse_at_top_right,#e2f5ff,transparent_42%)]" />
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">What are you <strong className="font-semibold">building?</strong></h2>
          <p className="mx-auto mt-3 max-w-lg leading-relaxed text-[#4d5b77]">Tell us about your idea, your timeline and where you need help.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-full bg-[#020c21] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700">Start a Project ↗</Link>
            <Link href="/services" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold transition hover:border-sky-300 hover:text-sky-700">View Services</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
