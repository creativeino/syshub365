import Image from "next/image";
import Link from "next/link";
import Newsletter from "./Newsletter";
import styles from "./SiteFooter.module.css";

const links = [
  ["About us", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" aria-label="SysHub365 home" className="inline-block">
              <Image src="/syshub-rgb.svg" width={156} height={44} alt="SysHub365" className="h-auto w-40" />
            </Link>
            <p className="mt-4 max-w-xs">Software engineering, product design and AI solutions from Karachi, Pakistan.</p>
            <div className={styles.socials}>
              {[
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/syshub365/",
          path: (
            <>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </>
          ),
        },
        {
          label: "Facebook",
          href: "https://web.facebook.com/profile.php?id=61588992526864",
          path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />,
        },
        {
          label: "X",
          href: "https://www.x.com/syshub365",
          path: (
            <path d="M3 3h5l13 18h-5ZM21 3l-7.5 8.5M3 21l7.5-8.5" />
          ),
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/syshub365/",
          path: (
            <>
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </>
          ),
        },
      ].map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"  aria-hidden="true">
            {social.path}
          </svg>
        </a>
      ))}
            </div>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div className={styles.contact}>
            <h3>Get in touch</h3>
            <a href="mailto:hello@syshub365.com">hello@syshub365.com</a>
            <a href="tel:+923356660365">+92 335 6660365</a>
            <a href="https://wa.me/923356660365" target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a className="mt-2" href="https://www.google.com/maps/search/?api=1&amp;query=Maymar+Tower+Gulshan-e-Maymar+Karachi" target="_blank" rel="noreferrer">
              A-407, Maymar Tower, Sector X-2,<br />Gulshan-e-Maymar, Karachi ↗
            </a>
          </div>
          <div className={styles.updates}>
            <h3>Engineering updates</h3>
            <p>Get new articles and project news from our team.</p>
            <Newsletter />
          </div>
        </div>
        <div className={styles.legal}>
          <small>© 2026 SysHub365. All rights reserved.</small>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <a href="#site-top" className={styles.top}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
