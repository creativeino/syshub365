import Illustration3D from "./Illustration3D";
import { Signal } from "./StudioArt";
import styles from "./StudioArt.module.css";

const plate = "M112 0Q112-6 125-13L278-94Q300-106 322-94L475-13Q501 0 475 13L322 94Q300 106 278 94L125 13Q112 6 112 0Z";
const side = "M112 0V20Q112 27 125 33L278 114Q300 126 322 114L475 33Q488 26 488 20V0Z";

export function Platform({ y, dark = false }: { y: number; dark?: boolean }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={side} fill={dark ? "url(#navy)" : "url(#steel)"}/>
      <path d={plate} fill={dark ? "url(#navy)" : "url(#porcelain)"} stroke={dark ? "#67dcff" : "white"} strokeWidth="2"/>
      <path d={plate} transform="translate(30 0) scale(.9)" stroke={dark ? "#57c6ff" : "#629ee0"} opacity=".6"/>
      <Signal d="M122 20L279 103Q300 115 321 103L478 20" color={dark ? "#53f8ff" : "#efffff"} delay={dark ? 1.6 : 0}/>
      {[0,1,2].map(i => <circle key={i} cx={438+i*9} cy={49-i*4.8} r="2.6" fill="#8cffff" className={styles.pulse} style={{animationDelay:`-${i*.6}s`}}/>)}
      {Array.from({length:10},(_,i) => <path key={i} d={`M${152+i*6} ${32+i*3.18}v8`} stroke="#031a48" opacity=".55" strokeWidth="3"/>)}
    </g>
  );
}

export default function TechCore() {
  return <Illustration3D scene="techcore" className="max-w-[540px]" />;
}
