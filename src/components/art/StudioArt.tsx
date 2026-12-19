import MotionStage from "./MotionStage";
import styles from "./StudioArt.module.css";
import type { ReactNode } from "react";

const ramps = {
  porcelain: ["#ffffff", "#f1fbff", "#b8ddff"],
  steel: ["#79abdc", "#c8edff", "#5787c8", "#264f91"],
  navy: ["#163d76", "#05183b", "#093771"],
  glass: ["#83ffff", "#18b5ff", "#156af7", "#08329d"],
  cobalt: ["#1289fd", "#0c57e6", "#052478", "#081e54"],
  ice: ["#ffffff", "#97f6ff", "#27bffb"],
};

function Materials() {
  return <defs>
    {Object.entries(ramps).map(([name, stops]) => (
      <linearGradient id={name} key={name} x2={name === "steel" ? 1 : .75} y2={name === "steel" ? 0 : 1}>
        {stops.map((color, i) => <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />)}
      </linearGradient>
    ))}
    <radialGradient id="light">
      <stop stopColor="#faffff" /><stop offset=".35" stopColor="#57faff" stopOpacity=".86"/>
      <stop offset="1" stopColor="#00aaff" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id="ground">
      <stop stopColor="#003891" stopOpacity=".4"/><stop offset="1" stopColor="#007bd1" stopOpacity="0"/>
    </radialGradient>
    <pattern id="microgrid" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#448cdb" opacity=".5"/>
    </pattern>
  </defs>;
}

export function StudioArt({ children, home = false }: { children: ReactNode; home?: boolean }) {
  return (
    <MotionStage className={home ? styles.hero : "service-art"}>
      <svg viewBox="0 0 600 500" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <Materials />
        <g data-depth="back">
          <circle cx="300" cy="250" r="218" fill="url(#microgrid)" opacity=".42"/>
          <g transform="rotate(-24 300 250)">
            <ellipse cx="300" cy="250" rx="305" ry="150" stroke="#5296d5" strokeOpacity=".42" strokeDasharray="3 7"/>
            <ellipse className={styles.flow} cx="300" cy="250" rx="305" ry="150" stroke="#1998eb" strokeWidth="3" strokeDasharray="2 48" pathLength="100"/>
          </g>
          <ellipse cx="300" cy="423" rx="214" ry="63" fill="url(#ground)"/>
        </g>
        <g data-depth="front">
          {[[89,83],[532,292],[393,46],[125,401],[58,289],[484,395],[221,32]].map(([x,y], i) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? .58 : 1})`}>
              <path className={styles.star} style={{animationDelay: `-${i * .65}s`}} d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10" fill="#16acf3"/>
            </g>
          ))}
        </g>
        <g data-depth="mid" className={styles.enter}>{children}</g>
      </svg>
    </MotionStage>
  );
}

export function Signal({ d, color = "#62faff", delay = 0 }: { d: string; color?: string; delay?: number }) {
  return <g>
    <path d={d} stroke={color} opacity=".38" strokeWidth="1.5"/>
    <path className={styles.flow} style={{animationDelay: `-${delay}s`}} d={d} stroke={color} strokeWidth="3" pathLength="100" strokeDasharray="9 91"/>
  </g>;
}

export function Glyph({ icon, size = 52 }: { icon: string; size?: number }) {
  return <svg key={icon} className="svc-icon" x={-size/2} y={-size/2} width={size} height={size} viewBox="0 0 24 24" stroke="white" strokeWidth="1.7">
    <path d={icon}/>
  </svg>;
}

export function Badge({ icon, x, y }: { icon: string; x: number; y: number }) {
  return <g data-depth="pop">
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.float}>
        <ellipse cx="0" cy="59" rx="36" ry="9" fill="#073b82" opacity=".18"/>
        <circle r="58" fill="#ffffff70" stroke="white" strokeWidth="2"/>
        <circle className={styles.spin} r="52" stroke="#1299ff" strokeWidth="3" strokeDasharray="50 31.68"/>
        <circle r="45" fill="url(#glass)" stroke="white" strokeWidth="3"/>
        <path d="M-32-18A36 36 0 0 1 26-26" stroke="white" strokeOpacity=".65" strokeWidth="3"/>
        <Glyph icon={icon}/>
      </g>
    </g>
  </g>;
}

export function CodePanel() {
  return <g className={styles.float}>
    <rect x="-70" y="-44" width="144" height="110" rx="16" fill="#062049" opacity=".32"/>
    <rect x="-72" y="-49" width="144" height="110" rx="16" fill="url(#steel)"/>
    <rect x="-72" y="-56" width="144" height="110" rx="16" fill="url(#navy)" stroke="white" strokeWidth="2"/>
    <path d="M-71-28H71" stroke="#98dfff" opacity=".32"/>
    <path d="M-56-54H48L-70 28V-40Q-70-54-56-54Z" fill="white" opacity=".08"/>
    {["#58ffe0","#7ccfff","#337acb"].map((fill,i) => <circle key={fill} cx={-53+i*13} cy="-42" r="3.5" fill={fill}/>)}
    {["M-52-11h26m10 0h34","M-37 2h20m10 0h48","M-37 15h46m10 0h8","M-52 28h20m10 0h15"].map((d,i) => (
      <path key={d} className={styles.type} style={{animationDelay: `-${5-i*.62}s`}} d={d} stroke={["#68e8ff","#a4b5ff","#48f4cd","#68e8ff"][i]} strokeWidth="6" pathLength="100"/>
    ))}
  </g>;
}

export function Graph() {
  return <g className={styles.drift}>
    <rect x="-66" y="-44" width="136" height="108" rx="17" fill="#093b78" opacity=".24"/>
    <rect x="-68" y="-49" width="136" height="108" rx="17" fill="url(#steel)"/>
    <rect x="-68" y="-56" width="136" height="108" rx="17" fill="url(#porcelain)" stroke="white" strokeWidth="2"/>
    <path d="M-51-54H48L-66 18V-39Q-66-54-51-54Z" fill="white" opacity=".45"/>
    {[20,35,27,46,58].map((h,i) => (
      <rect key={h} x={-48+i*21} y={32-h} width="12" height={h} rx="4" fill="url(#glass)" className={styles.bar} style={{animationDelay: `-${i*.42}s`}} />
    ))}
    <path className={styles.draw} d="M-47-1l20-17 22 7 34-28m-13 0h13v13" stroke="#0753b4" strokeWidth="4" pathLength="100"/>
  </g>;
}
