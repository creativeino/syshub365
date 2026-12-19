"use client";

import { useRef, useState, type ReactNode } from "react";
import ButtonLabel from "@/components/ButtonLabel";

export default function ProjectPreview({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  return (
    <figure className="mx-auto mb-14 max-w-5xl">
      <button type="button" className="relative block w-full cursor-zoom-in rounded-3xl focus-visible:outline-sky-700"
        aria-label={`Expand ${title} preview`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {children}
        <span className="hero-button hero-button-small inline-flex" style={{ position: "absolute", bottom: 16, right: 16 }}>
          <ButtonLabel>Expand ⤢</ButtonLabel>
        </span>
      </button>
      <dialog ref={dialog} className="project-preview" aria-label={title} onClose={() => setZoom(false)}>
        <div className="flex flex-wrap items-center justify-end gap-2 p-3 sm:p-5">
          <strong className="mr-auto hidden sm:block">{title}</strong>
          <button type="button" className="hero-button hero-button-small inline-flex" onClick={() => setZoom(!zoom)}>
            <ButtonLabel>{zoom ? "Fit image" : "Zoom in"}</ButtonLabel>
          </button>
          <button type="button" className="hero-button hero-button-small inline-flex" onClick={() => dialog.current?.close()}>
            <ButtonLabel>Close ×</ButtonLabel>
          </button>
        </div>
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-auto overscroll-contain" tabIndex={0}>
          <div className={zoom ? "w-[max(160%,1000px)]" : "preview-fit"}>{children}</div>
        </div>
      </dialog>
    </figure>
  );
}
