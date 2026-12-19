import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";
import pages from "@/data/legal.json";
import BackLink from "./BackLink";
import PageHeading from "./PageHeading";
import ServiceArt from "@/app/services/ServiceArt";

export default function LegalPage({ route }: { route: keyof typeof pages }) {
  const page = pages[route];
  const privacy = route === "privacy";
  const related = privacy ? "terms" : "privacy";
  const contact = page.sections[3];

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink />
        <section className="service-intro">
          <div>
            <p className="service-kicker">Last updated {page.updated}</p>
            <PageHeading intro={privacy ? "Privacy" : "Terms of"} emphasis={privacy ? "Policy" : "Service"} />
            <p>{page.intro}</p>
          </div>
          <ServiceArt scene={route} />
        </section>
        <div className="grid gap-5 lg:grid-cols-3">
          {page.sections.slice(0, 3).map(({ heading, text }, index) => (
            <section key={heading} className="group relative">
              <div className="glass-surface mask-inner-round h-full p-7 transition-shadow hover:shadow-xl">
                <h2 className="mb-5 min-h-14 pr-14 text-xl font-bold tracking-tight transition-colors group-hover:text-sky-700">{heading}</h2>
                <p className="leading-7 text-[#4d5b77]">{text}</p>
              </div>
              <span aria-hidden="true" className="glass-surface absolute top-0 right-0 grid size-[54px] place-items-center rounded-full font-semibold text-sky-700 transition group-hover:scale-110 group-hover:text-white">
                <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform group-hover:scale-100" />
                0{index + 1}
              </span>
            </section>
          ))}
        </div>
        <section className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-sky-900/10 pt-10">
          <div className="max-w-xl">
            <h2 className="mb-2 text-2xl font-bold tracking-tight">{contact.heading}</h2>
            <p className="leading-7 text-[#4d5b77]">{contact.text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link className="hero-button inline-flex" href="/contact"><ButtonLabel arrow>{page.action}</ButtonLabel></Link>
            <Link className="hero-button inline-flex" href={`/${related}`}><ButtonLabel>{pages[related].title} →</ButtonLabel></Link>
          </div>
        </section>
      </main>
    </div>
  );
}
