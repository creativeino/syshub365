import { Badge, CodePanel, Graph, Signal } from "@/components/art/StudioArt";
import s from "@/components/art/StudioArt.module.css";
import m from "./Scenes.module.css";

function Browser() {
  return <g transform="translate(300 230) rotate(-6)">
    <rect x="-202" y="-141" width="404" height="298" rx="25" fill="url(#steel)"/>
    <rect x="-202" y="-149" width="404" height="298" rx="25" fill="url(#navy)" stroke="white" strokeWidth="3"/>
    <path d="M-200-103H200" stroke="#7ddaff" opacity=".36"/>
    {["#ff888b","#ffc95b","#49fadc"].map((fill,i) => <circle key={fill} fill={fill} cx={-175+18*i} cy="-125" r="5"/>)}
    <rect x="-92" y="-132" width="219" height="13" rx="6" fill="#82d7ff" opacity=".26"/>
    <rect x="-179" y="-81" width="358" height="208" rx="13" fill="url(#porcelain)"/>
    <rect x="-158" y="-59" width="310" height="96" rx="9" fill="url(#glass)"/>
    <g stroke="white" strokeWidth="9">
      <path d="M-139-30h107m-107 22h75"/>
      <path d="M56-32L33-11 56 9M101-32L124-11 101 9M87-39L70 17"/>
    </g>
    {[-155,-49,57].map((x,i) => <g key={x} transform={`translate(${x} 61)`}>
      <path className={s.type} style={{animationDelay:`-${i+.9}s`}} d="M0 0h83M0 17h50M0 34h69" pathLength="100" stroke="#408cce" strokeWidth="8"/>
    </g>)}
  </g>;
}

export function Web() {
  return <>
    <Browser/>
    <g transform="translate(152 366) rotate(8) scale(1.28)"><CodePanel/></g>
    <g className={m.pointer}>
      <path d="M403 268L426 358 443 325 481 313Z" fill="url(#cobalt)" stroke="white" strokeWidth="5"/>
    </g>
  </>;
}

export function Mobile() {
  return <>
    <g transform="rotate(12 296 250)">
      <rect x="182" y="36" width="230" height="427" rx="39" fill="url(#steel)"/>
      <rect x="192" y="30" width="228" height="426" rx="39" fill="url(#navy)" stroke="white" strokeWidth="3"/>
      <rect x="204" y="43" width="204" height="400" rx="29" fill="url(#porcelain)"/>
      <rect x="268" y="51" width="75" height="16" rx="8" fill="#071a41"/>
      <rect x="218" y="85" width="176" height="133" rx="15" fill="url(#glass)"/>
      <circle cx="306" cy="151" r="39" stroke="white" strokeWidth="12" opacity=".35"/>
      <g transform="translate(306 151)">
        <circle className={s.spin} r="39" stroke="white" strokeWidth="12" strokeDasharray="177 69"/>
        <path d="M-15 0l10 11 20-23" stroke="white" strokeWidth="7"/>
      </g>
      {[252,311,370].map((y,i)=><g key={y}>
        <rect x="223" y={y-17} width="35" height="35" rx="10" fill={["#56dfd3","#2d90fd","#7265f4"][i]}/>
        <path d={`M274 ${y-8}h92m-92 17h64`} className={s.type} style={{animationDelay:`-${i}s`}} pathLength="100" stroke="#79b0de" strokeWidth="8"/>
      </g>)}
      <path d="M274 425h63" stroke="#1e365b" strokeWidth="6"/>
    </g>
    <Badge x={152} y={170} icon="M3 4h18v13H9l-6 4ZM8 10h.1m4 0h.1m4 0h.1"/>
    <g transform="translate(443 339) rotate(-6)"><Graph/></g>
  </>;
}

