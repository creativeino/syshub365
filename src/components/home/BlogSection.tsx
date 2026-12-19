import ButtonLabel from "@/components/ButtonLabel";
import blogPosts from "@/data/blogPosts.json";
import Image from "next/image";
import Link from "next/link";

/** Insights & engineering articles preview cards with split hover reveal and Next Image optimization. */
export default function BlogSection() {
  return (
    <section id="blog" className="reveal py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Insights</p>
          <h2 className="mb-3 text-3xl font-medium tracking-tight text-[#020c21] sm:text-4xl">
            Latest <strong className="font-extrabold">Articles.</strong>
          </h2>
          <p className="text-base leading-relaxed text-[#4d5b77]">
            Practical guides to software architecture, design and delivery from our team.
          </p>
        </div>
        <Link
          href="/blog"
          className="hero-button inline-flex"
        >
          <ButtonLabel arrow>View All Articles</ButtonLabel>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {blogPosts.slice(0, 2).map((post) => (
          <Link
            key={post.title}
            href={post.href}
            className="blog-card group glass-surface relative flex flex-col overflow-hidden rounded-3xl border border-white/60 transition-all duration-500 hover:border-[#1595d3]/40 hover:shadow-[0_24px_54px_rgba(21,149,211,0.18)] sm:h-[350px] sm:flex-row"
          >
            {/* Stacked on phones, full-bleed image that splits on hover from sm up */}
            <div className="blog-card-media relative h-52 w-full shrink-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-full sm:group-hover:w-[44%]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 ease-out sm:group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#020c21]/92 via-[#020c21]/40 to-transparent transition-opacity duration-400 sm:group-hover:opacity-0"
              />
              <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-[#020c21]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {post.category}
              </span>
              <div className="blog-card-overlay absolute inset-x-0 bottom-0 hidden p-6 transition-all duration-400 sm:block sm:group-hover:translate-y-4 sm:group-hover:opacity-0">
                <div className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
                  <span>{post.date}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#7dd3fc]/60" />
                  <span>{post.read}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">{post.title}</h3>
                <p className="mt-1.5 line-clamp-1 text-xs text-white/80">{post.excerpt}</p>
              </div>
            </div>

            {/* Details: always visible on phones/touch, slides in on hover from sm up */}
            <div className="blog-card-panel flex min-w-0 flex-1 flex-col justify-between p-5 transition-all duration-500 sm:p-6 sm:opacity-0 sm:group-hover:opacity-100">
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#4d5b77]">
                  <span>{post.date}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#4d5b77]/40" />
                  <span>{post.read}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug tracking-tight text-[#020c21] transition-colors duration-300 group-hover:text-[#1595d3] sm:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4d5b77] sm:text-sm">{post.excerpt}</p>
              </div>

              <span className="hero-button hero-button-small hero-button-card inline-flex mt-4 w-fit"><ButtonLabel>Read more
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg></ButtonLabel></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
