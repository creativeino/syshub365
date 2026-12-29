"use client";

import { useId, useState, type PointerEvent } from "react";
import styles from "./SolutionConsole.module.css";

const symbols = {
  finance: "M3 9h18M3 9l9-5 9 5M5 12v5m5-5v5m4-5v5m5-5v5M3 20h18",
  inventory: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",
  approvals: "M8 4H5a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3M8 2h8v5H8zM8 14l3 3 5-6",
  pipeline: "M3 5h18l-7 8v6l-4 2v-8z",
  scoring: "M11 3c0 6-3 9-9 9 6 0 9 3 9 9 0-6 3-9 9-9-6 0-9-3-9-9ZM19 2v5m-2.5-2.5h5",
  automation: "M13 2L4 14h7l-1 8 10-13h-8z",
};

type ModuleId = keyof typeof symbols;

export interface ConsoleModule {
  id: ModuleId;
  label: string;
  headlineMetric: string;
  headlineDelta: string;
  headlineLabel: string;
  weeks: number[];
  bars: { label: string; value: string; pct: number; tag: string }[];
  floatingTop: { kicker: string; value: string; sub: string };
  floatingBottom: { title: string; meta: string };
}

function weekValue(id: ModuleId, value: number) {
  switch (id) {
    case "finance": return value + "%";
    case "inventory": return value + "k";
    case "approvals": return value + " min";
    case "pipeline": return "$" + value + "k";
    case "scoring": return value + "/100";
    case "automation": return value + " hrs";
  }
}

function ModuleMark({ id }: { id: ModuleId }) {
  const uid = useId();
  const face = "M8 30Q2 26 9 22L43 5Q50 1 57 5L91 22Q98 26 92 30L57 48Q50 52 43 48Z";
  return (
    <svg className={styles.mark} viewBox="0 0 100 90" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={uid + "face"} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--ice)"/>
          <stop offset=".45" stopColor="var(--blue)"/>
          <stop offset="1" stopColor="var(--deep)"/>
        </linearGradient>
        <linearGradient id={uid + "edge"}>
          <stop stopColor="var(--ice)"/>
          <stop offset=".09" stopColor="var(--deep)"/>
          <stop offset=".43" stopColor="var(--blue)"/>
          <stop offset=".5" stopColor="var(--ice)"/>
          <stop offset=".57" stopColor="var(--deep)"/>
          <stop offset=".94" stopColor="var(--blue)"/>
          <stop offset="1" stopColor="var(--ice)"/>
        </linearGradient>
      </defs>
      {[2, 1, 0].map(layer => (
        <g key={layer} transform={`translate(0 ${layer * 15})`} opacity={1 - layer * .21}>
          <path d="M5.6 26v6q0 2 3 4L43 54q7 4 14 0l34.4-18q3-2 3-4v-6L50 45Z"
            fill={`url(#${uid}edge)`} stroke="var(--blue)" />
          <path d={face} fill={layer ? "#11284b" : `url(#${uid}face)`} stroke="var(--ice)" strokeWidth="1.3"/>
          {layer > 0 && <path d="M64 42l20-10" stroke="var(--ice)" strokeWidth="2" />}
        </g>
      ))}
      <path d={symbols[id]} transform="translate(50 26) scale(1.85 1.08) rotate(-30) translate(-12 -12)"
        stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Trend({ data }: { data: ConsoleModule }) {
  const uid = useId();
  const [selection, setSelection] = useState<number | null>(null);
  const { weeks, id } = data;
  const last = weeks.length - 1;
  const index = selection ?? last;
  const low = Math.min(...weeks);
  const span = Math.max(...weeks) - low || 1;
  const points = weeks.map((v, i) => ({ x: i * 100, y: 97 - (v - low) / span * 80 }));
  // Horizontal tangents at samples keep the curve inside each pair of readings.
  const curve = points.reduce((path, { x, y }, i) => i === 0 ? `M0 ${y}`
    : path + ` C${x - 56} ${points[i - 1].y} ${x - 44} ${y} ${x} ${y}`, "");
  const position = `${index / last * 100}%`;
  const reading = weekValue(id, weeks[index]);

  return (
    <div className={styles.trend}>
      <div className={styles.plot}>
        <svg viewBox={`0 0 ${last * 100} 116`} preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={uid + "fill"} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--blue)" stopOpacity=".46"/>
              <stop offset="1" stopColor="var(--blue)" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id={uid + "stroke"}>
              <stop stopColor="var(--blue)"/>
              <stop offset="1" stopColor="var(--ice)"/>
            </linearGradient>
          </defs>
          {[17, 57, 97].map(y => <path key={y} d={`M0 ${y}H${last * 100}`} stroke="#c4eaff26" strokeDasharray="4 5"/>)}
          {points.map(({x}) => <path key={x} d={`M${x} 0V116`} stroke="#c4eaff12"/>)}
          <path className={styles.area} d={curve + ` V116 H0Z`} fill={`url(#${uid}fill)`} />
          <path className={styles.curve} d={curve} stroke={`url(#${uid}stroke)`} strokeWidth="2.6"
            strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength="1"/>
        </svg>
        <div className={styles.marker} style={{ left: position, top: `${points[index].y / 116 * 100}%` }}>
          {selection !== null && (
            <span className={styles.tooltip} data-edge={index === 0 ? "left" : index === last ? "right" : undefined}>
              {reading}
            </span>
          )}
        </div>
        <input className={styles.scrubber} type="range" min={0} max={last} value={index}
          aria-label={data.headlineLabel + " by week"} aria-valuetext={`Week ${index + 1}, ${reading}`}
          onChange={e => setSelection(e.currentTarget.valueAsNumber)}
          onFocus={() => setSelection(index)}
          onBlur={() => setSelection(null)}
          onPointerMove={e => {
            if (e.pointerType !== "mouse") return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            setSelection(Math.round(Math.max(0, Math.min(1, ratio)) * last));
          }}
          onPointerLeave={e => { if (e.pointerType === "mouse") setSelection(null); }}
        />
        <div className={styles.axis} aria-hidden="true">
          {weeks.map((_, i) => <span key={i} data-selected={index === i} style={{ left: `${i / last * 100}%` }}>W{i + 1}</span>)}
        </div>
      </div>
    </div>
  );
}

