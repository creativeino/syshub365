import styles from "./Artwork.module.css";

type Scene = "systems" | "portfolio" | "journal" | "document";

function Panel({ scene }: { scene: Scene }) {
  if (scene === "systems") {
    return (
      <g>
        <path d="M160 125H128Q116 125 116 137V189Q116 201 128 201H286M212 160V201M264 125H306" stroke="#439bd0" strokeWidth="3" />
        <path className={styles.signal} d="M160 125H128Q116 125 116 137V189Q116 201 128 201H286" stroke="#9fffff" strokeWidth="4" strokeDasharray="14 120" />
        {[116,212,300].map((x,i) => (
          <g key={x} transform={`translate(${x} 201)`}>
            <rect x="-31" y="-21" width="62" height="42" rx="11" fill="#e8f8ff" />
            <path d={["M-10 7V0M0 7V-5M10 7V-10","M-5-7l-8 7 8 7M5-7l8 7-8 7","M-12-7h24m-24 7h16m-16 7h20"][i]} stroke="#146da3" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
      </g>
    );
  }
  if (scene === "portfolio") {
    return (
      <g>
        <rect x="93" y="91" width="233" height="136" rx="12" fill="url(#art-sky)" />
        <circle cx="266" cy="131" r="25" fill="#fff9d8" />
        <path d="M93 190 153 132 231 199 277 153 326 189V215Q326 227 314 227H105Q93 227 93 215Z" fill="#167dba" />
        <path d="M93 205 140 171 210 207 269 173 326 205V215Q326 227 314 227H105Q93 227 93 215Z" fill="#07325f" />
        <path d="M301 197l27 15-12 3-3 13Z" fill="white" stroke="#13355a" strokeWidth="2" />
      </g>
    );
  }
  return (
    <g>
      <rect x="99" y="87" width="222" height="145" rx="10" fill="#f8fcff" />
      <path d="M118 110h106m-106 13h76" stroke="#08345e" strokeWidth="7" strokeLinecap="round" />
      {[0,1,2,3].map(i => <path key={i} d={`M118 ${149+i*14}h${i===3 ? 76 : 110}`} stroke="#a1cce5" strokeWidth="5" strokeLinecap="round" />)}
      {scene === "journal" ? (
        <g>
          <rect x="244" y="139" width="60" height="63" rx="6" fill="url(#art-sky)" />
          <path d="m245 186 19-20 14 15 12-12 14 19v9q0 5-6 5h-48q-5 0-5-5Z" fill="#0870ab" />
        </g>
      ) : (
        <path className={styles.signature} d="M233 204q44-64 26-19t12 4q-6 14 9 6l22-3" stroke="#067bb3" strokeWidth="3" strokeLinecap="round" pathLength="100" />
      )}
    </g>
  );
}

export default function ServiceArt({ icon, scene = "systems" }: { icon: string; scene?: Scene }) {
  const [cx, cy] = scene === "systems" ? [212, 125] : scene === "portfolio" ? [88, 97] : [300, 96];
  return (
    <svg className="service-art" viewBox="0 0 420 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="art-sky" x2=".7" y2="1">
          <stop stopColor="#51caff" /><stop offset="1" stopColor="#defaff" />
        </linearGradient>
        <linearGradient id="art-frame" x2=".85" y2="1">
          <stop stopColor="#235b91" /><stop offset=".5" stopColor="#082f59" /><stop offset="1" stopColor="#061832" />
        </linearGradient>
        <radialGradient id="art-core" cx=".25" cy=".1" r="1">
          <stop stopColor="#57dcff" /><stop offset=".5" stopColor="#047cca" /><stop offset="1" stopColor="#063777" />
        </radialGradient>
      </defs>
      <ellipse cx="210" cy="150" rx="194" ry="108" transform="rotate(-23 210 150)" stroke="#65afe0" strokeDasharray="3 6" />
      <g transform="rotate(-6 210 150)">
        <rect x="98" y="34" width="268" height="189" rx="21" fill="#93cfee" stroke="white" transform="rotate(9 232 129)" />
        <rect x="65" y="49" width="286" height="211" rx="23" fill="#458bc0" />
        <rect x="65" y="42" width="286" height="211" rx="23" fill="url(#art-frame)" stroke="#f1fcff" strokeWidth="3" />
        <path d="M67 76h282" stroke="#c3f1ff" opacity=".3" />
        {[90,103,116].map((x,i) => <circle key={x} cx={x} cy="60" r="3.3" fill={["#6ef8db","#8bdfff","#6696bd"][i]} />)}
        <rect x="148" y="56" width="135" height="8" rx="4" fill="#a5e0ff" opacity=".25" />
        <Panel scene={scene} />
      </g>
      <g transform={`translate(${cx} ${cy})`}>
        <g className={styles.float}>
          <circle r="49" fill="#ffffff40" stroke="white" />
          <circle className={styles.ring} r="45" stroke="#75faff" strokeWidth="2" strokeDasharray="55 86.37" />
          <circle r="39" fill="url(#art-core)" stroke="white" strokeWidth="2" />
          <svg key={icon} className="svc-icon" x="-21" y="-21" width="42" height="42" viewBox="0 0 24 24" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        </g>
      </g>
      <g transform="translate(334 235) rotate(7)">
        <g className={styles.note}>
          <rect x="-50" y="-23" width="104" height="48" rx="14" fill="#fbfeff" stroke="white" />
          <circle cx="-28" r="12" fill="#087f78" />
          <path d="m-33 0 4 4 7-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M-6-4h46M-6 5h28" stroke="#4093c2" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
