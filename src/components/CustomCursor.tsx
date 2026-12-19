"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "link" | "view" | "text" | "hidden";

interface TrailPoint {
  x: number;
  y: number;
  t: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
  dur: number;
  size: number;
  hue: string;
}

interface Shockwave {
  x: number;
  y: number;
  born: number;
  dur: number;
}

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label[for]';
const TEXT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';
const VIEW_SELECTOR = '[data-cursor="view"], a[href^="/projects/"], a[href^="/blog/"]';
const SPARK_COLORS = ["#f0f9ff", "#7dd3fc", "#38bdf8", "#06b6d4", "#818cf8", "#a78bfa"];

/**
 * Zero-lag SYSHUB365 cursor with live flowing gradients:
 * - Aerodynamic precision arrow filled with a continuously flowing aurora cyan/sky/indigo/navy gradient
 * - Magnetic HUD brackets with flowing gradient borders that wrap exact button/link bounds
 * - Auto-sleeping batched Canvas 2D shifting-gradient comet ribbon + click shockwave & shard sparks
 */
export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    const pointer = pointerRef.current;
    const reticle = reticleRef.current;
    const badge = badgeRef.current;
    if (!canvas || !pointer || !reticle || !badge) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    document.body.classList.add("has-custom-cursor");

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1x CSS pixels: identical soft glow with 4x fewer pixels per frame
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    let targetX = -100;
    let targetY = -100;
    let hudX = -100;
    let hudY = -100;
    let hudW = 30;
    let hudH = 30;
    let targetHudW = 30;
    let targetHudH = 30;
    let badgeX = -100;
    let badgeY = -100;
    let angle = 0;
    let targetAngle = 0;
    let lastX = -100;
    let hasEntered = false;
    let mode: CursorMode = "hidden";
    let lockedEl: Element | null = null;
    let rafId = 0;
    let running = false;

    const trail: TrailPoint[] = [];
    const sparks: Spark[] = [];
    const waves: Shockwave[] = [];
    const MAX_TRAIL = 18;
    const TRAIL_MS = 240;

    const ensureLoop = () => {
      if (running) return;
      running = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const applyMode = (next: CursorMode, el: Element | null = null) => {
      if (mode === next && lockedEl === el) return;
      mode = next;
      lockedEl = next === "link" ? el : null;
      pointer.dataset.mode = next;
      reticle.dataset.mode = next;
      badge.dataset.mode = next;

      if (next !== "link") {
        targetHudW = 32;
        targetHudH = 32;
      }
      ensureLoop();
    };

    const resolveTarget = (raw: EventTarget | null): { mode: CursorMode; el: Element | null } => {
      if (!(raw instanceof Element)) return { mode: "default", el: null };
      if (raw.closest(TEXT_SELECTOR)) return { mode: "text", el: null };

      const custom = raw.closest("[data-cursor]");
      if (custom) {
        const val = custom.getAttribute("data-cursor");
        if (val === "text") return { mode: "text", el: null };
        if (val === "view") return { mode: "view", el: custom };
        if (val === "default") return { mode: "default", el: null };
      }

      const viewEl = raw.closest(VIEW_SELECTOR);
      if (viewEl) return { mode: "view", el: viewEl };

      const interactiveEl = raw.closest(INTERACTIVE_SELECTOR);
      if (interactiveEl) return { mode: "link", el: interactiveEl };

      return { mode: "default", el: null };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasEntered) {
        hasEntered = true;
        hudX = targetX;
        hudY = targetY;
        badgeX = targetX;
        badgeY = targetY;
        lastX = targetX;
        const resolved = resolveTarget(e.target);
        applyMode(resolved.mode, resolved.el);
      }

      const dx = targetX - lastX;
      lastX = targetX;
      targetAngle = Math.max(-14, Math.min(14, dx * 0.42));

      // Instant 0ms hardware-synced arrow transform
      pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(${angle.toFixed(1)}deg)`;

      if (mode !== "text") {
        const prev = trail[trail.length - 1];
        if (!prev || Math.hypot(targetX - prev.x, targetY - prev.y) > 2.4) {
          trail.push({ x: targetX, y: targetY, t: now });
          if (trail.length > MAX_TRAIL) trail.shift();
        }
      }

      ensureLoop();
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !hasEntered) return;
      const resolved = resolveTarget(e.target);
      applyMode(resolved.mode, resolved.el);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.dataset.pressed = "true";
      reticle.dataset.pressed = "true";
      badge.dataset.pressed = "true";

      if (mode !== "text") {
        const now = performance.now();
        waves.push({ x: e.clientX, y: e.clientY, born: now, dur: 440 });
        const count = 9;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (i % 2) * 0.16;
          const speed = 135 + (i % 3) * 58;
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(a) * speed,
            vy: Math.sin(a) * speed,
            born: now,
            dur: 360 + (i % 2) * 90,
            size: 2.1 + (i % 2) * 1.1,
            hue: SPARK_COLORS[i % SPARK_COLORS.length],
          });
        }
        ensureLoop();
      }
    };

    const onPointerUp = () => {
      pointer.dataset.pressed = "false";
      reticle.dataset.pressed = "false";
      badge.dataset.pressed = "false";
    };

    const onScroll = () => {
      if (mode === "link" && lockedEl) ensureLoop();
    };

    const onMouseLeave = () => {
      hasEntered = false;
      applyMode("hidden");
    };

    const tick = (now: number) => {
      // 1. Kinetic arrow tilt decay
      angle += (targetAngle - angle) * 0.25;
      targetAngle *= 0.8;
      if (Math.abs(angle) > 0.15 && hasEntered) {
        pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(${angle.toFixed(1)}deg)`;
      } else if (angle !== 0 && hasEntered) {
        angle = 0;
        pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      // 2. Magnetic HUD bounding-box lock
      let desiredX = targetX;
      let desiredY = targetY;

      if (mode === "link" && lockedEl && lockedEl.isConnected) {
        const rect = lockedEl.getBoundingClientRect();
        if (rect.width <= 360 && rect.height <= 140 && rect.width > 12 && rect.height > 12) {
          desiredX = rect.left + rect.width / 2;
          desiredY = rect.top + rect.height / 2;
          targetHudW = rect.width + 14;
          targetHudH = rect.height + 12;
        } else {
          targetHudW = 46;
          targetHudH = 46;
        }
      }

      const lerpPos = mode === "link" ? 0.25 : 0.22;
      hudX += (desiredX - hudX) * lerpPos;
      hudY += (desiredY - hudY) * lerpPos;
      hudW += (targetHudW - hudW) * 0.24;
      hudH += (targetHudH - hudH) * 0.24;

      reticle.style.transform = `translate3d(${(hudX - hudW / 2).toFixed(1)}px, ${(hudY - hudH / 2).toFixed(1)}px, 0)`;
      reticle.style.width = `${hudW.toFixed(1)}px`;
      reticle.style.height = `${hudH.toFixed(1)}px`;

      badgeX += (targetX - badgeX) * 0.22;
      badgeY += (targetY - badgeY) * 0.22;
      badge.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      // 3. Batched Canvas 2D shifting-gradient comet ribbon + click effects
      ctx.clearRect(0, 0, width, height);

      while (trail.length > 0 && now - trail[0].t > TRAIL_MS) {
        trail.shift();
      }

      if (trail.length > 1 && mode !== "text") {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
        }

        const tip = trail[trail.length - 1];
        const tail = trail[0];
        const wave = now * 0.0055;
        const s1 = 0.25 + 0.14 * Math.sin(wave);
        const s2 = 0.54 + 0.14 * Math.cos(wave * 1.15);
        const s3 = 0.8 + 0.08 * Math.sin(wave * 1.4 + 1.2);

        // Outer flowing liquid-aurora ribbon (cyan -> cobalt -> violet -> sky -> ice)
        const grad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
        grad.addColorStop(0, "rgba(6, 182, 212, 0)");
        grad.addColorStop(s1, "rgba(167, 139, 250, 0.34)");
        grad.addColorStop(s2, "rgba(99, 102, 241, 0.52)");
        grad.addColorStop(s3, "rgba(6, 182, 212, 0.72)");
        grad.addColorStop(1, "rgba(224, 242, 254, 0.92)");
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = grad;
        ctx.lineWidth = mode === "link" ? 8.5 : 6.5;
        ctx.stroke();

        // Inner shimmering filament core
        const coreGrad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
        coreGrad.addColorStop(0, "rgba(224, 242, 254, 0)");
        coreGrad.addColorStop(s1, "rgba(196, 181, 253, 0.35)");
        coreGrad.addColorStop(s2, "rgba(125, 211, 252, 0.72)");
        coreGrad.addColorStop(1, "rgba(255, 255, 255, 0.98)");
        ctx.strokeStyle = coreGrad;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Click dual-ring rotating gradient shockwaves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        const p = (now - w.born) / w.dur;
        if (p >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - p, 3);
        const r = 8 + ease * 40;
        const spin = now * 0.012;
        const gx = Math.cos(spin) * r;
        const gy = Math.sin(spin) * r;
        const wGrad = ctx.createLinearGradient(w.x - gx, w.y - gy, w.x + gx, w.y + gy);
        wGrad.addColorStop(0, `rgba(224, 242, 254, ${(0.9 * (1 - p)).toFixed(3)})`);
        wGrad.addColorStop(0.35, `rgba(6, 182, 212, ${(0.9 * (1 - p)).toFixed(3)})`);
        wGrad.addColorStop(0.7, `rgba(99, 102, 241, ${(0.85 * (1 - p)).toFixed(3)})`);
        wGrad.addColorStop(1, `rgba(167, 139, 250, ${(0.8 * (1 - p)).toFixed(3)})`);
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(0.8, 2.6 * (1 - p));
        ctx.strokeStyle = wGrad;
        ctx.stroke();

        // Inner echoing pulse ring
        if (p > 0.14) {
          const r2 = Math.max(2, r * 0.62);
          ctx.beginPath();
          ctx.arc(w.x, w.y, r2, 0, Math.PI * 2);
          ctx.lineWidth = Math.max(0.5, 1.4 * (1 - p));
          ctx.strokeStyle = `rgba(125, 211, 252, ${(0.55 * (1 - p)).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Click multi-color shard sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const p = (now - s.born) / s.dur;
        if (p >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const sec = (now - s.born) / 1000;
        const drag = 1 - p * 0.42;
        const x = s.x + s.vx * sec * drag;
        const y = s.y + s.vy * sec * drag;
        const len = s.size * 2.5 * (1 - p * 0.52);
        const thick = Math.max(0.8, s.size * (1 - p * 0.68));

        ctx.save();
        ctx.globalAlpha = 1 - p;
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(s.vy, s.vx));
        ctx.fillStyle = s.hue;
        ctx.fillRect(-len * 0.5, -thick * 0.5, len, thick);
        ctx.restore();
      }

      // 4. Auto-sleep when settled (0% idle CPU/GPU)
      const hudMoving =
        Math.abs(desiredX - hudX) > 0.3 ||
        Math.abs(desiredY - hudY) > 0.3 ||
        Math.abs(targetHudW - hudW) > 0.3 ||
        Math.abs(targetHudH - hudH) > 0.3;
      const badgeMoving = Math.abs(targetX - badgeX) > 0.3 || Math.abs(targetY - badgeY) > 0.3;
      const hasEffects = trail.length > 0 || sparks.length > 0 || waves.length > 0 || Math.abs(angle) > 0.15;

      if (hudMoving || badgeMoving || hasEffects) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div aria-hidden="true" className="custom-cursor-root">
      <canvas ref={canvasRef} className="cursor-canvas" />

      {/* Magnetic 4-corner HUD brackets with live flowing gradient */}
      <div ref={reticleRef} data-mode="hidden" data-pressed="false" className="cursor-reticle">
        <span className="cursor-bracket cursor-bracket-tl" />
        <span className="cursor-bracket cursor-bracket-tr" />
        <span className="cursor-bracket cursor-bracket-bl" />
        <span className="cursor-bracket cursor-bracket-br" />
      </div>

      {/* Live flowing-gradient VIEW badge for projects & articles */}
      <div ref={badgeRef} data-mode="hidden" data-pressed="false" className="cursor-badge">
        <span>VIEW</span>
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 9.5 9.5 2.5" />
          <path d="M4 2.5h5.5V8" />
        </svg>
      </div>

      {/* Stealth precision arrow with continuously flowing aurora gradient inside */}
      <div ref={pointerRef} data-mode="hidden" data-pressed="false" className="syshub-cursor-arrow">
        <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* High-contrast liquid aurora gradient flowing through arrow body */}
            <linearGradient
              id="syshubCursorFlow"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
              gradientUnits="objectBoundingBox"
              spreadMethod="reflect"
            >
              <stop offset="0%" stopColor="#020c21" />
              <stop offset="18%" stopColor="#0284c7" />
              <stop offset="36%" stopColor="#06b6d4" />
              <stop offset="52%" stopColor="#e0f2fe" />
              <stop offset="68%" stopColor="#6366f1" />
              <stop offset="84%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#020c21" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-1.2 -1.2"
                to="1.2 1.2"
                dur="1.5s"
                repeatCount="indefinite"
              />
            </linearGradient>

            {/* 360-degree orbiting prismatic neon rim light */}
            <linearGradient
              id="syshubCursorRim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="28%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#818cf8" />
              <stop offset="78%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#06b6d4" />
              <animateTransform
                attributeName="gradientTransform"
                type="rotate"
                from="0 15 15"
                to="360 15 15"
                dur="2s"
                repeatCount="indefinite"
              />
            </linearGradient>

            {/* Fast counter-gliding crystal specular facet */}
            <linearGradient
              id="syshubCursorFacet"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
              gradientUnits="objectBoundingBox"
              spreadMethod="reflect"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="32%" stopColor="#38bdf8" stopOpacity="0.72" />
              <stop offset="62%" stopColor="#a78bfa" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.22" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="1 -0.6"
                to="-1 0.6"
                dur="1.15s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          {/* Main stealth arrow body */}
          <path
            d="M4.5 3.5L24.8 12C25.9 12.5 25.8 14 24.6 14.3L15.6 16.4L13.3 25.2C13 26.4 11.4 26.5 10.9 25.3L4.5 3.5Z"
            fill="url(#syshubCursorFlow)"
            stroke="url(#syshubCursorRim)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner glossy facet */}
          <path
            d="M7.6 6.8L14.5 14.2L20.2 12.8L7.6 6.8Z"
            fill="url(#syshubCursorFacet)"
          />
          {/* Breathing pinpoint bright click tip */}
          <circle cx="5.2" cy="4.4" r="1.6" fill="#f0f9ff">
            <animate attributeName="r" values="1.4;2.1;1.4" dur="1.6s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </div>
  );
}
