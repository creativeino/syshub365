"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

function HeroFallback() {
  return (
    <div className="relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/75 bg-gradient-to-br from-white/55 via-[#e8f5fd]/45 to-[#cfeafd]/55 p-5 shadow-[0_28px_72px_rgba(21,149,211,0.18)] backdrop-blur-xl sm:h-[470px]">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#020c21] px-3 py-1.5 text-[11px] font-semibold text-white">
          Web Systems
        </span>
        <span className="rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-[#1595d3]">
          SysHub365 Core
        </span>
      </div>
      <div className="relative mx-auto grid h-48 w-48 place-items-center">
        <div className="h-40 w-40 rounded-full border border-[#1595d3]/30 bg-gradient-to-br from-white/70 to-[#1595d3]/20 shadow-[0_0_50px_rgba(21,149,211,0.28)]" />
        <div className="absolute h-24 w-24 rotate-45 rounded-2xl border border-[#1595d3]/50 bg-[#020c21]/90 shadow-lg" />
      </div>
      <div className="rounded-2xl border border-white/80 bg-white/80 px-4 py-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">Full-Stack Architecture</p>
        <p className="text-xs font-medium text-[#231f20]">Scalable Web, AI Agents &amp; Cloud Platforms</p>
      </div>
    </div>
  );
}

const LazyHeroTechCore = dynamic(() => import("./HeroTechCore"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <HeroFallback />;
    return this.props.children;
  }
}

/** Client wrapper that lazy-loads the WebGL 3D Hero Tech Core with error/loading fallbacks. */
export default function HeroVisual() {
  return (
    <WebGLErrorBoundary>
      <LazyHeroTechCore />
    </WebGLErrorBoundary>
  );
}
