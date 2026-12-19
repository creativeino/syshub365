"use client";

import ButtonLabel from "@/components/ButtonLabel";
import { useState } from "react";
import styles from "./Contact.module.css";

export default function InquiryForm() {
  const [channel, setChannel] = useState("Email");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  return (
    <form id="brief" className={styles.form} onChange={() => setOpened(false)} onSubmit={(event) => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      const body = encodeURIComponent([
        String(fields.get("message")).trim(), "",
        "Service: " + fields.get("service"),
        "Timeline: " + fields.get("timeline"),
        "Name: " + fields.get("name"),
        "Email: " + fields.get("email"),
        "Phone: " + fields.get("phone"),
      ].join("\n"));
      setOpened(true);
      if (channel === "Email") {
        window.location.href = `mailto:hello@syshub365.com?subject=Project%20inquiry&body=${body}`;
      } else {
        window.open(`https://wa.me/923356660365?text=${body}`, "_blank", "noopener,noreferrer");
      }
    }}>
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Project inquiry</h2>
        <p className="mt-1 text-sm text-slate-600">Choose where to review and send your brief.</p>
      </div>
      <div role="group" aria-label="Send via" className={styles.switch}>
        {["Email", "WhatsApp"].map(item => (
          <button type="button" key={item} aria-pressed={channel === item} onClick={() => { setChannel(item); setOpened(false); }}>{item}</button>
        ))}
      </div>
      <div className={styles.pair}>
        <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" placeholder="Ali Raza" /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required pattern="(?=(?:[^0-9]*[0-9]){7,})[+0-9 \(\)\-]{7,24}" placeholder="+92 300 0000000" /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="ali@example.com" /></label>
      <fieldset>
        <legend>Project type</legend>
        <div className={styles.times}>
          {["Web App", "AI Integration", "Mobile App", "ERP / CRM", "Other"].map(option => (
            <label key={option}><input type="radio" name="service" value={option} defaultChecked={option === "Web App"} /><span>{option}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Target timeline</legend>
        <div className={styles.times}>
          {["Under 1 month", "1–3 months", "3–6 months", "Flexible"].map(option => (
            <label key={option}><input type="radio" name="timeline" value={option} defaultChecked={option === "Flexible"} /><span>{option}</span></label>
          ))}
        </div>
      </fieldset>
      <label>Project brief
        <textarea name="message" required maxLength={1200} value={message} rows={4} onChange={e => setMessage(e.target.value)} placeholder="What are you building, who will use it, and how can we help?" />
        <span className="text-right text-xs font-normal text-slate-500">{message.length} / 1,200</span>
      </label>
      <button className="hero-button inline-flex" disabled={message.length > 0 && !message.trim()} type="submit"><ButtonLabel arrow>Continue to {channel}</ButtonLabel></button>
      <p role="status" className="text-center text-sm text-slate-600">
        {opened ? <>Send the draft in your app. If it didn’t open, contact <a className="underline" href="mailto:hello@syshub365.com">hello@syshub365.com</a>.</> : "You’ll review the message before sending it."}
      </p>
    </form>
  );
}
