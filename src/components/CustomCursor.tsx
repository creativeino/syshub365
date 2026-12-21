"use client";

import { useEffect, useRef } from "react";

type CursorMode =
  | "default"
  | "link"
  | "view"
  | "external"
  | "mail"
  | "call"
  | "top"
  | "drag"
  | "copied"
  | "text"
  | "hidden";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label[for]';
const TEXT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';
const VIEW_SELECTOR = '[data-cursor="view"], a[href^="/projects/"], a[href^="/blog/"]';
const DRAG_SELECTOR = '[data-cursor="drag"], .cursor-grab, .cursor-grabbing';
const DISABLED_SELECTOR = 'button:disabled, [aria-disabled="true"]';
const GLASS_SELECTOR = ".glass-surface";
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * 17; // ~106.814 for r=17

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);

/** Lightweight luminance check on ancestor backgrounds so the crystal cursor adapts cleanly on dark modals/surfaces. */
function isDarkSurface(raw: Element | null): boolean {
  let node: Element | null = raw;
  for (let depth = 0; depth < 6 && node; depth++) {
    const bg = getComputedStyle(node).backgroundColor;
    const match = bg.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/);
    if (match) {
      const a = match[4] !== undefined ? parseFloat(match[4]) : 1;
      if (a >= 0.45) {
        const lum = 0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3]);
        return lum < 118;
      }
    }
    node = node.parentElement;
  }
  return false;
}

/** True when element is a compact pill/button/icon worth magnetically hugging. */
function canHugElement(el: Element): boolean {
  if (el.matches('a[href="#site-top"], a[href^="mailto:"], a[href^="tel:"]')) return false;
  const display = getComputedStyle(el).display;
  if (display === "inline") return false;
  const r = el.getBoundingClientRect();
  return r.width >= 26 && r.width <= 260 && r.height >= 26 && r.height <= 64;
}

