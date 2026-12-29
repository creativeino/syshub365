/** A lightweight isometric stack for the dynamic import and devices without WebGL. */
export default function StagePlaceholder({ loading = false }: { loading?: boolean }) {
  return (
    <div aria-hidden="true" className="relative grid aspect-[6/5] w-full max-w-[480px] place-items-center justify-self-center">
      <svg viewBox="0 0 320 260" className={loading ? "w-full motion-safe:animate-pulse" : "w-full"} fill="none">
        <ellipse cx="160" cy="140" rx="145" ry="70" stroke="#57acf0" strokeDasharray="2 6" transform="rotate(-19 160 140)" />
        <ellipse cx="160" cy="213" rx="74" ry="12" fill="#286592" opacity=".13" />
        {[161,127,93].map((y,i) => (
          <g key={y} transform={`translate(160 ${y})`}>
            <path d="M-88 0v11q0 4 7 8l72 36q9 5 18 0l72-36q7-4 7-8V0" fill={["#112d57","#0f83ba","#699dc7"][i]}/>
            <path d="M-81-8l72-36q9-5 18 0l72 36q14 8 0 16L9 44q-9 5-18 0L-81 8q-14-8 0-16Z" stroke="#defaff" fill={["#184e81","#37c8ee","#f3fbff"][i]}/>
            <path d="M38 35l28-14" stroke="#7affef" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        <path d="M145 81l-21 12 21 12m30-24 21 12-21 12m-8-29-14 34" stroke="#0f75bc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6"/>
        <circle cx="47" cy="85" r="6" fill="#1ab8eb"/>
        <circle cx="266" cy="155" r="9" fill="#164376"/>
        <circle cx="247" cy="43" r="5" fill="#2bd4c5"/>
      </svg>
    </div>
  );
}
