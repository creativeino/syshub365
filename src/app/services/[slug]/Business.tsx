import { Badge, Signal } from "@/components/art/StudioArt";
import s from "@/components/art/StudioArt.module.css";
import m from "./Scenes.module.css";

export function Analytics() {
  return <>
    <g transform="translate(200 200) rotate(-20)">
      <g className={s.drift}>
        <circle r="138" fill="url(#navy)" cy="14"/>
        <circle r="138" fill="url(#porcelain)" stroke="white" strokeWidth="3"/>
        <g className={s.spin}>
          {["#0f6bed","#22c5ff","#10d1bd","#123670"].map((stroke,i)=>
            <circle key={stroke} r="92" stroke={stroke} strokeWidth="76" strokeLinecap="butt" pathLength="100"
              strokeDasharray={[`33 67`,`23 77`,`13 87`,`27 73`][i]} strokeDashoffset={[0,-34,-58,-72][i]}/>
          )}
        </g>
        <circle r="45" fill="url(#navy)"/>
        <path d="M-15 14l30-28M-14-12h1M13 12h1" stroke="#adffff" strokeWidth="8"/>
      </g>
    </g>
    <g transform="translate(176 413) skewY(-9)">
      { [88,127,109,176,224,276].map((height,i)=>
        <g key={height} transform={`translate(${i*59} 0)`}>
          <g className={s.bar} style={{animationDelay:`-${i*.39}s`}}>
            <rect width="46" y={-height} height={height} rx="8" fill={i%2 ? "url(#cobalt)" : "url(#glass)"} stroke="white" strokeWidth="2"/>
            <path d={`M34 -7V${-height+8}`} stroke="#c2ffff" opacity=".4" strokeWidth="4"/>
          </g>
        </g>)}
      <path d="M-18 2H367" stroke="#11376a" strokeWidth="6"/>
    </g>
  </>;
}

export function CRM() {
  return <>
    {[[111,141],[476,128],[472,359],[109,367]].map(([x,y],i)=>
      <g key={x}>
        <Signal d={`M${x} ${y}Q300 ${y} 300 250`} color="#098dea" delay={i*.65}/>
        <g transform={`translate(${x} ${y})`}>
          <g className={i%2 ? s.float : s.drift}>
            <circle r="69" fill="url(#porcelain)" stroke="white" strokeWidth="4"/>
            <circle cy="-14" r="24" fill={["#1376ee","#125892","#09b4b2","#5353cc"][i]}/>
            <path d="M-44 33Q-39 8 0 14Q39 8 44 33Q0 79-44 33Z" fill="url(#cobalt)"/>
            <circle cx="48" cy="-44" r="13" fill="#08cfac" stroke="white" strokeWidth="4" className={s.pulse} style={{animationDelay:`-${i*.5}s`}}/>
          </g>
        </g>
      </g>
    )}
    <g transform="rotate(5 300 250)">
      <rect x="196" y="97" width="208" height="306" rx="28" fill="url(#navy)" stroke="white" strokeWidth="4"/>
      <rect x="214" y="128" width="173" height="252" rx="18" fill="url(#porcelain)"/>
      <path d="M261 92v33m76-33v33" stroke="url(#steel)" strokeWidth="16"/>
      <circle cx="300" cy="203" r="53" fill="url(#glass)"/>
      <path className={m.beat} d="M300 228C234 181 292 165 300 191C308 165 366 181 300 228" fill="white"/>
      <path d="M246 285H354m-108 23h75m-75 23h93" stroke="#699bcf" strokeWidth="11" className={s.type} pathLength="100"/>
    </g>
  </>;
}

export function Commerce() {
  return <>
    <rect x="119" y="153" width="362" height="252" rx="18" fill="url(#navy)" stroke="white" strokeWidth="4"/>
    <rect x="142" y="198" width="316" height="183" rx="8" fill="url(#ice)"/>
    <path d="M110 410H490" stroke="url(#steel)" strokeWidth="23"/>
    {Array.from({length:8},(_,i)=>
      <path key={i} d={`M${130+i*42.5} 92h42.5L${144+i*52} 168a26 26 0 0 1-52 0Z`}
        fill={i%2 ? "url(#porcelain)" : "url(#glass)"} stroke="white" strokeWidth="1.5"/>
    )}
    <path d="M132 89H468" stroke="#113967" strokeWidth="12"/>
    <g transform="translate(272 335)">
      <g className={m.packet}>
        <path d="M-94 83L-77-75H77L94 83Z" fill="url(#cobalt)" stroke="white" strokeWidth="4"/>
        <path d="M-38-42V-84a38 38 0 0 1 76 0V-42" stroke="#06377a" strokeWidth="12"/>
        <path d="M-30 10l21 21 42-47" stroke="white" strokeWidth="12" className={s.draw} pathLength="100"/>
      </g>
    </g>
    <g transform="translate(437 360) rotate(11)">
      <g className={s.drift}>
        <rect x="-91" y="-57" width="182" height="114" rx="16" fill="url(#glass)" stroke="white" strokeWidth="3"/>
        <rect x="-90" y="-39" width="180" height="19" fill="#001d4c"/>
        <path d="M-67 28h68" stroke="white" strokeWidth="9" strokeDasharray="10 15"/>
        <circle cx="47" cy="25" r="16" fill="#70fff5"/><circle cx="63" cy="25" r="16" fill="white" opacity=".66"/>
      </g>
    </g>
  </>;
}

export function Strategy() {
  return <>
    <g transform="translate(372 213) rotate(-9)">
      <circle cx="13" cy="9" r="164" fill="url(#navy)"/>
      {[164,129,96,62,31].map((r,i)=><circle key={r} r={r} fill={i%2 ? "url(#porcelain)" : "url(#glass)"} stroke="white" strokeWidth="3"/>)}
      <circle className={m.wave} r="53" stroke="#78ffff" strokeWidth="4"/>
      <g className={m.key}>
        <path d="M0 0L117-116" stroke="#133d73" strokeWidth="13"/>
        <path d="M81-81L84-122 131-164 128-128 164-131 122-84Z" fill="url(#cobalt)" stroke="white" strokeWidth="3"/>
      </g>
    </g>
    <path d="M97 170C10 405 277 215 193 366S369 462 403 396" stroke="#2778b8" strokeDasharray="6 13" strokeWidth="4"/>
    <Badge icon="M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0" x={100} y={141}/>
    <circle cx="403" cy="396" r="13" fill="#18d6bd" stroke="white" strokeWidth="5"/>
  </>;
}
