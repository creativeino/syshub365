import styles from "./Phone.module.css";
import ButtonLabel from "@/components/ButtonLabel";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ContactSection from "@/components/ContactSection";

export const metadata = { title: "Contact — Karachi, Pakistan" };

export default function ContactPage() {
  return (
    <div className={`${styles.page} min-h-screen bg-[#f4f8fc] text-[#020c21]`}>
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-16 sm:px-6 lg:px-10">
        <BackLink />
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="service-kicker mb-3">Contact SysHub365</p>
            <PageHeading intro="Let’s talk about" emphasis="your project." />
          </div>
          <div className="mb-5 max-w-md">
            <p className="mb-4 leading-7 text-slate-600">Talk to our Karachi team about your idea, your timeline or an existing product that needs attention.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#brief" className="hero-button inline-flex"><ButtonLabel>Write a brief ↓</ButtonLabel></a>
              <a href="tel:+923356660365" className="font-semibold text-sky-800 hover:underline">+92 335 6660365</a>
            </div>
          </div>
        </header>
        <ContactSection standalone />
      </main>
    </div>
  );
}