/**
 * SYSHUB365 Signature Studio Cursor:
 * - Zero-lag precision dot + 2 staggered mercury echo beads that tuck invisibly inside at rest
 * - Silky glass-refraction trailing ring with area-preserving velocity stretch & scroll-velocity breath
 * - Chronograph outer scroll-progress bezel arc synced with Lenis smooth scrolling
 * - Idle breathing morph: alternates smoothly between crystal glass and the site's #231f20 -> #1595d3 button hover gradient + glass sheen
 * - Magnetic hug around compact buttons, nav pills & icon controls (honest dot locked to pointer; press charges gradient)
 * - Context micro-glyphs with dome parallax: view (↗ + sheen), external (↗), mail (envelope), call (phone), top (↑), drag (‹ ›), copy (✓)
 * - Click feedback: ripple + 4 Swiss-watch radial hairline ticks (double echo ripple on double-click)
 * - Adaptive dark/light contrast, glass-surface awareness, 0% idle rAF CPU, native text cursor & reduced-motion safe
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const echo1Ref = useRef<HTMLSpanElement | null>(null);
  const echo2Ref = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringShapeRef = useRef<HTMLSpanElement | null>(null);
  const progressArcRef = useRef<SVGCircleElement | null>(null);
  const iconsWrapRef = useRef<HTMLSpanElement | null>(null);
  const dragIconRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fineMq.matches || reducedMq.matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const echo1 = echo1Ref.current;
    const echo2 = echo2Ref.current;
    const ring = ringRef.current;
    const ringShape = ringShapeRef.current;
    const progressArc = progressArcRef.current;
    const iconsWrap = iconsWrapRef.current;
    const dragIcon = dragIconRef.current;
    if (!root || !dot || !echo1 || !echo2 || !ring || !ringShape || !progressArc || !iconsWrap || !dragIcon) return;

    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let echo1X = -100;
    let echo1Y = -100;
    let echo2X = -100;
    let echo2Y = -100;
    let ringX = -100;
    let ringY = -100;
    let ringW = 30;
    let ringH = 30;
    let stretch = 1;
    let angle = 0;
    let iconParX = 0;
    let iconParY = 0;
    let scrollYPrev = window.scrollY;
    let scrollStretch = 0;
    let dragStartX = 0;
    let dragShift = 0;
    let lastClickTime = 0;

    let hasEntered = false;
    let isPressed = false;
    let isIdle = false;
    let isDark = false;
    let onGlass = false;
    let mode: CursorMode = "hidden";
    let hugEl: Element | null = null;
    let rafId = 0;
    let scrollRaf = 0;
    let idleTimer = 0;
    let copiedTimer = 0;
    let copyCheckTimer = 0;
    let copiedOverride = false;
    let running = false;
    let lastTime = 0;
    let tornDown = false;

    const updateScrollProgress = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;
      progressArc.style.strokeDashoffset = (PROGRESS_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      ring.dataset.scrollActive = ratio > 0.008 ? "true" : "false";
    };
    updateScrollProgress();

    const clearIdleTimer = () => {
      if (idleTimer) {
        window.clearTimeout(idleTimer);
        idleTimer = 0;
      }
    };

    const setIdle = (next: boolean) => {
      if (isIdle === next) return;
      isIdle = next;
      const val = next ? "true" : "false";
      dot.dataset.idle = val;
      ring.dataset.idle = val;
    };

    const setTone = (dark: boolean) => {
      if (isDark === dark) return;
      isDark = dark;
      const tone = dark ? "dark" : "light";
      dot.dataset.tone = tone;
      ring.dataset.tone = tone;
      echo1.dataset.tone = tone;
      echo2.dataset.tone = tone;
    };

    const setGlass = (active: boolean) => {
      if (onGlass === active) return;
      onGlass = active;
      ring.dataset.surface = active ? "glass" : "plain";
    };

    const resetIdleTimer = () => {
      clearIdleTimer();
      setIdle(false);
      if (hasEntered && mode === "default" && !isPressed && !tornDown) {
        idleTimer = window.setTimeout(() => {
          idleTimer = 0;
          if (hasEntered && mode === "default" && !isPressed && !tornDown) {
            setIdle(true);
          }
        }, 900);
      }
    };

    const resolveTarget = (raw: EventTarget | null): { mode: CursorMode; hug: Element | null; radius: string } => {
      if (!(raw instanceof Element)) return { mode: "default", hug: null, radius: "999px" };
      if (raw.closest(TEXT_SELECTOR)) return { mode: "text", hug: null, radius: "999px" };
      if (raw.closest(DISABLED_SELECTOR)) return { mode: "default", hug: null, radius: "999px" };

      const custom = raw.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (custom === "text") return { mode: "text", hug: null, radius: "999px" };
      if (custom === "view") return { mode: "view", hug: null, radius: "999px" };
      if (custom === "drag") return { mode: "drag", hug: null, radius: "999px" };
      if (custom === "default") return { mode: "default", hug: null, radius: "999px" };

      if (raw.closest(VIEW_SELECTOR)) return { mode: "view", hug: null, radius: "999px" };
      if (raw.closest('a[href="#site-top"]')) return { mode: "top", hug: null, radius: "999px" };
      if (raw.closest('a[href^="mailto:"]')) return { mode: "mail", hug: null, radius: "999px" };
      if (raw.closest('a[href^="tel:"]')) return { mode: "call", hug: null, radius: "999px" };

      const interactiveEl = raw.closest(INTERACTIVE_SELECTOR);
      if (interactiveEl) {
        const isExternal = interactiveEl.matches('a[target="_blank"]');
        if (canHugElement(interactiveEl)) {
          const computed = getComputedStyle(interactiveEl).borderRadius;
          const radius = computed && computed !== "0px" ? computed : "12px";
          return { mode: isExternal ? "external" : "link", hug: interactiveEl, radius };
        }
        return { mode: isExternal ? "external" : "link", hug: null, radius: "999px" };
      }

      if (raw.closest(DRAG_SELECTOR)) return { mode: "drag", hug: null, radius: "999px" };
      return { mode: "default", hug: null, radius: "999px" };
    };

    const applyTarget = (raw: EventTarget | null) => {
      if (copiedOverride) return;
      const resolved = resolveTarget(raw);
      const nextMode = resolved.mode;
      const nextHug = resolved.hug;
      const nextRadius = resolved.radius;
      const changed = mode !== nextMode || hugEl !== nextHug;

      mode = nextMode;
      hugEl = nextHug;
      dot.dataset.mode = nextMode;
      echo1.dataset.mode = nextMode;
      echo2.dataset.mode = nextMode;
      ring.dataset.mode = nextMode;
      ring.dataset.hug = nextHug ? "true" : "false";
      ring.style.borderRadius = nextHug ? nextRadius : "999px";

      if (raw instanceof Element) {
        setTone(isDarkSurface(raw));
        setGlass(Boolean(raw.closest(GLASS_SELECTOR)));
      }

      if (nextMode !== "default") {
        clearIdleTimer();
        setIdle(false);
      } else if (changed && hasEntered) {
        resetIdleTimer();
      }
      if (changed) startLoop();
    };

    const startLoop = () => {
      if (running || tornDown) return;
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const getDesiredBox = (): { x: number; y: number; w: number; h: number; hugging: boolean } => {
      const press = isPressed ? 1 : 0;

      if (copiedOverride) {
        return { x: targetX, y: targetY, w: 46, h: 46, hugging: false };
      }

      if (hugEl) {
        if (!hugEl.isConnected) {
          hugEl = null;
          ring.dataset.hug = "false";
          ring.style.borderRadius = "999px";
        } else if (mode === "link" || mode === "external") {
          const rect = hugEl.getBoundingClientRect();
          if (rect.width >= 20 && rect.width <= 270 && rect.height >= 20 && rect.height <= 72) {
            const pad = press ? 2 : 8;
            return {
              x: rect.left + rect.width * 0.5,
              y: rect.top + rect.height * 0.5,
              w: rect.width + pad,
              h: rect.height + pad,
              hugging: true,
            };
          }
        }
      }

      if (mode === "link") {
        const sz = press ? 40 : 48;
        return { x: targetX, y: targetY, w: sz, h: sz, hugging: false };
      }
      if (mode === "external" || mode === "mail" || mode === "call") {
        const sz = press ? 38 : 46;
        return { x: targetX, y: targetY, w: sz, h: sz, hugging: false };
      }
      if (mode === "top") {
        const sz = press ? 38 : 44;
        return { x: targetX, y: targetY, w: sz, h: sz, hugging: false };
      }
      if (mode === "view") {
        const sz = press ? 48 : 56;
        return { x: targetX, y: targetY, w: sz, h: sz, hugging: false };
      }
      if (mode === "drag") {
        return { x: targetX, y: targetY, w: press ? 62 : 54, h: press ? 28 : 30, hugging: false };
      }
      const sz = press ? 24 : 30;
      return { x: targetX, y: targetY, w: sz, h: sz, hugging: false };
    };

    const tick = (now: number) => {
      if (tornDown) {
        running = false;
        return;
      }
      const dt = lastTime === 0 ? 16.6667 : Math.min(48, Math.max(4, now - lastTime));
      lastTime = now;
      const frameScale = dt / 16.6667;

      // Two staggered liquid-mercury echo beads following the precision dot
      const e1Ease = 1 - Math.pow(1 - 0.34, frameScale);
      const e2Ease = 1 - Math.pow(1 - 0.21, frameScale);
      echo1X += (targetX - echo1X) * e1Ease;
      echo1Y += (targetY - echo1Y) * e1Ease;
      echo2X += (echo1X - echo2X) * e2Ease;
      echo2Y += (echo1Y - echo2Y) * e2Ease;
      echo1.style.transform = `translate3d(${echo1X.toFixed(1)}px, ${echo1Y.toFixed(1)}px, 0)`;
      echo2.style.transform = `translate3d(${echo2X.toFixed(1)}px, ${echo2Y.toFixed(1)}px, 0)`;

      const box = getDesiredBox();
      const posEase = 1 - Math.pow(1 - (box.hugging ? 0.25 : 0.18), frameScale);
      const sizeEase = 1 - Math.pow(1 - 0.24, frameScale);

      ringX += (box.x - ringX) * posEase;
      ringY += (box.y - ringY) * posEase;
      ringW += (box.w - ringW) * sizeEase;
      ringH += (box.h - ringH) * sizeEase;

      const dx = box.x - ringX;
      const dy = box.y - ringY;
      const dist = Math.hypot(dx, dy);

      if (dist > 1.5) {
        const nextAngle = Math.atan2(dy, dx);
        const delta = Math.atan2(Math.sin(nextAngle - angle), Math.cos(nextAngle - angle));
        angle += delta * (1 - Math.pow(1 - 0.35, frameScale));
      }

      // Liquid velocity stretch (disabled while hugging a button or dragging horizontal pill)
      const velScale = box.hugging || mode === "drag" || mode === "copied" ? 0 : mode === "view" ? 0.28 : 1;
      const targetStretch = 1 + Math.min(0.42, (dist / 130) * 0.42) * velScale;
      stretch += (targetStretch - stretch) * (1 - Math.pow(1 - 0.24, frameScale));

      // Gentle vertical inertia breath from Lenis scroll velocity (default mode only)
      scrollStretch *= Math.pow(0.82, frameScale);
      if (scrollStretch < 0.002) scrollStretch = 0;

      // Subtle glass-dome parallax shift on centered micro-icons as cursor moves
      const hasParallaxIcon = mode === "view" || mode === "external" || mode === "top" || mode === "mail" || mode === "call";
      const targetParX = hasParallaxIcon && !box.hugging ? clamp(dx * 0.12, -3.5, 3.5) : 0;
      const targetParY = hasParallaxIcon && !box.hugging ? clamp(dy * 0.12, -3.5, 3.5) : 0;
      const parEase = 1 - Math.pow(1 - 0.22, frameScale);
      iconParX += (targetParX - iconParX) * parEase;
      iconParY += (targetParY - iconParY) * parEase;
      if (Math.abs(iconParX) > 0.06 || Math.abs(iconParY) > 0.06) {
        iconsWrap.style.transform = `translate3d(${iconParX.toFixed(2)}px, ${iconParY.toFixed(2)}px, 0)`;
      } else {
        iconsWrap.style.transform = "";
      }

      // Subtle swipe nudge on drag arrows while dragging horizontally
      const targetShift = isPressed && mode === "drag" ? clamp((targetX - dragStartX) * 0.14, -4, 4) : 0;
      dragShift += (targetShift - dragShift) * (1 - Math.pow(1 - 0.25, frameScale));
      if (Math.abs(dragShift) > 0.08) {
        dragIcon.style.transform = `translate3d(${dragShift.toFixed(1)}px, 0, 0)`;
      } else {
        dragIcon.style.transform = "";
      }

      ring.style.width = `${ringW.toFixed(1)}px`;
      ring.style.height = `${ringH.toFixed(1)}px`;
      ring.style.marginLeft = `${(-ringW / 2).toFixed(1)}px`;
      ring.style.marginTop = `${(-ringH / 2).toFixed(1)}px`;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      if (mode === "default" && scrollStretch > 0.004 && stretch < 1.06) {
        const sy = 1 + scrollStretch;
        const sx = 1 / sy;
        ringShape.style.transform = `scale3d(${sx.toFixed(3)}, ${sy.toFixed(3)}, 1)`;
      } else if (stretch > 1.003) {
        const deg = (angle * 180) / Math.PI;
        const sx = stretch;
        const sy = 1 / sx;
        ringShape.style.transform = `rotate(${deg.toFixed(1)}deg) scale3d(${sx.toFixed(3)}, ${sy.toFixed(3)}, 1)`;
      } else {
        ringShape.style.transform = "";
      }

      const settledEcho =
        Math.hypot(targetX - echo1X, targetY - echo1Y) < 0.25 &&
        Math.hypot(echo1X - echo2X, echo1Y - echo2Y) < 0.25;
      const settledSize = Math.abs(box.w - ringW) < 0.25 && Math.abs(box.h - ringH) < 0.25;
      const settledStretch =
        Math.abs(stretch - 1) < 0.004 &&
        scrollStretch === 0 &&
        Math.abs(dragShift) < 0.08 &&
        Math.abs(iconParX) < 0.06 &&
        Math.abs(iconParY) < 0.06;

      if (dist > 0.25 || !settledEcho || !settledSize || !settledStretch) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        echo1X = targetX;
        echo1Y = targetY;
        echo2X = targetX;
        echo2Y = targetY;
        ringX = box.x;
        ringY = box.y;
        ringW = box.w;
        ringH = box.h;
        stretch = 1;
        dragShift = 0;
        iconParX = 0;
        iconParY = 0;
        echo1.style.transform = `translate3d(${echo1X.toFixed(1)}px, ${echo1Y.toFixed(1)}px, 0)`;
        echo2.style.transform = `translate3d(${echo2X.toFixed(1)}px, ${echo2Y.toFixed(1)}px, 0)`;
        ring.style.width = `${ringW.toFixed(1)}px`;
        ring.style.height = `${ringH.toFixed(1)}px`;
        ring.style.marginLeft = `${(-ringW / 2).toFixed(1)}px`;
        ring.style.marginTop = `${(-ringH / 2).toFixed(1)}px`;
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
        ringShape.style.transform = "";
        iconsWrap.style.transform = "";
        dragIcon.style.transform = "";
        running = false;
      }
    };

    const spawnClickBurst = (x: number, y: number, isDouble = false) => {
      const makeRipple = (variant: string) => {
        const el = document.createElement("span");
        el.className = variant ? `cursor-ripple ${variant}` : "cursor-ripple";
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.addEventListener("animationend", () => el.remove(), { once: true });
        root.appendChild(el);
      };
      makeRipple("");
      if (isDouble) makeRipple("cursor-ripple-echo");

      // Four crisp Swiss-watch hairline compass ticks radiating outward on click
      const burst = document.createElement("span");
      burst.className = "cursor-ticks";
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;
      for (let i = 0; i < 4; i++) {
        const tickEl = document.createElement("i");
        tickEl.style.setProperty("--tick-rot", `${i * 90 + 45}deg`);
        burst.appendChild(tickEl);
      }
      burst.addEventListener("animationend", () => burst.remove(), { once: true });
      root.appendChild(burst);
    };

    const flashCopied = () => {
      copiedOverride = true;
      mode = "copied";
      hugEl = null;
      dot.dataset.mode = "copied";
      echo1.dataset.mode = "copied";
      echo2.dataset.mode = "copied";
      ring.dataset.mode = "copied";
      ring.dataset.hug = "false";
      ring.style.borderRadius = "999px";
      clearIdleTimer();
      setIdle(false);
      startLoop();

      if (copiedTimer) window.clearTimeout(copiedTimer);
      copiedTimer = window.setTimeout(() => {
        copiedTimer = 0;
        copiedOverride = false;
        if (!tornDown && hasEntered) {
          applyTarget(document.elementFromPoint(targetX, targetY));
        }
      }, 780);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasEntered) {
        hasEntered = true;
        echo1X = targetX;
        echo1Y = targetY;
        echo2X = targetX;
        echo2Y = targetY;
        ringX = targetX;
        ringY = targetY;
        echo1.style.transform = `translate3d(${echo1X}px, ${echo1Y}px, 0)`;
        echo2.style.transform = `translate3d(${echo2X}px, ${echo2Y}px, 0)`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        applyTarget(e.target);
      }

      // Instant 0ms tracking for the precision click dot
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      resetIdleTimer();
      startLoop();
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !hasEntered) return;
      applyTarget(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      isPressed = true;
      dragStartX = e.clientX;
      dot.dataset.pressed = "true";
      ring.dataset.pressed = "true";
      clearIdleTimer();
      setIdle(false);

      if (mode !== "text" && mode !== "hidden") {
        const now = performance.now();
        const isDouble = now - lastClickTime < 340;
        lastClickTime = isDouble ? 0 : now;
        spawnClickBurst(e.clientX, e.clientY, isDouble);
      }

      // Detect ContactPhone / copy-button success automatically without coupling to component state
      const targetEl = e.target instanceof Element ? e.target.closest("button") : null;
      if (targetEl) {
        if (copyCheckTimer) window.clearTimeout(copyCheckTimer);
        copyCheckTimer = window.setTimeout(() => {
          copyCheckTimer = 0;
          if (!tornDown && targetEl.isConnected && targetEl.getAttribute("data-copied") === "true") {
            flashCopied();
          }
        }, 120);
      }

      startLoop();
    };

    const onPointerUp = () => {
      isPressed = false;
      dot.dataset.pressed = "false";
      ring.dataset.pressed = "false";
      if (hasEntered && mode === "default") resetIdleTimer();
      startLoop();
    };

    const onScroll = () => {
      updateScrollProgress();
      const y = window.scrollY;
      const dy = Math.abs(y - scrollYPrev);
      scrollYPrev = y;
      if (dy > 0.5 && mode === "default" && hasEntered) {
        scrollStretch = Math.max(scrollStretch, Math.min(0.24, dy * 0.0045));
        startLoop();
      }
      if (!hasEntered || scrollRaf || tornDown) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (!hasEntered || tornDown) return;
        applyTarget(document.elementFromPoint(targetX, targetY));
      });
    };

    const onResize = () => {
      updateScrollProgress();
    };

    const onMouseLeave = () => {
      hasEntered = false;
      isPressed = false;
      copiedOverride = false;
      hugEl = null;
      dot.dataset.pressed = "false";
      ring.dataset.pressed = "false";
      clearIdleTimer();
      if (copiedTimer) window.clearTimeout(copiedTimer);
      if (copyCheckTimer) window.clearTimeout(copyCheckTimer);
      setIdle(false);
      mode = "hidden";
      dot.dataset.mode = "hidden";
      echo1.dataset.mode = "hidden";
      echo2.dataset.mode = "hidden";
      ring.dataset.mode = "hidden";
      ring.dataset.hug = "false";
    };

    const onEnvChange = () => {
      if (!fineMq.matches || reducedMq.matches) teardown();
    };

    const teardown = () => {
      if (tornDown) return;
      tornDown = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      clearIdleTimer();
      if (copiedTimer) window.clearTimeout(copiedTimer);
      if (copyCheckTimer) window.clearTimeout(copyCheckTimer);
      running = false;
      root.querySelectorAll(".cursor-ripple, .cursor-ticks").forEach((node) => node.remove());
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseleave", onMouseLeave);
      fineMq.removeEventListener("change", onEnvChange);
      reducedMq.removeEventListener("change", onEnvChange);
      document.body.classList.remove("has-custom-cursor");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("blur", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    fineMq.addEventListener("change", onEnvChange);
    reducedMq.addEventListener("change", onEnvChange);

    return teardown;
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="custom-cursor-root">
      <div
        ref={ringRef}
        data-mode="hidden"
        data-pressed="false"
        data-idle="false"
        data-hug="false"
        data-tone="light"
        data-surface="plain"
        data-scroll-active="false"
        className="cursor-ring"
      >
        <span ref={ringShapeRef} className="cursor-ring-shape" />
        <svg className="cursor-progress" viewBox="0 0 36 36" fill="none">
          <circle
            ref={progressArcRef}
            cx="18"
            cy="18"
            r="17"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray={PROGRESS_CIRCUMFERENCE.toFixed(2)}
            strokeDashoffset={PROGRESS_CIRCUMFERENCE.toFixed(2)}
          />
        </svg>
        <span ref={iconsWrapRef} className="cursor-icons-wrap">
          <svg className="cursor-icon cursor-icon-view" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 11.5 11.5 4.5" />
            <path d="M6 4.5h5.5V10" />
          </svg>
          <svg className="cursor-icon cursor-icon-external" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 11 11 5" />
            <path d="M6.5 5H11v4.5" />
          </svg>
          <svg className="cursor-icon cursor-icon-mail" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.2" y="3.8" width="11.6" height="8.4" rx="1.8" />
            <path d="m2.8 4.8 5.2 3.9 5.2-3.9" />
          </svg>
          <svg className="cursor-icon cursor-icon-call" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.9 10.6v1.6a1.1 1.1 0 0 1-1.2 1.1A10.7 10.7 0 0 1 2.7 4.3a1.1 1.1 0 0 1 1.1-1.2h1.6a1.1 1.1 0 0 1 1.1.94l.22 1.28a1.1 1.1 0 0 1-.31.95l-.9.9a8.6 8.6 0 0 0 3.22 3.22l.9-.9a1.1 1.1 0 0 1 .95-.31l1.28.22a1.1 1.1 0 0 1 .94 1.1Z" />
          </svg>
          <svg className="cursor-icon cursor-icon-top" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 12.5V3.5" />
            <path d="M4.5 7 8 3.5 11.5 7" />
          </svg>
          <svg className="cursor-icon cursor-icon-copied" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3.5 8.5 3 3 6-6.5" />
          </svg>
          <svg ref={dragIconRef} className="cursor-icon cursor-icon-drag" viewBox="0 0 28 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 3 4 7l5 4" />
            <path d="M19 3l5 4-5 4" />
          </svg>
        </span>
      </div>
      <span ref={echo2Ref} data-mode="hidden" data-tone="light" className="cursor-echo cursor-echo-2" />
      <span ref={echo1Ref} data-mode="hidden" data-tone="light" className="cursor-echo cursor-echo-1" />
      <div ref={dotRef} data-mode="hidden" data-pressed="false" data-idle="false" data-tone="light" className="cursor-dot" />
    </div>
  );
}
