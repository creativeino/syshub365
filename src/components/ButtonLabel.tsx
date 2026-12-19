import type { ReactNode } from "react";

export default function ButtonLabel({ children, arrow = false }: { children: ReactNode; arrow?: boolean }) {
  const content = (
    <>
      {children}
      {arrow && (
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      )}
    </>
  );

  return (
    <span className="button-roll">
      <span>{content}</span>
      <span aria-hidden="true">{content}</span>
    </span>
  );
}
