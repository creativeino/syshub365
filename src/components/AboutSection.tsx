import Image from "next/image";
import Parallax from "./Parallax";

export default function AboutSection({ animate = false }: { animate?: boolean }) {
  return (
    <section id="about" className={animate ? "reveal py-16" : "py-16"}>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="group relative lg:col-span-5">
          <div className="relative h-[420px] overflow-hidden rounded-3xl">
            <Parallax speed={animate ? 52 : undefined} className="absolute -inset-6">
              <Image
                src="/about-team.jpg"
                alt="SYSHUB365 Engineering Team"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Parallax>
          </div>
          <Parallax
            speed={animate ? -44 : undefined}
            className="glass-surface float-card absolute left-4 top-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 transition-transform duration-300 hover:scale-105"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#1595d3]" />
            <div>
              <p className="text-sm font-semibold text-[#020c21]">150+ Projects</p>
              <p className="text-xs text-[#4d5b77]">Delivered Globally</p>
            </div>
          </Parallax>
          <Parallax
            speed={animate ? 58 : undefined}
            className="glass-surface float-card-delayed absolute bottom-4 right-4 rounded-2xl px-4 py-3 transition-transform duration-300 hover:scale-105"
          >
            <p className="text-sm font-semibold text-[#020c21]">Top 1% Talent</p>
            <p className="text-xs text-[#4d5b77]">99% Client Satisfaction</p>
          </Parallax>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1595d3]">About Us</p>
            <h2 className="mb-3 text-3xl font-medium tracking-tight text-[#020c21] sm:text-4xl">
              Your Dedicated <strong className="font-extrabold">Technical Partners.</strong>
            </h2>
            <p className="text-base leading-relaxed text-[#4d5b77]">
              Our engineers, designers and AI specialists work alongside your team. We start by understanding your customers, your goals and the problems you want to solve.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Transparent Communication",
                desc: "No hidden costs or technical jargon. Clear sprint visibility from kickoff to launch.",
              },
              {
                title: "Top 1% Engineering Talent",
                desc: "Rigorous vetting for excellence across full-stack web, mobile, and AI architecture.",
              },
              {
                title: "Strict Quality Assurance",
                desc: "We combine automated tests with manual checks before each release.",
              },
              {
                title: "Delivery Planning",
                desc: "We plan work in short sprints and flag risks to the schedule early.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`glass-surface ${animate ? "reveal" : ""} rounded-3xl p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/70 hover:shadow-xl`}
              >
                <span className="mb-2 inline-block text-[11px] font-bold tracking-widest text-[#1595d3]">
                  0{idx + 1}
                </span>
                <h3 className="mb-1.5 text-base font-semibold text-[#020c21]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4d5b77]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
