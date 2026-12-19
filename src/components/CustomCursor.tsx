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

/**
 * Zero-lag SYSHUB365 custom cursor:
 * - Direct pointer-locked geometric arrow (0ms hardware feel, no drop-shadow repaints)
 * - Smart HUD brackets that magnetically wrap the exact bounding box of hovered buttons/links
 * - Auto-sleeping batched Canvas 2D comet ribbon + click shockwave & shard sparks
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

    // Keep canvas at 1x CSS pixels: soft glowing ribbon looks identical with 4x fewer pixels per frame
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
    const MAX_TRAIL = 16;
    const TRAIL_MS = 220;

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
        targetHudW = 30;
        targetHudH = 30;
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
      targetAngle = Math.max(-14, Math.min(14, dx * 0.4));

      // Instant 0ms hardware-synced pointer update (no lag!)
      pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(${angle.toFixed(1)}deg)`;

      if (mode !== "text") {
        const prev = trail[trail.length - 1];
        if (!prev || Math.hypot(targetX - prev.x, targetY - prev.y) > 2.5) {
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
        waves.push({ x: e.clientX, y: e.clientY, born: now, dur: 420 });
        const count = 8;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (i % 2) * 0.18;
          const speed = 130 + (i % 3) * 55;
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(a) * speed,
            vy: Math.sin(a) * speed,
            born: now,
            dur: 340 + (i % 2) * 90,
            size: 2 + (i % 2) * 1.2,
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
      // 1. Update kinetic arrow tilt smoothly only when tilting
      angle += (targetAngle - angle) * 0.25;
      targetAngle *= 0.8;
      if (Math.abs(angle) > 0.15 && hasEntered) {
        pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(${angle.toFixed(1)}deg)`;
      } else if (angle !== 0 && hasEntered) {
        angle = 0;
        pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      // 2. Magnetically wrap hovered button/link bounding box with HUD brackets
      let desiredX = targetX;
      let desiredY = targetY;

      if (mode === "link" && lockedEl && lockedEl.isConnected) {
        const rect = lockedEl.getBoundingClientRect();
        // Skip full-width / massive wrappers so brackets stay crisp and tight
        if (rect.width <= 360 && rect.height <= 140 && rect.width > 12 && rect.height > 12) {
          desiredX = rect.left + rect.width / 2;
          desiredY = rect.top + rect.height / 2;
          targetHudW = rect.width + 12;
          targetHudH = rect.height + 10;
        } else {
          targetHudW = 44;
          targetHudH = 44;
        }
      }

      const lerpPos = mode === "link" ? 0.24 : 0.22;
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

      // 3. Draw batched Canvas 2D effects (1 clearRect + minimal draw calls)
      ctx.clearRect(0, 0, width, height);

      // Prune expired trail points
      while (trail.length > 0 && now - trail[0].t > TRAIL_MS) {
        trail.shift();
      }

      if (trail.length > 1 && mode !== "text") {
        // Outer luminous cyan ribbon (single batched path)
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
        }
        const tip = trail[trail.length - 1];
        const tail = trail[0];
        const grad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
        grad.addColorStop(0, "rgba(21, 149, 211, 0)");
        grad.addColorStop(0.65, "rgba(21, 149, 211, 0.34)");
        grad.addColorStop(1, "rgba(125, 211, 252, 0.72)");
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = grad;
        ctx.lineWidth = mode === "link" ? 7 : 5.5;
        ctx.stroke();

        // Crisp inner white-sky filament core
        const coreGrad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
        coreGrad.addColorStop(0, "rgba(224, 242, 254, 0)");
        coreGrad.addColorStop(0.7, "rgba(125, 211, 252, 0.35)");
        coreGrad.addColorStop(1, "rgba(255, 255, 255, 0.92)");
        ctx.strokeStyle = coreGrad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Click shockwaves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        const p = (now - w.born) / w.dur;
        if (p >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - p, 3);
        ctx.beginPath();
        ctx.arc(w.x, w.y, 7 + ease * 34, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(0.8, 2 * (1 - p));
        ctx.strokeStyle = `rgba(21, 149, 211, ${(0.75 * (1 - p)).toFixed(3)})`;
        ctx.stroke();
      }

      // Click shard sparks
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
        const len = s.size * 2.4 * (1 - p * 0.55);
        const thick = Math.max(0.8, s.size * (1 - p * 0.7));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(s.vy, s.vx));
        ctx.fillStyle = p < 0.3 ? `rgba(125, 211, 252, ${(1 - p).toFixed(3)})` : `rgba(21, 149, 211, ${(1 - p).toFixed(3)})`;
        ctx.fillRect(-len * 0.5, -thick * 0.5, len, thick);
        ctx.restore();
      }

      // 4. Auto-sleep when everything has settled (0% idle CPU/GPU!)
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

      {/* Magnetic 4-corner HUD targeting brackets (snaps to exact button/link box!) */}
      <div ref={reticleRef} data-mode="hidden" data-pressed="false" className="cursor-reticle">
        <span className="cursor-bracket cursor-bracket-tl" />
        <span className="cursor-bracket cursor-bracket-tr" />
        <span className="cursor-bracket cursor-bracket-bl" />
        <span className="cursor-bracket cursor-bracket-br" />
      </div>

      {/* Frosted midnight-navy VIEW badge for projects & articles */}
      <div ref={badgeRef} data-mode="hidden" data-pressed="false" className="cursor-badge">
        <span>VIEW</span>
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 9.5 9.5 2.5" />
          <path d="M4 2.5h5.5V8" />
        </svg>
      </div>

      {/* Sharp geometric precision pointer arrow (zero drop-shadow repaint lag) */}
      <div ref={pointerRef} data-mode="hidden" data-pressed="false" className="syshub-cursor-arrow">
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4.5 3.5L23.2 11.4C24.1 11.8 24 13.1 23 13.3L14.8 15.1L12.7 23.2C12.4 24.2 11.1 24.2 10.7 23.3L4.5 3.5Z"
            fill="#020c21"
            stroke="#7dd3fc"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M8.8 7.8L13.5 13.1L17.6 11.6L8.8 7.8Z" fill="#1595d3" />
          <circle cx="5" cy="4.2" r="1.4" fill="#e0f2fe" />
        </svg>
      </div>
    </div>
  );
}