interface ConsoleProps {
  title: string;
  solution: "erp" | "crm";
  modules: ConsoleModule[];
}

export default function SolutionConsole({ title, solution, modules }: ConsoleProps) {
  const [active, setActive] = useState(0);
  const data = modules[active];
  const { floatingTop: kpi, floatingBottom: event } = data;

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = e.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    stage.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
    stage.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    stage.style.setProperty("--light", `${x * 100}%`);
  }

  function reset(e: PointerEvent<HTMLDivElement>) {
    for (const key of ["--rx", "--ry", "--light"]) e.currentTarget.style.removeProperty(key);
  }

  return (
    <div className={`lg:col-span-7 ${styles.stage}`} data-solution={solution}
      onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className={styles.device}>
        <div className={styles.screen}>
          <div className={styles.header}>
            <div className={styles.brand}>
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M1 7l11-6 11 6-11 6z" fill="var(--ice)"/>
                <path d="M1 10l11 6 11-6v3l-11 6-11-6z" fill="var(--blue)"/>
                <path d="M1 15l11 6 11-6v3l-11 6-11-6z" fill="var(--blue)" opacity=".65"/>
              </svg>
              {title}
            </div>
            <div className={styles.tabs} role="group" aria-label={title + " modules"}>
              {modules.map((item, i) => (
                <button key={item.id} type="button" aria-pressed={active === i}
                  onClick={() => setActive(i)}>{item.label}</button>
              ))}
            </div>
          </div>
          <div key={data.id} className={styles.body}>
            <div className={styles.overview}>
              <div aria-live="polite" aria-atomic="true">
                <div className={styles.headline}>{data.headlineMetric} <span>{data.headlineDelta}</span></div>
                <p>{data.headlineLabel}</p>
              </div>
              <div className={styles.kpi}>
                <ModuleMark id={data.id}/>
                <div>
                  <p>{kpi.kicker}</p>
                  <strong>{kpi.value}</strong>
                  <small>{kpi.sub}</small>
                </div>
              </div>
            </div>
            <Trend data={data}/>
            <dl className={styles.metrics}>
              {data.bars.map((bar, i) => (
                <div key={bar.label}>
                  <dt>{bar.label}</dt>
                  <dd>{bar.value}<span>{bar.tag}</span></dd>
                  <dd className={styles.track} aria-hidden="true">
                    <div style={{ width: bar.pct + "%", animationDelay: i * 75 + "ms" }} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.demo}><i/>Interactive demo</div>
        </div>
        <div key={data.id + "-event"} className={styles.event}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <circle cx="15" cy="15" r="15" fill="currentColor" opacity=".12"/>
            <path d="M8 15l4.5 4.5L22 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div><strong>{event.title}</strong><p>{event.meta}</p></div>
        </div>
      </div>
    </div>
  );
}
