"use client";

import styles from "./SiteFooter.module.css";

export default function Newsletter() {
  return (
    <form className={styles.form} onSubmit={(event) => {
      event.preventDefault();
      const email = new FormData(event.currentTarget).get("email");
      const body = encodeURIComponent(`Please subscribe ${email} to SysHub365 engineering updates.`);
      window.location.href = `mailto:hello@syshub365.com?subject=Newsletter%20request&body=${body}`;
    }}>
      <div>
        <input type="email" name="email" autoComplete="email" required aria-label="Newsletter email" placeholder="Your email address" />
        <button aria-label="Request newsletter by email" type="submit">→</button>
      </div>
      <small>Send your request in your email app.</small>
    </form>
  );
}
