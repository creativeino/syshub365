const ecosystems = [
  { name: "Amazon Web Services", src: "/logo-amazon.svg" },
  { name: "Microsoft Azure", src: "/azure-2.svg" },
  { name: "Microsoft", src: "/microsoft-6.svg" },
  { name: "IBM", src: "/ibm.svg" },
  { name: "Oracle", src: "/oracle-logo.svg" },
  { name: "Cisco", src: "/cisco-2.svg" },
  { name: "Adobe", src: "/adobe-2.svg" },
  { name: "Next.js", src: "/next.svg" },
  { name: "Vercel", src: "/vercel.svg" },
];

/** Scrolling ecosystem & cloud technology marquee built from local SVG brand assets. */
export default function PartnerMarquee() {
  return (
    <section aria-label="Platforms and cloud ecosystems" className="py-6 sm:py-8">
      <div className="glass-surface rounded-3xl border border-white/60 px-4 py-5 sm:px-8 sm:py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4d5b77]">
            Built on enterprise cloud &amp; modern web stacks
          </p>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1595d3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1595d3]" />
            99.95% production uptime target
          </span>
        </div>

        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track items-center gap-10 py-1 sm:gap-14">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              >
                {ecosystems.map((item) => (
                  <div
                    key={`${dupIdx}-${item.name}`}
                    className="flex h-9 shrink-0 items-center justify-center opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  >
                    <img
                      src={item.src}
                      alt={dupIdx === 0 ? item.name : ""}
                      className="h-6 w-auto max-w-[110px] object-contain sm:h-7"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
