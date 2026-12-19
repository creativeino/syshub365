"use client";

import { useEffect } from "react";

/** Observes `.reveal` sections on the homepage and triggers entrance transitions once in view. */
export default function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 80px" }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("pending");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach(el => el.classList.remove("pending"));
    };
  }, []);

  return null;
}
