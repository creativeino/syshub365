import { Platform } from "./TechCore";
import { Badge, CodePanel, Glyph, Graph, Signal } from "./StudioArt";
import styles from "./StudioArt.module.css";
import type { ServiceDetail } from "@/data/services";

export type Category = ServiceDetail["category"] | "All";

const satellites = {
  "AI & Data": "M6 7L12 3 18 7V17L12 21 6 17ZM6 7L18 17M6 17L18 7M12 3V21",
  "Cloud & Security": "M12 2L3 6V11Q3 18 12 22Q21 18 21 11V6ZM8 12L11 15 16 9",
  "Design & Growth": "M4 4L20 9 16 16 9 20ZM4 4L10 10M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
};

export default function Systems({ icon, category }: { icon: string; category: Category }) {
  return <>
    <Platform y={338} dark/>
    <Platform y={303}/>
    <Platform y={267} dark/>
    <g transform="translate(300 270) scale(1 .48)">
      <circle r="122" stroke="#a7ffff" strokeWidth="2"/>
      <circle r="111" stroke="#56dfff" strokeWidth="8" strokeDasharray="4 11" className={styles.spin}/>
      <circle r="135" fill="url(#light)" className={styles.pulse}/>
    </g>
    <path d="M190 141L222 282Q300 330 378 282L410 141Z" fill="url(#ice)" opacity=".34"/>
    {[230,258,300,342,370].map((x,i) => <Signal key={x} d={`M${x} 285V160`} delay={i*.75}/>)}
    <g transform="translate(300 149)">
      <g className={styles.drift} key={icon}>
        <circle r="113" stroke="#fff" fill="#ffffff59" strokeWidth="2"/>
        <circle r="106" stroke="#007ddd" strokeWidth="2" strokeDasharray="3 8" className={styles.spin}/>
        <circle r="96" fill="url(#steel)" cy="6"/>
        <circle r="96" fill="url(#glass)" stroke="white" strokeWidth="3"/>
        <circle r="83" fill="url(#navy)" stroke="#7effff" strokeWidth="2"/>
        <circle r="74" stroke="#53defe" strokeWidth="3" strokeDasharray="50 66.24" className={styles.spin}/>
        <Glyph icon={icon} size={103}/>
      </g>
    </g>
    {category === "All" || category === "Engineering"
      ? <g transform="translate(108 207) rotate(-9) scale(.92)"><CodePanel/></g>
      : <Badge x={103} y={203} icon={satellites[category]}/>}
    <g transform="translate(497 204) rotate(9) scale(.94)"><Graph/></g>
  </>;
}
