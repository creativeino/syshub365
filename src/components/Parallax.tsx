"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Registers `data-parallax` only after this subtree has hydrated,
 * preventing root-level MotionProvider from mutating SSR nodes before hydration.
 */
export default function Parallax({
  speed,
  className,
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !speed) return;
    el.dataset.parallax = String(speed);
    window.dispatchEvent(new Event("parallax:register"));
    return () => {
      delete el.dataset.parallax;
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Registers `data-hero-parallax` only after hydration so MotionProvider never
 * writes `--hero-p` onto an unhydrated streamed route wrapper.
 */
export function HeroParallax({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.heroParallax = "true";
    window.dispatchEvent(new Event("parallax:register"));
    return () => {
      delete el.dataset.heroParallax;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
