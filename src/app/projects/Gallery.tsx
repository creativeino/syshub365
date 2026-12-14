"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import type cases from "@/data/caseStudies.json";

type Project = Omit<(typeof cases)[number], "description" | "overview" | "overviewDetail" | "features" | "tech">;

export default function Gallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((project) => filter === "All" || project.group === filter);
  return (
    <section id="portfolio" aria-label="Project gallery" className="scroll-mt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {["All", "AI", "Platforms", "Design"].map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
              className="min-h-11 cursor-pointer rounded-full border border-sky-100 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-sky-400 aria-pressed:bg-[#020c21] aria-pressed:text-white">
              {name}
            </button>
          ))}
        </div>
        <span role="status" className="text-sm text-slate-600">{visible.length} projects</span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map(({ title, slug, image, category, cardSummary }, index) => (
          <Link key={slug} href={`/projects/${slug}`}
            className={`group relative rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 ${index === 0 && visible.length % 2 ? "md:col-span-2" : ""}`}>
            <article className="glass-surface mask-inner-round flex h-full flex-col transition-all duration-300 group-hover:border-[#1595d3]/35 group-hover:shadow-[0_18px_44px_rgba(21,149,211,0.14)]">
              <div className="relative h-56 overflow-hidden bg-sky-50 sm:h-72">
                <Image src={`/projects/${image}.webp`} alt="" fill sizes={index === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover object-top motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-wide text-sky-700">{category}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight transition-colors group-hover:text-[#1595d3]">{title}</h2>
                <p className="mt-2 mb-5 text-sm leading-6 text-[#4d5b77]">{cardSummary}</p>
                <span className="relative isolate mt-auto inline-flex self-start items-center justify-center overflow-hidden rounded-full border border-[#1595d3]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#231f20] shadow-sm transition-all duration-300 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(2,12,33,0.28)] group-focus-visible:border-transparent group-focus-visible:text-white motion-reduce:transition-none">
                  <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-60 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] transition-transform duration-400 ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
                  <span className="relative inline-flex h-4 overflow-hidden">
                    {[false, true].map((duplicate) => (
                      <span key={String(duplicate)} aria-hidden={duplicate}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none ${duplicate ? "absolute left-0 top-full" : ""}`}>
                        Full Case Study
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </span>
                    ))}
                  </span>
                </span>
              </div>
            </article>
            <span aria-hidden="true" className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
              <span aria-hidden="true" className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 group-hover:scale-100 group-focus-within:scale-100 motion-reduce:transition-none" />
              <span className="text-2xl">↗</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
