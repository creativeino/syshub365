"use client";

import { useEffect, useRef, useState } from "react";

const directLines = ["+92 335 6660365", "+92 332 3487941"];
const contactCard = "data:text/vcard;charset=utf-8," + encodeURIComponent([
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:SYSHUB365;;;;",
  "FN:SYSHUB365",
  "ORG:SYSHUB365",
  ...directLines.map((line) => "TEL;TYPE=WORK,VOICE:" + line.replaceAll(" ", "")),
  "EMAIL;TYPE=WORK:hello@syshub365.com",
  "END:VCARD",
  "",
].join("\r\n"));

export default function ContactPhone() {
  const [activeLine, setActiveLine] = useState(directLines[0]);
  const copyTimer = useRef<number | undefined>(undefined);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  return (
    <div
      className="contact-stage"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const stage = event.currentTarget;
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        stage.style.setProperty("--phone-tilt", `rotateX(${-y * 9}deg) rotateY(${x * 10}deg)`);
        stage.style.setProperty("--glint", `${x * 55}%`);
      }}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty("--phone-tilt")}
      onPointerCancel={(event) => event.currentTarget.style.removeProperty("--phone-tilt")}
    >
      <div className="contact-device">
        <span className="phone-speaker" aria-hidden="true" />
        <div className="contact-display">
          <div aria-hidden="true" className="relative flex h-10 items-center justify-between px-6 text-xs font-semibold">
            9:41
            <div className="phone-island absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-black">
              <span className="phone-wave" hidden={copiedPhone === activeLine}>{[0, 1, 2, 3, 4].map((bar) => (
                <i key={bar} style={{ animationDelay: `${bar * -170}ms` }} />
              ))}</span>
              {copiedPhone === activeLine && <span className="island-confirm">Copied</span>}
              <span className="phone-lens" />
            </div>
            <svg viewBox="0 0 70 12" width="58" fill="currentColor">
              <path d="M0 11V8h3v3zm5 0V6h3v5zm5 0V4h3v7zm5 0V1h3v10z" />
              <path d="M22 3Q30 -3 38 3L36 5Q30 .5 24 5ZM25 6Q30 2 35 6L33 8Q30 6 27 8ZM28 9Q30 7.5 32 9L30 11Z" />
              <g transform="translate(17 0)">
              <rect x="26" y="1" width="22" height="10" rx="3" fill="none" stroke="currentColor" />
              <rect x="28" y="3" width="18" height="6" rx="1" />
              <path d="M50 4h2v4h-2z" />
              </g>
            </svg>
          </div>
          <div className="contact-identity flex flex-col items-center pt-3 pb-4">
            <img src="/syshub-rgb.svg" alt="SYSHUB365" className="mb-1 w-40 object-contain" />
            <h3 className="text-[22px] font-semibold tracking-tight">Talk to our team</h3>
            <span className="mt-1 flex items-center gap-2 text-xs font-medium text-[#4d5b77]">
              <span className="size-1.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" />
              Available for projects
            </span>
          </div>
          <div className="phone-dialer">
            <div className="phone-switch" role="group" aria-label="Choose a direct line">
              {directLines.map((line, index) => (
                <button
                  key={line}
                  type="button"
                  aria-pressed={line === activeLine}
                  aria-label={`Line ${index + 1}, ${line}`}
                  onClick={() => setActiveLine(line)}
                >
                  Line {index + 1}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="phone-number">
              <span key={activeLine}>{activeLine}</span>
            </div>
            <div className="flex gap-2">
              <a className="line-action" href={`tel:${activeLine.replaceAll(" ", "")}`} aria-label={`Call ${activeLine}`}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.2.4 2.4.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.6a1 1 0 0 1-.25 1z" />
                </svg>
                Call
              </a>
              <button
                type="button"
                className="line-action"
                data-copied={copiedPhone === activeLine}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(activeLine);
                    setCopiedPhone(activeLine);
                    window.clearTimeout(copyTimer.current);
                    copyTimer.current = window.setTimeout(() => setCopiedPhone(null), 1600);
                  } catch {
                    window.prompt("Copy phone number", activeLine);
                  }
                }}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {copiedPhone === activeLine ? <path d="m4 12 5 5L20 6" /> : (
                    <>
                      <rect x="8" y="8" width="13" height="13" rx="3" />
                      <path d="M4 15H3V5q0-2 2-2h10v1" />
                    </>
                  )}
                </svg>
                <span aria-live="polite">{copiedPhone === activeLine ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
          <a className="phone-chat" href="https://wa.me/923356660365" target="_blank" rel="noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4Z" />
              <path d="M8 8q0 6 8 8M8 8h1l1 2-1 1m4 4 1-1 2 1v1" />
            </svg>
            Chat on WhatsApp
            <span aria-hidden="true" className="ml-auto text-lg">↗</span>
          </a>
          <div className="contact-links">
            {[
              { title: "hello@syshub365.com", href: "mailto:hello@syshub365.com", path: "M3 5h18v14H3zM3 6l9 7 9-7" },
              { title: "Gulshan-e-Maymar, Karachi", href: "https://maps.google.com/?q=Maymar+Tower+Gulshan-e-Maymar+Karachi", path: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z" },
            ].map(({ title, href, path }) => (
              <a key={href} href={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noreferrer" className="flex min-h-14 items-center gap-2 text-xs font-medium hover:text-sky-700">
                <svg aria-hidden="true" className="size-9 shrink-0 rounded-full bg-sky-100 p-2 text-sky-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} />
                </svg>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <div className="text-[11px] text-slate-600">{href.startsWith("mailto:") ? "Email us" : "Open in Maps"}</div>
                  {title}
                </div>
                <span aria-hidden="true" className="ml-auto text-base">↗</span>
              </a>
            ))}
          </div>
          <a className="phone-save" download="SYSHUB365.vcf" href={contactCard}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="9" cy="7" r="4" />
              <path d="M2 21v-2a7 6 0 0 1 14 0v2M19 7v8m-4-4h8" />
            </svg>
            Save contact
          </a>
          <div aria-hidden="true" className="mx-auto mb-2 mt-1 h-1 w-24 rounded-full bg-[#020c21]/70" />
        </div>
      </div>
    </div>
  );
}
