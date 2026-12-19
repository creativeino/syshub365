import { Badge } from "./StudioArt";
import styles from "./StudioArt.module.css";
import local from "./Portfolio.module.css";

export default function Portfolio({ icon }: { icon: string }) {
  return <>
    <g transform="rotate(-7 300 250)">
      <rect x="120" y="73" width="388" height="285" rx="26" fill="url(#glass)" transform="rotate(16 314 215)" stroke="white" strokeWidth="3"/>
      <rect x="87" y="107" width="426" height="297" rx="26" fill="url(#steel)"/>
      <rect x="87" y="96" width="426" height="297" rx="26" fill="url(#navy)" stroke="white" strokeWidth="3"/>
      {["#5dffe2","#7dd5ff","#4485ca"].map((fill,i) => <circle key={fill} cx={113+i*17} cy="120" r="5" fill={fill}/>)}
      <rect x="194" y="114" width="216" height="12" rx="6" fill="#5989c0" opacity=".5"/>
      <rect x="109" y="145" width="382" height="225" rx="12" fill="url(#ice)"/>
      <g className={local.sun}>
        <circle cx="383" cy="215" r="54" fill="white" opacity=".38"/>
        <circle cx="383" cy="215" r="41" fill="#fff5c3"/>
      </g>
      <g className={local.cloud} stroke="white" strokeWidth="7">
        <path d="M161 189h54m12 0h12m-26-13h44m124 48h42"/>
      </g>
      <path d="M109 291L237 202 351 304 427 240 491 290V350H109Z" fill="url(#glass)"/>
      <path d="M109 323L193 267 286 319 385 260 491 324V358Q491 370 479 370H121Q109 370 109 358Z" fill="url(#cobalt)"/>
      <path d="M109 340Q170 234 299 295T491 280" stroke="#8ff" strokeWidth="3" className={styles.draw} pathLength="100"/>
      <path d="M236 265L362 325" stroke="white" strokeWidth="2"/>
      {[ [236,265],[299,295],[362,325] ].map(([x,y]) => <rect key={x} x={x-6} y={y-6} width="12" height="12" fill="#0875fd" stroke="white" strokeWidth="3"/>)}
      <g className={local.cursor}>
        <path d="M362 325L384 403 398 374 429 366Z" fill="url(#navy)" stroke="white" strokeWidth="5"/>
      </g>
    </g>
    <Badge x={478} y={96} icon={icon}/>
    <g transform="translate(144 380) rotate(7)">
      <g className={styles.drift}>
        <rect x="-88" y="-31" width="176" height="62" rx="20" fill="url(#porcelain)" stroke="white" strokeWidth="3"/>
        {["#062456","#1557e5","#29b6fc","#41ead5"].map((fill,i) => <circle key={fill} cx={-57+i*38} r="16" fill={fill} className={local.swatch} style={{animationDelay:`-${i*.55}s`}}/>)}
      </g>
    </g>
  </>;
}
