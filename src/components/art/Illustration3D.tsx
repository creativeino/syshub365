"use client";

import dynamic from "next/dynamic";
import type { SceneName } from "./scenes/CoreScenes";

import StagePlaceholder from "./StagePlaceholder";

const LazyIllustration3D = dynamic(() => import("./Illustration3DInner"), {
  ssr: false,
  loading: () => <StagePlaceholder loading />,
});

/**
 * Interactive WebGL 3D illustration loader (client-only, zero SSR hydration mismatch).
 */
export default function Illustration3D({
  scene,
  category,
  cover,
  serviceSlug,
  className,
  label,
}: {
  scene: SceneName;
  category?: string;
  cover?: string;
  serviceSlug?: string;
  className?: string;
  label?: string;
}) {
  return (
    <LazyIllustration3D
      scene={scene}
      category={category}
      cover={cover}
      serviceSlug={serviceSlug}
      className={className}
      label={label}
    />
  );
}
