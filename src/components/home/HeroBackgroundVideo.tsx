"use client";

import { useEffect, useRef } from "react";

/** Background hero video with reduced-motion and visibility-aware playback control. */
export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (q.matches) {
        v.pause();
        v.currentTime = 0;
      } else {
        v.play().catch(() => {});
      }
    };
    q.addEventListener("change", sync);
    const onVis = () => {
      if (!document.hidden) sync();
    };
    document.addEventListener("visibilitychange", onVis);
    v.addEventListener("canplay", sync);
    sync();
    return () => {
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
      v.removeEventListener("canplay", sync);
    };
  }, []);

  return (
    <div className="bg-wrap">
      <video
        ref={videoRef}
        className="bg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4"
      />
      <div className="tint" />
    </div>
  );
}
