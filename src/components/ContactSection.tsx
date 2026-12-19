import Link from "next/link";
import ContactPhone from "./ContactPhone";
import InquiryForm from "./InquiryForm";
import styles from "./Contact.module.css";

export default function ContactSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="contact" className={styles.section} aria-label="Contact SysHub365">
      {!standalone && (
        <div className="mb-8 text-center">
          <p className="service-kicker mb-3">Contact us</p>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Tell us about <strong className="font-extrabold">your project.</strong></h2>
          <p className="mt-3 text-slate-600">Call our team in Karachi or share a brief by email or WhatsApp.</p>
        </div>
      )}
      <div className={styles.layout}>
        <div className={styles.device}><ContactPhone /></div>
        <InquiryForm />
      </div>
      <div className={styles.office}>
        <div>
          <h3 className="font-semibold text-slate-950">Karachi office</h3>
          <p>A-407, Maymar Tower, Sector X-2, Gulshan-e-Maymar, Karachi, Pakistan</p>
        </div>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Maymar+Tower+Gulshan-e-Maymar+Karachi" target="_blank" rel="noreferrer">Open in Maps ↗</a>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
    </section>
  );
}