export function AI() {
  return <>
    {[1,-1].map(dir=><g key={dir} transform={dir===1 ? undefined : "translate(600 0) scale(-1 1)"}>
      {[0,1,2,3].map((n)=><g key={n}>
        <Signal d={`M${65+n*8} ${93+98*n}H133L201 ${180+44*n}`} color="#068bec" delay={n*.82}/>
        <circle cx={65+n*8} cy={93+98*n} r="10" fill="url(#glass)" stroke="white" strokeWidth="3"/>
      </g>)}
    </g>)}
    <g transform="translate(300 250)">
      <g className={s.spin}>
        <circle r="187" stroke="#189bdf" strokeWidth="2" strokeDasharray="6 12"/>
        <circle cx="187" r="12" fill="url(#navy)" stroke="white" strokeWidth="3"/>
        <circle cx="-187" r="12" fill="url(#navy)" stroke="white" strokeWidth="3"/>
      </g>
      <circle r="164" fill="url(#glass)" stroke="white" strokeWidth="4"/>
      <circle r="153" fill="url(#navy)"/>
      <circle r="142" fill="url(#microgrid)"/>
      <circle r="142" fill="url(#light)" opacity=".32" className={s.pulse}/>
      {[-1,1].map(dir=><g key={dir} transform={`scale(${dir} 1)`}>
        <path d="M6-82Q6-122 50-110Q78-105 80-73Q112-70 110-34Q143-2 110 32Q115 70 77 80Q73 119 32 113Q6 113 6 82Z" fill="#157bfc" fillOpacity=".35" stroke="#9defff" strokeWidth="4"/>
        {["M6-55H37L58-76","M6 13L44-26H83","M6 72H39L71 40H106","M56 90V56","M47-26V10H77"].map((d,i)=><Signal key={d} d={d} delay={i*.66}/>)}
        {[[58,-76],[83,-26],[77,10],[56,90],[39,72],[44,-26]].map(([x,y],i)=><circle key={x} cx={x} cy={y} r="7" fill="white" className={s.pulse} style={{animationDelay:`-${i*.42}s`}}/>)}
      </g>)}
    </g>
  </>;
}

export function ERP() {
  const nodes = [
    [131,110,"M3 9l9-6 9 6ZM5 12v6m7-6v6m7-6v6M3 21h18"],
    [464,110,"M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10"],
    [131,384,"M3 20v-3q0-5 7-5t7 5v3M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 6M18 13q4 1 4 6"],
    [464,384,"M3 4h12v13H3ZM15 8h4l3 5v4h-7M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0"],
  ] as const;
  return <>
    {nodes.map(([x,y,icon],i)=><g key={icon}>
      <Signal d={`M300 250H${x}V${y}`} color="#068bdd" delay={i*.8}/>
      <Badge icon={icon} x={x} y={y}/>
    </g>)}
    <g transform="translate(300 250)">
      <circle r="123" fill="url(#navy)" stroke="white" strokeWidth="4"/>
      <circle className={s.spin} r="108" stroke="#277ec6" strokeWidth="5" strokeDasharray="4 13"/>
      <g className={s.spin}>
        <circle r="76" stroke="url(#ice)" strokeWidth="23"/>
        <circle r="89" stroke="#65e2ff" strokeWidth="20" strokeDasharray="13 15"/>
      </g>
      <text fill="white" textAnchor="middle" fontSize="43" fontWeight="700" y="16">ERP</text>
    </g>
  </>;
}

export function Cloud() {
  return <>
    <g className={s.float}>
      <path d="M186 269a72 72 0 0 1-12-143 106 106 0 0 1 205-5 76 76 0 1 1 33 148Z" fill="url(#glass)" stroke="white" strokeWidth="4"/>
      <path d="M256 145l-26 26-26-26m26 26V113M344 161l26-26 26 26m-26-26v75" stroke="white" strokeWidth="11"/>
      <path d="M254 158h92" stroke="#bcffff" strokeWidth="4" strokeDasharray="3 11"/>
    </g>
    {[134,300,466].map((x,i)=><g key={x}>
      <Signal d={`M300 195V300H${x}V360`} color="#0971cf" delay={i*.82}/>
      <g transform={`translate(${x} 339)`}>
        {[0,36,72].map((y,j)=><g key={y} transform={`translate(0 ${y})`}>
          <rect x="-73" width="146" height="36" rx="9" fill="url(#navy)" stroke="white" strokeWidth="2"/>
          <path d="M-53 18h46" stroke="#75b4e9" strokeWidth="5" strokeDasharray="1 8"/>
          <circle cx="49" cy="18" r="6" fill="#5bffcb" className={s.pulse} style={{animationDelay:`-${(i+j)*.64}s`}}/>
        </g>)}
      </g>
    </g>)}
  </>;
}
