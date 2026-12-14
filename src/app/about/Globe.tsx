import styles from "./Globe.module.css";

const satellites = [
  { x: 75, y: 132, icon: "M-9-7l-8 7 8 7M9-7l8 7-8 7M3-13l-6 26" },
  { x: 403, y: 86, icon: "M-10 9a7 7 0 0 1-1-14A11 11 0 0 1 10-4a7 7 0 0 1 0 13Z" },
  { x: 390, y: 283, icon: "M0-15l14 7v16L0 15l-14-7V-8ZM0 0l14-8M0 0l-14-8M0 0v15" },
];

export default function Globe() {
  return (
    <svg className={styles.globe} viewBox="0 0 480 360" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ocean" cx=".32" cy=".21" r=".84">
          <stop stopColor="#53d3ff" />
          <stop offset=".46" stopColor="#1189cc" />
          <stop offset=".85" stopColor="#08407b" />
          <stop offset="1" stopColor="#081f48" />
        </radialGradient>
        <pattern id="land" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.65" fill="#ecfcff" />
        </pattern>
        <clipPath id="earth"><circle cx="240" cy="174" r="122" /></clipPath>
      </defs>
      <circle cx="240" cy="174" r="143" stroke="#1384bb" strokeOpacity=".36" strokeDasharray="2 6" />
      <ellipse cx="240" cy="174" rx="213" ry="77" transform="rotate(-21 240 174)" stroke="#45abde" />
      <circle cx="240" cy="174" r="126" fill="url(#ocean)" stroke="white" strokeWidth="3" />
      <g clipPath="url(#earth)">
        <g stroke="#9cecff" opacity=".32">
          {[38, 78, 108].map(rx => <ellipse key={rx} cx="240" cy="174" rx={rx} ry="124" />)}
          {[84, 114, 144, 174, 204, 234, 264].map(y => <path key={y} d={`M110 ${y}q130 24 260 0`} />)}
        </g>
        <g fill="url(#land)">
          <path d="M125 145l22-16 30 2 11 13 25 1 11 25 17 2-10 15-13 8-1 24-23 31-12-3-9-25-6-28-10-13-26-2-13-13ZM219 222l8-18 5 2-6 20Z" />
          <path d="M129 119l18-12 8-15 16-1 17-25 79-20 79 41 16 34-12 21-14-3-8 19-14 6-4 16-16-18-18 1-11 20-13-25-16-6-9 14-18-25-24-11-14-14-9 8-10-6-15 8ZM301 179l12 13 28 4 8 10-32-3ZM311 232l20-20 21 4 12 24-18 16-14-13-20 4Z" />
        </g>
        {["M249 153Q212 78 151 101","M249 153Q315 103 336 147","M249 153Q261 239 329 229","M249 153Q197 141 190 218"].map(d => (
          <g key={d}>
            <path d={d} stroke="white" opacity=".65" />
            <path d={d} className={styles.signal} stroke="#96ffff" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="9 100" />
          </g>
        ))}
        {[[151,101],[336,147],[329,229],[190,218]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#075587" strokeWidth="2" />
        ))}
        <circle cx="249" cy="153" r="13" stroke="white" strokeWidth="2" className={styles.ping} />
        <circle cx="249" cy="153" r="6" fill="#00eddb" stroke="#042a55" strokeWidth="3" />
      </g>
      <path d="M27 174a213 77 0 0 0 426 0" transform="rotate(-21 240 174)" stroke="white" strokeWidth="2" />
      <path d="M249 153v39l-32 24" stroke="white" strokeWidth="1.5" />
      <rect x="152" y="215" width="94" height="31" rx="15" fill="#042348" stroke="#fff" />
      <circle cx="169" cy="230" r="4" fill="#5fffd8" />
      <text x="181" y="235" fill="white" fontSize="14" fontWeight="600">Karachi</text>
      {satellites.map(({x,y,icon}) => (
        <g key={icon} transform={`translate(${x} ${y})`}>
          <g className={styles.satellite}>
            <rect x="-30" y="-30" width="60" height="60" rx="19" fill="#f9fdff" stroke="white" strokeWidth="2" />
            <path d={icon} stroke="#0876b4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
    </svg>
  );
}
