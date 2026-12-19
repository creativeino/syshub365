"use client";

import { useEffect, useRef } from "react";

/** Background hero video with reduced-motion and visibility-aware playback control. */
export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    const sync = () => {
      if (q.matches || document.hidden || !inView) {
        v.pause();
        if (q.matches) v.currentTime = 0;
      } else {
        v.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 }
    );
    observer.observe(v);
    q.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("canplay", sync);
    sync();
    return () => {
      observer.disconnect();
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      v.removeEventListener("canplay", sync);
    };
  }, []);

  return (
    <div className="bg-wrap">
      <video
        ref={videoRef}
        className="bg hero-parallax-media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4"
      />
      <div className="tint" />
    </div>
  );
}
