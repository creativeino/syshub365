import { Badge, Graph } from "@/components/art/StudioArt";
import s from "@/components/art/StudioArt.module.css";
import m from "./Scenes.module.css";

export function Marketing() {
  return <>
    <g transform="rotate(-16 300 250)">
      <path d="M130 242L152 393Q158 425 211 404L207 264Z" fill="url(#navy)" stroke="white" strokeWidth="4"/>
      <rect x="62" y="181" width="170" height="111" rx="33" fill="url(#cobalt)" stroke="white" strokeWidth="4"/>
      <path d="M121 166H217Q324 151 399 83V389Q324 321 217 307H121Z" fill="url(#glass)" stroke="white" strokeWidth="4"/>
      <path d="M129 169V303M210 169V303" stroke="#96ffff" strokeWidth="11"/>
      <ellipse cx="396" cy="236" rx="61" ry="156" fill="url(#navy)" stroke="white" strokeWidth="7"/>
      <ellipse cx="385" cy="236" rx="33" ry="82" fill="url(#cobalt)"/>
      <g stroke="#057dce" strokeWidth="10">
        <path className={m.beat} d="M489 233h51M475 168l42-27M475 304l42 27"/>
      </g>
      <path className={m.wave} d="M405 180q45 56 0 112" stroke="#88ffff" strokeWidth="7"/>
    </g>
    <g transform="translate(426 367) rotate(7)"><Graph/></g>
  </>;
}

export function Graphics() {
  return <>
    <g transform="translate(150 270) rotate(-28)">
      {["#0c2750","#254dd7","#049ff7","#1cdbca"].map((fill,i)=>
        <g key={fill} transform={`rotate(${i*19} 0 131)`}>
          <rect x="-42" y="-163" width="84" height="332" rx="17" fill="url(#porcelain)" stroke="white" strokeWidth="3"/>
          {[1,.7,.4].map((opacity,j)=><rect key={j} x="-32" y={-150+j*78} width="64" height="68" rx="8" fill={fill} fillOpacity={opacity}/>)}
        </g>)}
      <circle cy="131" r="14" fill="url(#navy)"/>
    </g>
    <g transform="translate(395 275)">
      <path d="M-144 70Q-120-101 0 0T136-105" stroke="#8dc7f6" strokeWidth="4"/>
      <path d="M-144 70Q-120-101 0 0" stroke="#0763e8" strokeWidth="8" pathLength="100" className={s.draw}/>
      <path d="M-85-71L85 71" stroke="#0789ea" strokeWidth="3"/>
      {[[0,0],[-85,-71],[85,71],[-144,70],[136,-105]].map(([x,y])=><circle key={x} cx={x} cy={y} r="10" stroke="#0763e8" strokeWidth="4" fill="white"/>)}
      <g className={m.pencil}>
        <g transform="rotate(22)">
          <path d="M0 0L-71-103-35-156H35L71-103Z" fill="url(#glass)" stroke="white" strokeWidth="5"/>
          <path d="M0-5V-98" stroke="#0c3269" strokeWidth="7"/>
          <circle cy="-98" r="14" fill="url(#navy)"/>
          <rect x="-55" y="-215" width="110" height="70" rx="14" fill="url(#navy)" stroke="#8bdaff" strokeWidth="4"/>
        </g>
      </g>
    </g>
  </>;
}

export function UX() {
  return <>
    <g transform="rotate(6 300 250)">
      <rect x="91" y="71" width="417" height="332" rx="18" fill="url(#porcelain)" stroke="#1572de" strokeWidth="3"/>
      {[[91,71],[508,71],[91,403],[508,403]].map(([x,y])=>
        <rect key={x+y} x={x-9} y={y-9} width="18" height="18" fill="white" stroke="#1572de" strokeWidth="3"/>
      )}
      <g transform="translate(119 100)">
        <rect width="201" height="100" rx="12" fill="url(#glass)"/>
        <circle cx="146" cy="37" r="19" fill="white"/>
        <path d="M12 88L74 24 132 88 159 65 188 88Z" fill="#0b468e"/>
        <path d="M0 135H188M0 162H124" stroke="#6e9ec8" strokeWidth="12"/>
        <path d="M246 5h95m-95 27h65" stroke="#052750" strokeWidth="14"/>
        {[85,141].map((y,i)=><g key={y}>
          <rect x="247" y={y} width="96" height="38" rx="19" fill={i ? "#b3cfe7" : "#10baa5"}/>
          <circle cx={i?269:321} cy={y+19} r="14" fill="white"/>
        </g>)}
        <rect y="206" width="343" height="61" rx="30" fill="url(#cobalt)"/>
        <path d="M145 236h53l-14-14m14 14-14 14" stroke="white" strokeWidth="6"/>
      </g>
    </g>
    <Badge x={92} y={306} icon="M4 20L12 3l8 17M7 15h10"/>
    <g className={m.pointer}>
      <path d="M424 309L445 399 463 365 500 354Z" fill="url(#navy)" stroke="white" strokeWidth="5"/>
    </g>
  </>;
}
