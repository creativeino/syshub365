import { Badge, Signal } from "./StudioArt";
import styles from "./StudioArt.module.css";
import local from "./Publishing.module.css";

function Pen() {
  const signature = "M0 0Q54-83 29-23T58-24Q42 9 78-9L112-14";
  return <g>
    <path d={signature} stroke="#006ddd" strokeWidth="5" pathLength="100" className={styles.draw}/>
    <g className={local.pen} style={{offsetPath: `path("${signature}")`}}>
      <g transform="rotate(34)">
        <path d="M0 0L-14-42H14Z" fill="url(#navy)" stroke="white"/>
        <rect x="-15" y="-192" width="30" height="156" rx="9" fill="url(#cobalt)" stroke="#98ddff" strokeWidth="2"/>
        <path d="M-7-51V-176" stroke="#68ffff" opacity=".65" strokeWidth="4"/>
        <rect x="-16" width="32" y="-52" height="11" rx="3" fill="url(#ice)"/>
        <rect x="-17" width="34" y="-176" height="8" fill="url(#ice)"/>
        <path d="M12-172H22V-122" stroke="url(#steel)" strokeWidth="7"/>
      </g>
    </g>
  </g>;
}

function TextLines({ width = 129 }: { width?: number }) {
  return <>
    {[1,.76,.95,.65].map((fraction,i) => (
      <path key={i} d={`M0 ${i*21}h${width*fraction}`} className={styles.type} style={{animationDelay:`-${4.8-i*.45}s`}} pathLength="100" stroke="#89b5dd" strokeWidth="8"/>
    ))}
  </>;
}

export function Journal({ icon }: { icon: string }) {
  return <>
    <g transform="rotate(-7 300 250)">
      <g className={styles.drift}>
        <path d="M74 127Q187 114 300 158Q411 114 526 127V397Q420 375 322 421Q300 439 278 421Q180 375 74 397Z" fill="url(#navy)" stroke="#218bea" strokeWidth="6"/>
        {[1,-1].map(dir => (
          <g key={dir} transform={dir === 1 ? undefined : "translate(600 0) scale(-1 1)"}>
            {[39,26,13,0].map(dy => <path key={dy} transform={`translate(0 ${dy})`} d="M91 100Q203 83 300 134V373Q207 318 91 339Z" fill={dy ? "#c3e1fe" : "url(#porcelain)"} stroke="white" strokeWidth="3"/>)}
          </g>
        ))}
        <path d="M300 134V373" stroke="#99caff" strokeWidth="4"/>
        <path d="M121 144h112m-112 24h80" stroke="#0b3368" strokeWidth="14"/>
        <g transform="translate(121 212) skewY(6)"><TextLines/></g>
        <g transform="translate(333 155) skewY(-8)"><TextLines/></g>
        <path d="M165 333v67l18-14 18 14v-63" fill="url(#glass)"/>
        <g transform="translate(334 312)"><Pen/></g>
      </g>
    </g>
    <Badge icon={icon} x={117} y={112}/>
  </>;
}

export function Terms() {
  return <g transform="rotate(-9 300 250)">
    <g className={styles.drift}>
      <rect x="156" y="54" width="298" height="390" rx="30" fill="url(#navy)" stroke="url(#steel)" strokeWidth="6"/>
      <rect x="177" y="79" width="256" height="339" rx="14" fill="url(#porcelain)"/>
      <rect x="237" y="42" width="136" height="55" rx="15" fill="url(#steel)" stroke="white" strokeWidth="3"/>
      <path d="M271 69h68" stroke="#103365" strokeWidth="10"/>
      <path d="M209 137h143" stroke="#103365" strokeWidth="14"/>
      <g transform="translate(210 178)"><TextLines width={185}/></g>
      <path d="M210 371H400" stroke="#88b8db" strokeWidth="3"/>
      <g transform="translate(247 351)"><Pen/></g>
    </g>
    <Badge icon="M4 12l5 5L20 6" x={132} y={304}/>
  </g>;
}

export function Privacy() {
  return <>
    {[1,-1].map(dir => <g key={dir} transform={dir === 1 ? undefined : "translate(600 0) scale(-1 1)"}>
      {[0,1,2].map(i => <g key={i} transform={`translate(0 ${i*72})`}>
        <Signal d="M224 187H149L115 153H59" color="#178be5" delay={i*.8}/>
        <circle cx="59" cy="153" r="8" stroke="#178be5" strokeWidth="3" fill="white"/>
      </g>)}
    </g>)}
    <g className={styles.drift}>
      <path d="M300 39Q376 90 478 102V224Q474 365 300 448Q126 365 122 224V102Q224 90 300 39Z" fill="url(#steel)" stroke="white" strokeWidth="4"/>
      <path d="M300 54Q383 105 462 114V221Q460 350 300 425Q140 350 138 221V114Q217 105 300 54Z" fill="url(#glass)" stroke="#acffff" strokeWidth="3"/>
      <path d="M300 79Q377 123 440 132V221Q433 340 300 400Q167 340 160 221V132Q223 123 300 79Z" fill="url(#navy)" stroke="white" strokeWidth="3"/>
      <path d="M300 79Q377 123 440 132V221Q433 340 300 400Z" fill="#286de0" opacity=".38"/>
      <path d="M251 223V185a49 49 0 0 1 98 0V223" stroke="url(#ice)" strokeWidth="19" className={local.shackle}/>
      <rect x="222" y="208" width="156" height="121" rx="26" fill="url(#glass)" stroke="white" strokeWidth="4"/>
      <path d="M300 278v18" stroke="white" strokeWidth="15"/>
      <circle cx="300" cy="260" r="19" fill="white"/>
      <g className={local.scan}>
        <ellipse cx="300" cy="200" rx="160" ry="24" fill="url(#light)"/>
        <path d="M164 200h272" stroke="#9dffff" strokeWidth="3"/>
      </g>
    </g>
    <Badge icon="M4 12l5 5L20 6" x={440} y={340}/>
  </>;
}
