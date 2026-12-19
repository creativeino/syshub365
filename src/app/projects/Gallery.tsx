"use client";

import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import type cases from "@/data/caseStudies.json";

type Project = Omit<(typeof cases)[number], "description" | "overview" | "overviewDetail" | "features" | "tech">;

export default function Gallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = projects.filter(({ group, title, category, cardSummary }) =>
    (filter === "All" || group === filter) &&
    [title, category, cardSummary].some(value => value.toLowerCase().includes(search))
  );
  return (
    <section id="portfolio" aria-label="Project gallery" className="scroll-mt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {["All", "AI", "Platforms", "Design"].map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
              className="hero-button hero-button-small inline-flex">
              {name}
            </button>
          ))}
        </div>
        <div className="flex w-full items-center gap-4 sm:w-auto">
          <span role="status" className="shrink-0 text-sm text-slate-600">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
          <input type="search" aria-label="Search projects" placeholder="Search projects…" value={query}
            onChange={event => setQuery(event.target.value)}
            className="min-w-0 flex-1 rounded-full border border-sky-200 bg-white px-5 py-3 focus:outline-sky-600" />
        </div>
      </div>
      {!visible.length && (
        <div className="flex flex-wrap items-center justify-center gap-4 py-12">
          No matching projects.
          <button className="hero-button inline-flex" type="button" onClick={() => { setFilter("All"); setQuery(""); }}>
            <ButtonLabel>Clear filters</ButtonLabel>
          </button>
        </div>
      )}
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
                <h2 className="mt-2 text-2xl font-bold tracking-tight transition-colors group-hover:text-[#1595d3]">{title}</h2>
                <p className="mt-2 mb-5 text-sm leading-6 text-[#4d5b77]">{cardSummary}</p>
                <span className="hero-button hero-button-small hero-button-card inline-flex mt-auto self-start"><ButtonLabel arrow>Full Case Study</ButtonLabel></span>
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
