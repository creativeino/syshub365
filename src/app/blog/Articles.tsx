"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import posts from "@/data/blogPosts.json";

const categories = ["All", ...new Set(posts.map(post => post.category))];

export default function Articles() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const articles = posts.filter(post =>
    (category === "All" || post.category === category) &&
    [post.title, post.category, post.excerpt].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section id="articles" className="scroll-mt-28 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl font-light tracking-tight">Latest <strong className="font-semibold">articles</strong></h2>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search articles" placeholder="Search articles…" className="w-full rounded-full border border-sky-200 bg-white px-5 py-3 focus:outline-sky-600 sm:max-w-xs" />
      </div>
      <div role="group" aria-label="Article topics" className="my-6 flex flex-wrap gap-2">
        {categories.map(name => (
          <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)} className="min-h-11 cursor-pointer rounded-full border border-sky-100 bg-white px-4 text-sm font-semibold transition hover:border-sky-400 aria-pressed:bg-[#020c21] aria-pressed:text-white">{name}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{articles.length} articles found</p>
      {!articles.length && <p className="py-12 text-center">No matching articles. <button type="button" className="cursor-pointer text-sky-700 underline" onClick={() => { setCategory("All"); setQuery(""); }}>Clear filters</button></p>}
      <div className="grid gap-6 md:grid-cols-2">
        {articles.map(post => (
          <Link href={post.href} key={post.slug} className="group relative rounded-3xl focus-visible:outline-sky-700">
            <article className="glass-surface mask-inner-round flex h-full flex-col">
              <div className="relative aspect-[2/1] overflow-hidden">
                <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 580px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
                {post === posts[0] && <span className="absolute top-4 left-4 rounded-full bg-[#020c21] px-4 py-2 text-xs font-semibold text-white">Featured</span>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-sky-800">{post.category} · {post.date} · {post.read}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight transition-colors group-hover:text-sky-700">{post.title}</h3>
                <p className="my-4 leading-7 text-slate-600">{post.excerpt}</p>
                <span className="mt-auto self-start rounded-full border border-sky-200 bg-white px-5 py-2 text-sm font-semibold group-hover:bg-gradient-to-r group-hover:from-[#020c21] group-hover:to-[#1595d3] group-hover:text-white">Read article ↗</span>
              </div>
            </article>
            <span aria-hidden="true" className="glass-surface absolute top-0 right-0 grid size-[54px] place-items-center rounded-full text-2xl text-sky-700 transition group-hover:scale-110 group-hover:text-white">
              <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 group-hover:scale-100" />↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
