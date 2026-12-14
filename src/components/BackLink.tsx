import Link from "next/link";

export default function BackLink({ href = "/", label = "Back to Home" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="group relative isolate mb-6 inline-flex min-h-11 items-center gap-3 overflow-hidden rounded-full border border-[#1595d3]/25 bg-white/85 py-1.5 pr-5 pl-1.5 text-sm font-semibold text-[#102b47] shadow-sm transition hover:border-transparent hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#020c21] to-[#1595d3] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" />
      <span className="grid size-8 place-items-center rounded-full bg-sky-100 text-sky-800 group-hover:bg-white">
        <svg aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </svg>
      </span>
      {label}
    </Link>
  );
}
