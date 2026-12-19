"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./MotionStage.module.css";

/**
 * Interactive 3D parallax stage for SVG illustrations.
 * Drives rAF-throttled tilt, multi-plane `[data-depth]` shifts,
 * dynamic ground shadow, and specular light sheen — zero WebGL overhead.
 */
export default function MotionStage({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const flush = () => {
    rafRef.current = 0;
    const stage = ref.current;
    const pt = pendingRef.current;
    pendingRef.current = null;
    if (!stage || !pt) return;

    const px = pt.x * 2 - 1; // -1 .. 1
    const py = pt.y * 2 - 1; // -1 .. 1
    stage.style.setProperty("--px", px.toFixed(3));
    stage.style.setProperty("--py", py.toFixed(3));
    stage.style.setProperty("--tilt", `rotateX(${(-py * 11).toFixed(2)}deg) rotateY(${(px * 14).toFixed(2)}deg)`);
    stage.style.setProperty("--glint-x", `${(pt.x * 100).toFixed(1)}%`);
    stage.style.setProperty("--glint-y", `${(pt.y * 100).toFixed(1)}%`);
    stage.style.setProperty("--sx", `${(-px * 18).toFixed(1)}px`);
    stage.style.setProperty("--sy", `${(-py * 10 + 18).toFixed(1)}px`);
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${styles.stage} ${className}`}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") event.currentTarget.dataset.hovered = "true";
      }}
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        if (box.width <= 0 || box.height <= 0) return;
        const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
        const y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
        pendingRef.current = { x, y };
        if (!rafRef.current) rafRef.current = window.requestAnimationFrame(flush);
      }}
      onPointerLeave={event => {
        const stage = event.currentTarget;
        if (rafRef.current) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
        pendingRef.current = null;
        delete stage.dataset.hovered;
        stage.style.removeProperty("--px");
        stage.style.removeProperty("--py");
        stage.style.removeProperty("--tilt");
        stage.style.removeProperty("--glint-x");
        stage.style.removeProperty("--glint-y");
        stage.style.removeProperty("--sx");
        stage.style.removeProperty("--sy");
      }}
      onPointerCancel={event => {
        const stage = event.currentTarget;
        delete stage.dataset.hovered;
        stage.style.removeProperty("--px");
        stage.style.removeProperty("--py");
        stage.style.removeProperty("--tilt");
      }}
    >
      <span className={styles.depthShadow} />
      <div className={styles.plane}>
        {children}
        <span className={styles.sheen} />
      </div>
    </div>
  );
}
