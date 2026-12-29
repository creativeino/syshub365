import ButtonLabel from "@/components/ButtonLabel";
import BackLink from "@/components/BackLink";
import cases from "@/data/caseStudies.json";
import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import ServiceArt from "../services/ServiceArt";
import Gallery from "./Gallery";

export const metadata = {
  title: "Projects & Case Studies | SysHub365",
  description: "Explore SysHub365 projects in software, AI, brand identity and print design.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink />
        <section className="service-intro">
          <div>
            <p className="service-kicker">Our portfolio</p>
            <PageHeading intro="Engineering" emphasis="Excellence." />
            <p>See how we help teams route shipments, interpret medical data and build brands, from the first sketch to launch.</p>
            <a className="hero-button inline-flex" href="#portfolio"><ButtonLabel>Explore projects ↓</ButtonLabel></a>
          </div>
          <ServiceArt scene="portfolio" cover={`/projects/${cases[0].image}.webp`} icon="M3 5h7l2 3h9v12H3ZM8 14l2 2 5-5" />
        </section>
        <Gallery projects={cases.map(({ title, slug, image, group, category, cardSummary }) => (
          { title, slug, image, group, category, cardSummary }
        ))} />
        <section className="mt-16 rounded-3xl border border-white/80 bg-white/85 px-6 py-12 text-center shadow-[0_24px_64px_rgba(28,52,92,0.1)]">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Have a project <strong className="font-extrabold">in mind?</strong></h2>
          <p className="my-5 text-[#4d5b77]">Share your goals and timeline with our team.</p>
          <Link className="hero-button inline-flex" href="/contact"><ButtonLabel arrow>Get a Quote</ButtonLabel></Link>
        </section>
      </main>
    </div>
  );
}
