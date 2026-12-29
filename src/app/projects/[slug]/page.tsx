import ButtonLabel from "@/components/ButtonLabel";
import BackLink from "@/components/BackLink";
import ServiceArt from "../../services/ServiceArt";
import Link from "next/link";
import Image from "next/image";
import ProjectPreview from "./ProjectPreview";
import { notFound } from "next/navigation";
import cases from "@/data/caseStudies.json";
import PageHeading from "@/components/PageHeading";

const projectIcons: Record<string, string> = {
  instranz: "M2 13l8-3V5q2-6 4 0v5l8 3v2l-8-1v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 1Z",
  vrlogic: "M5 5h14q3 0 3 4v7q0 3-4 3h-2l-4-4-4 4H5q-3 0-3-3V9q0-4 3-4ZM6 11h2m8 0h2",
  nexusai: "M12 3l9 15H3ZM12 3v10m-9 5 9-5 9 5M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  "obvis-ai-medical-intelligence": "M2 12h5l3-8 4 16 3-8h5",
  "passion-profit": "M3 20h18M5 16l5-6 4 3 7-9m-6 0h6v6",
  adresta: "M12 5a7 7 0 1 0 .01 0M8 6l1-5h6l1 5M8 18l1 5h6l1-5M12 8v4l3 2",
  "greenlight-consulting": "M2 3h8v6H2zM14 15h8v6h-8zM10 6h8v6m-3-3 3 3 3-3M6 9v9h5",
  algotrader: "M3 3v18h18M7 10v6m5-10v7m5-9v6M5 12h4m1-3h4m1-3h4",
  "eximport-hub": "M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  cretronix: "M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18",
  wagtails: "M12 11c-4 0-10 9-5 10l5-1 5 1c5-1-1-10-5-10ZM4 8a2 2 0 1 0 .01 0M9 3a2 2 0 1 0 .01 0M15 3a2 2 0 1 0 .01 0M20 8a2 2 0 1 0 .01 0",
  "punjabi-touch": "M3 3v5q0 4 6 0V3M6 3v18M18 21V3q-5 4-4 11h4",
  "swiss-beauty-salon": "M12 21Q1 20 2 9q10 1 10 12Zm0 0q11-1 10-12-10 1-10 12ZM8 11q0-5 4-9 4 4 4 9",
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = cases.find((item) => item.slug === slug);
  if (!project) notFound();
  return { title: `${project.title} Case Study | SysHub365`, description: project.description };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = cases.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = cases[index];
  const next = cases[(index + 1) % cases.length];

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink href="/projects#portfolio" label="All Projects" />
        <section className="service-intro">
          <div>
            <p className="service-kicker">{project.category}</p>
            <PageHeading intro="Case study" emphasis={project.title} />
            <p>{project.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              {project.website && (
                <a href={project.website} target="_blank" rel="noopener noreferrer" className="hero-button inline-flex"><ButtonLabel>Visit Website
                  <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 18 18 6M6 6h12v12" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span></ButtonLabel></a>
              )}
              <a href="#overview" className="hero-button inline-flex"><ButtonLabel>Project overview ↓</ButtonLabel></a>
            </div>
          </div>
          <ServiceArt scene="portfolio" cover={`/projects/${project.image}.webp`} icon={projectIcons[slug]} />
        </section>
        <section id="overview" className="grid scroll-mt-28 gap-10 py-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="mb-5 text-3xl font-light tracking-tight">Project <strong className="font-semibold">overview</strong></h2>
            <p className="leading-8 text-[#4d5b77]">{project.overview}</p>
            <p className="mt-5 leading-8 text-[#4d5b77]">{project.overviewDetail}</p>
          </div>
          <aside className="glass-surface self-start rounded-3xl p-6">
            <h2 className="mb-4 text-lg font-semibold">Technologies used</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => <li key={tech} className="rounded-full border border-sky-100 bg-white px-3 py-2 text-sm text-sky-900">{tech}</li>)}
            </ul>
          </aside>
        </section>
        <ProjectPreview title={project.title}>
          <Image
            src={`/projects/${project.image}.webp`}
            alt={`${project.title} — ${project.category}`}
            width={project.group === "Design" ? 1024 : 1366}
            height={slug === "algotrader" ? 655 : project.group === "Design" ? 768 : 643}
            sizes="(max-width: 1100px) 94vw, 1366px"
            className="h-auto w-full rounded-2xl shadow-[0_16px_48px_rgba(28,52,92,0.12)] sm:rounded-3xl"
          />
        </ProjectPreview>
        <h2 className="mt-6 mb-7 text-3xl font-light tracking-tight">Key <strong className="font-semibold">features</strong></h2>
        <ol className="grid gap-5 md:grid-cols-2">
          {project.features.map((feature, i) => {
            const [name, ...detail] = feature.split(": ");
            return (
              <li key={feature} className="group relative">
                <div className="glass-surface mask-inner-round h-full p-6 pr-20 transition-all duration-300 group-hover:border-[#1595d3]/35 group-hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
                  <h3 className="font-semibold transition-colors duration-300 group-hover:text-[#1595d3]">{name}</h3>
                  {detail.length > 0 && <p className="mt-2 text-sm leading-6 text-[#4d5b77]">{detail.join(": ")}</p>}
                </div>
                <span aria-hidden="true" className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
                  <span aria-hidden="true" className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 group-hover:scale-100 group-focus-within:scale-100 motion-reduce:transition-none" />
                  <span className="font-semibold">{String(i + 1).padStart(2, "0")}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <section className="mt-16 rounded-3xl border border-white bg-white/85 px-6 py-12 text-center shadow-[0_24px_64px_rgba(28,52,92,0.1)]">
          <h2 className="text-3xl font-light tracking-tight">Planning a <strong className="font-semibold">similar project?</strong></h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link className="hero-button inline-flex" href="/contact"><ButtonLabel arrow>Start a Project</ButtonLabel></Link>
            <Link className="hero-button inline-flex" href={`/projects/${next.slug}`}><ButtonLabel>Next case study · {next.title} →</ButtonLabel></Link>
          </div>
        </section>
      </main>
    </div>
  );
}
