import Image from "next/image";
import Link from "next/link";

const testimonials = [
  {
    quote:
      "SysHub365 delivered our complex web app ahead of schedule. The quality of the code and the attention to design were simply outstanding.",
    name: "Sarah Jenkins",
    role: "CEO, TechFlow",
    avatar: "/testimonials/sarah-jenkins.jpg",
    metric: "Ahead of schedule",
  },
  {
    quote:
      "Their AI integration completely automated our customer support triage. We saved hundreds of hours within the first month.",
    name: "Marcus Thorne",
    role: "VP Operations, NeuralSync",
    avatar: "/testimonials/marcus-thorne.jpg",
    metric: "Hundreds of hours saved",
  },
  {
    quote:
      "Finding a development agency that truly understands both enterprise architecture and beautiful UI is rare. SysHub365 does both, perfectly.",
    name: "Aisha Rahman",
    role: "Founder, OmniStore",
    avatar: "/testimonials/aisha-rahman.jpg",
    metric: "Enterprise + UI",
  },
  {
    quote:
      "Our payments platform needed a rebuild without a single day of downtime. They planned the migration down to the minute and shipped it cleanly.",
    name: "Daniel Okafor",
    role: "CTO, Paystream",
    avatar: "/testimonials/daniel-okafor.jpg",
    metric: "Zero downtime",
  },
  {
    quote:
      "They treated our patient portal like their own product. Compliance reviews that usually stall us for weeks were handled before we asked.",
    name: "Priya Nair",
    role: "Head of Product, Medix Health",
    avatar: "/testimonials/priya-nair.jpg",
    metric: "Compliance-ready",
  },
  {
    quote:
      "Fleet tracking across three countries, one dashboard. The team understood logistics operations better than vendors we had paid far more to.",
    name: "Tomás Herrera",
    role: "Director, Northwind Logistics",
    avatar: "/testimonials/tomas-herrera.jpg",
    metric: "Multi-country rollout",
  },
  {
    quote:
      "Clear sprints, honest estimates, no surprises on the invoice. After two failed agencies, that alone was worth the switch.",
    name: "Hana Suzuki",
    role: "COO, Kite Retail",
    avatar: "/testimonials/hana-suzuki.jpg",
    metric: "On-time, on-budget",
  },
  {
    quote:
      "They rebuilt our storefront in six weeks and conversion jumped 38%. The handover documentation was better than anything our own team had written.",
    name: "Liam Fischer",
    role: "Head of E-commerce, Northlane",
    avatar: "/testimonials/liam-fischer.jpg",
    metric: "+38% conversion",
  },
];

function TestimonialCard({
  item,
  featured = false,
}: {
  item: (typeof testimonials)[number];
  featured?: boolean;
}) {
  return (
    <figure className="group relative h-full">
      <div
        className={`glass-surface mask-inner-round relative flex h-full flex-col border-white/60 p-6 pr-20 transition-all duration-300 hover:border-[#1595d3]/35 ${
          featured ? "bg-white/65 sm:p-7 sm:pr-24" : ""
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-[#1595d3]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, s) => (
              <svg
                key={s}
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            ))}
          </div>
          <span className="whitespace-nowrap rounded-full border border-[#1595d3]/25 bg-[#1595d3]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#1595d3]">
            {item.metric}
          </span>
        </div>

        <blockquote className={`font-semibold leading-relaxed text-[#231f20] ${featured ? "text-base" : "text-sm"}`}>
          <span aria-hidden="true" className="mr-0.5 text-[#1595d3]">
            &ldquo;
          </span>
          {item.quote}
          <span aria-hidden="true" className="ml-0.5 text-[#1595d3]">
            &rdquo;
          </span>
        </blockquote>

        <figcaption className="mt-auto flex items-center gap-3 border-t border-[#231f20]/10 pt-4">
          <Image
            src={item.avatar}
            alt={item.name}
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-white/80 object-cover shadow-[0_6px_16px_rgba(28,52,92,0.16)]"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#231f20]">{item.name}</p>
            <p className="text-[10px] uppercase leading-snug tracking-wider text-[#4d5b77]">{item.role}</p>
          </div>
        </figcaption>
      </div>

      <div className="glass-surface absolute right-0 top-0 grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full text-[#1595d3] transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(21,149,211,0.35)]">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-br from-[#231f20] to-[#1595d3] transition-transform duration-300 ease-out group-hover:scale-100"
        />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
        </svg>
      </div>
    </figure>
  );
}

/** Balanced 2+6 client testimonials grid with zero orphan cells across breakpoints. */
export default function TestimonialsSection() {
  const featuredPair = testimonials.slice(0, 2);
  const gridSix = testimonials.slice(2);

  return (
    <section id="testimonials" className="reveal py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">Client Success</p>
          <h2 className="mb-3 text-3xl font-light tracking-tight text-[#020c21] sm:text-4xl">
            Don&apos;t Just Take Our <strong className="font-semibold">Word For It.</strong>
          </h2>
          <p className="text-base leading-relaxed text-[#4d5b77]">
            Real feedback from the teams we build with, from the first sprint to global launch.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-2xl font-bold tracking-tight text-[#231f20]">150+</p>
            <p className="text-[11px] uppercase tracking-widest text-[#4d5b77]">Projects delivered</p>
          </div>
          <div className="h-10 w-px bg-[#231f20]/10" />
          <div className="text-right">
            <p className="text-2xl font-bold tracking-tight text-[#231f20]">99%</p>
            <p className="text-[11px] uppercase tracking-widest text-[#4d5b77]">Client satisfaction</p>
          </div>
        </div>
      </div>

      {/* Top 2 Featured Cards */}
      <div className="mb-5 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
        {featuredPair.map((t) => (
          <TestimonialCard key={t.name} item={t} featured />
        ))}
      </div>

      {/* Balanced 6-Card Grid (3x2 on desktop, 2x3 on tablet) */}
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {gridSix.map((t) => (
          <TestimonialCard key={t.name} item={t} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/60 bg-white/45 px-6 py-4 backdrop-blur-md sm:flex-row">
        <p className="text-sm text-[#4d5b77]">
          <strong className="font-semibold text-[#231f20]">Building something similar?</strong> Talk to the team behind
          these builds.
        </p>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#231f20] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#1595d3]"
        >
          Start a Project
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
