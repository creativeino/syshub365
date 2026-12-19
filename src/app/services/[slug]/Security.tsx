import { Badge } from "@/components/art/StudioArt";
import s from "@/components/art/StudioArt.module.css";
import m from "./Scenes.module.css";

export function Security() {
  return <>
    <path d="M300 32L472 101V243Q468 361 300 461Q132 361 128 243V101Z" fill="url(#steel)" stroke="white" strokeWidth="4"/>
    <path d="M300 49L457 112V239Q450 351 300 438Q150 351 143 239V112Z" fill="url(#navy)" stroke="#5ce8ff" strokeWidth="3"/>
    <g stroke="url(#ice)" strokeWidth="9">
      {[104,84,64,44,24].map((r,i)=>
        <path key={r} d={`M${300-r} ${258+i*13}V230a${r} ${r} 0 1 1 ${2*r} 0q0 ${42+i*15} ${-16-i*6} ${65+i*14}`}/>
      )}
      <path d="M300 225q0 69-22 106"/>
    </g>
    <g className={m.sweep}>
      <ellipse cx="300" cy="144" rx="192" ry="31" fill="url(#light)"/>
      <path d="M147 144H453" stroke="#7cffff" strokeWidth="4"/>
    </g>
    <Badge icon="M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2" x={448} y={339}/>
  </>;
}

export function Support() {
  return <>
    <path d="M127 248V208a173 161 0 0 1 346 0V248" stroke="url(#navy)" strokeWidth="39"/>
    <path d="M127 220V208a173 161 0 0 1 346 0V220" stroke="url(#glass)" strokeWidth="18"/>
    <path d="M470 294Q471 425 320 425" stroke="url(#navy)" strokeWidth="19"/>
    <rect x="254" y="404" width="103" height="43" rx="21" fill="url(#glass)" stroke="white" strokeWidth="3"/>
    {[-1,1].map(dir=><g key={dir} transform={dir===1 ? undefined : "translate(600 0) scale(-1 1)"}>
      <rect x="77" y="205" width="99" height="155" rx="43" fill="url(#glass)" stroke="white" strokeWidth="4"/>
      <rect x="133" y="190" width="54" height="185" rx="27" fill="url(#navy)" stroke="#9ed7ff" strokeWidth="4"/>
      <path d="M100 253v42" stroke="white" strokeWidth="7"/>
    </g>)}
    <g transform="translate(300 242)">
      {[30,58,106,75,139,75,106,58,30].map((h,i)=>
        <rect key={i} className={m.beat} style={{animationDelay:`-${i*.15}s`}} x={-87+i*20} y={-h/2} height={h} width="14" rx="7" fill="url(#glass)"/>
      )}
    </g>
  </>;
}

export function License() {
  return <>
    <g transform="rotate(-10 285 250)">
      <rect x="104" y="74" width="340" height="345" rx="27" fill="url(#navy)" stroke="#a4e7ff" strokeWidth="4"/>
      <rect x="122" y="90" width="304" height="308" rx="16" fill="url(#porcelain)"/>
      <rect x="139" y="107" width="270" height="274" rx="9" stroke="#84bdf0" strokeWidth="3" strokeDasharray="8 7"/>
      <path d="M203 163h142" stroke="#0e3663" strokeWidth="19"/>
      <path d="M178 216h192m-192 26h192m-192 26h124" stroke="#7fb2e8" strokeWidth="10" className={s.type} pathLength="100"/>
      <g transform="translate(202 343)">
        <path d="M-26 23l-11 85L0 86l37 22L26 23" fill="url(#cobalt)"/>
        <circle r="52" fill="url(#glass)" stroke="white" strokeWidth="3"/>
        <path d="M-24-2l17 17 30-33" stroke="white" strokeWidth="9" className={s.draw} pathLength="100"/>
      </g>
    </g>
    <g transform="translate(452 254) rotate(-39)">
      <g className={m.key}>
        <path d="M-60-27H-225v64h39V15h32v22h38V15h56Z" fill="url(#glass)" stroke="white" strokeWidth="4"/>
        <circle r="78" fill="url(#cobalt)" stroke="white" strokeWidth="4"/>
        <circle cx="21" r="25" fill="url(#porcelain)" stroke="#72efff" strokeWidth="6"/>
      </g>
    </g>
  </>;
}
