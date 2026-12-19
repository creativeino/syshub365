"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);

/**
 * Global smooth-scroll (Lenis), scoped hero parallax,
 * rAF-throttled glass spotlight, and subtle magnetic CTA physics.
 */
export default function MotionProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const heroElRef = useRef<HTMLElement | null>(null);
  const parallaxElsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    let resizeRaf = 0;
    let registerRaf = 0;
    let pointerRaf = 0;
    let lastHeroP = -1;
    let pendingPointer: { x: number; y: number; target: HTMLElement } | null = null;

    const refreshTargets = () => {
      heroElRef.current = document.querySelector<HTMLElement>("[data-hero-parallax]");
      parallaxElsRef.current = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      lastHeroP = -1;
    };

    const updateScrollVars = (scrollY: number) => {
      const vh = window.innerHeight || 1;
      const heroEl = heroElRef.current;
      if (heroEl && heroEl.isConnected) {
        const heroP = clamp(scrollY / vh, 0, 1.15);
        if (Math.abs(heroP - lastHeroP) > 0.0005) {
          lastHeroP = heroP;
          heroEl.style.setProperty("--hero-p", heroP.toFixed(4));
        }
      }

      // Update visible [data-parallax] elements relative to viewport center
      const els = parallaxElsRef.current;
      if (els.length === 0) return;

      const rects: (DOMRect | null)[] = new Array(els.length);
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el.isConnected) {
          rects[i] = null;
          continue;
        }
        rects[i] = el.getBoundingClientRect();
      }

      for (let i = 0; i < els.length; i++) {
        const rect = rects[i];
        if (!rect || rect.bottom < -220 || rect.top > vh + 220) continue;
        const el = els[i];
        const speed = parseFloat(el.dataset.parallax || "0");
        if (!speed) continue;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = clamp(centerOffset * speed, -120, 120);
        el.style.setProperty("--py", `${shift.toFixed(1)}px`);
      }
    };

    lenis.on("scroll", ({ scroll }) => {
      updateScrollVars(scroll);
    });

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    refreshTargets();
    updateScrollVars(window.scrollY);
    rafId = window.requestAnimationFrame(raf);

    const onParallaxRegister = () => {
      if (registerRaf) return;
      registerRaf = window.requestAnimationFrame(() => {
        registerRaf = 0;
        refreshTargets();
        updateScrollVars(lenis.scroll);
      });
    };
    window.addEventListener("parallax:register", onParallaxRegister);

    // Keep Lenis in sync with dynamic layout height changes
    const ro = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        lenis.resize();
        refreshTargets();
        updateScrollVars(lenis.scroll);
      });
    });
    ro.observe(document.body);

    // Pause Lenis when modals lock body scroll
    const syncScrollLock = () => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const mo = new MutationObserver(syncScrollLock);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });

    // Smoothly handle in-page hash anchor links
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -96, duration: 1.05 });
    };
    document.addEventListener("click", onClick);

    // rAF-throttled glass spotlight + subtle magnetic button pull (mouse pointers only)
    let activeMagBtn: HTMLElement | null = null;
    const flushPointer = () => {
      pointerRaf = 0;
      const ev = pendingPointer;
      pendingPointer = null;
      if (!ev) return;

      const glass = ev.target.closest<HTMLElement>(".glass-surface");
      if (glass) {
        const rect = glass.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const x = ((ev.x - rect.left) / rect.width) * 100;
          const y = ((ev.y - rect.top) / rect.height) * 100;
          glass.style.setProperty("--mx", `${x.toFixed(1)}%`);
          glass.style.setProperty("--my", `${y.toFixed(1)}%`);
        }
      }

      const btn = ev.target.closest<HTMLElement>(".hero-button");
      if (activeMagBtn && activeMagBtn !== btn) {
        activeMagBtn.style.setProperty("--mag-x", "0px");
        activeMagBtn.style.setProperty("--mag-y", "0px");
        activeMagBtn = null;
      }
      if (btn && !btn.hasAttribute("disabled") && !btn.classList.contains("hero-button-card")) {
        const rect = btn.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const dx = (ev.x - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (ev.y - (rect.top + rect.height / 2)) / (rect.height / 2);
          btn.style.setProperty("--mag-x", `${clamp(dx * 4.5, -5, 5).toFixed(2)}px`);
          btn.style.setProperty("--mag-y", `${clamp(dy * 2.5, -3, 3).toFixed(2)}px`);
          activeMagBtn = btn;
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      pendingPointer = { x: e.clientX, y: e.clientY, target };
      if (!pointerRaf) pointerRaf = window.requestAnimationFrame(flushPointer);
    };

    const onPointerLeave = () => {
      if (activeMagBtn) {
        activeMagBtn.style.setProperty("--mag-x", "0px");
        activeMagBtn.style.setProperty("--mag-y", "0px");
        activeMagBtn = null;
      }
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });

    // Disable Lenis cleanly if user toggles reduced motion live
    const onMotionChange = () => {
      if (mq.matches) {
        lenis.destroy();
        lenisRef.current = null;
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    };
    mq.addEventListener("change", onMotionChange);

    return () => {
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("parallax:register", onParallaxRegister);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      ro.disconnect();
      mo.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (registerRaf) window.cancelAnimationFrame(registerRaf);
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll smoothly & refresh targets on route changes
  useEffect(() => {
    const lenis = lenisRef.current;
    heroElRef.current = document.querySelector<HTMLElement>("[data-hero-parallax]");
    parallaxElsRef.current = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!lenis) return;

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        window.requestAnimationFrame(() => lenis.scrollTo(target, { offset: -96, immediate: true }));
        return;
      }
    }
    lenis.scrollTo(0, { immediate: true });
    window.requestAnimationFrame(() => lenis.resize());
  }, [pathname]);

  return null;
}
