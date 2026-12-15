"use client";

import styles from "./NotFoundArt.module.css";

const GRID_X = [118, 152, 186, 220, 254, 288, 322, 356];
const GRID_Y = [140, 168, 196, 224, 252, 280];

export default function NotFoundArt() {
  return (
    <div
      className={styles.stage}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }
        const el = event.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        el.style.setProperty("--nf-rx", `${(-y * 5.5).toFixed(2)}deg`);
        el.style.setProperty("--nf-ry", `${(x * 7).toFixed(2)}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--nf-rx");
        event.currentTarget.style.removeProperty("--nf-ry");
      }}
      onPointerCancel={(event) => {
        event.currentTarget.style.removeProperty("--nf-rx");
        event.currentTarget.style.removeProperty("--nf-ry");
      }}
    >
      <svg className={styles.artwork} viewBox="0 0 480 380" fill="none">
        <defs>
          <linearGradient id="nf-backplate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cceeff" />
            <stop offset="100%" stopColor="#77c7f0" />
          </linearGradient>

          <linearGradient id="nf-frame" x1="0.08" y1="0" x2="0.92" y2="1">
            <stop offset="0%" stopColor="#1e548a" />
            <stop offset="48%" stopColor="#082d57" />
            <stop offset="100%" stopColor="#04152e" />
          </linearGradient>

          <radialGradient id="nf-core" cx="0.28" cy="0.2" r="0.95">
            <stop offset="0%" stopColor="#72e8ff" />
            <stop offset="52%" stopColor="#0f83ca" />
            <stop offset="100%" stopColor="#05306b" />
          </radialGradient>

          <linearGradient id="nf-digit" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#b3eeff" />
            <stop offset="100%" stopColor="#35b5f2" />
          </linearGradient>

          <linearGradient id="nf-sweep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#75faff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#75faff" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="nf-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>

          <clipPath id="nf-screen-clip">
            <rect x="88" y="116" width="304" height="174" rx="16" />
          </clipPath>
        </defs>

        {/* Soft ambient radial aura behind console */}
        <circle cx="240" cy="188" r="168" fill="url(#nf-glow)" />

        {/* Orbital telemetry rings */}
        <ellipse
          cx="240"
          cy="190"
          rx="214"
          ry="118"
          transform="rotate(-17 240 190)"
          stroke="#46a8dd"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="4 7"
        />
        <ellipse
          cx="240"
          cy="190"
          rx="178"
          ry="92"
          transform="rotate(14 240 190)"
          stroke="#7ac8ef"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Coordinate crosshairs */}
        {[
          [56, 76],
          [424, 70],
          [418, 314],
          [66, 318],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`} stroke="#1595d3" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round">
            <path d="M-5 0h10M0-5v10" />
          </g>
        ))}

        {/* Orbiting micro-nodes */}
        <circle cx="72" cy="126" r="4" fill="#57dcff" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="404" cy="284" r="3.5" fill="#1595d3" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="364" cy="64" r="2.5" fill="#082f59" fillOpacity="0.35" />

        {/* Layered 3D Backplate */}
        <rect
          x="84"
          y="72"
          width="312"
          height="226"
          rx="26"
          fill="url(#nf-backplate)"
          stroke="#ffffff"
          strokeWidth="2"
          transform="rotate(7 240 185)"
        />

        {/* Main Tilted Telemetry Console */}
        <g transform="rotate(-4 240 185)">
          {/* Console extrusion base */}
          <rect x="74" y="79" width="332" height="232" rx="26" fill="#0d4b82" />
          {/* Console glass shell */}
          <rect
            x="74"
            y="72"
            width="332"
            height="232"
            rx="26"
            fill="url(#nf-frame)"
            stroke="#f2fcff"
            strokeWidth="2.8"
          />

          {/* Top browser/console bar */}
          <path d="M76 108h328" stroke="#c3f1ff" strokeOpacity="0.2" strokeWidth="1.2" />
          <circle cx="99" cy="90" r="3.6" fill="#fb7185" />
          <circle cx="112" cy="90" r="3.6" fill="#57dcff" />
          <circle cx="125" cy="90" r="3.6" fill="#6895bd" />

          {/* URL bar pill */}
          <rect
            x="146"
            y="80"
            width="186"
            height="20"
            rx="10"
            fill="#0a3869"
            stroke="#57dcff"
            strokeOpacity="0.26"
          />
          <circle cx="159" cy="90" r="2.8" className={styles.alertBlink} fill="#fb7185" />
          <text
            x="170"
            y="93.5"
            fill="#b8ecff"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.3"
          >
            route://404-not-found
          </text>

          {/* Top-right signal badge inside console */}
          <rect x="344" y="83" width="42" height="14" rx="7" fill="#fb7185" fillOpacity="0.18" stroke="#fb7185" strokeOpacity="0.45" />
          <text
            x="365"
            y="93"
            textAnchor="middle"
            fill="#fda4af"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            ERR
          </text>

          {/* Clipped Screen Interior */}
          <g clipPath="url(#nf-screen-clip)">
            {/* Subtle coordinate grid */}
            <g stroke="#57dcff" strokeOpacity="0.09" strokeWidth="1">
              {GRID_X.map((x) => (
                <path key={x} d={`M${x} 116v174`} />
              ))}
              {GRID_Y.map((y) => (
                <path key={y} d={`M88 ${y}h304`} />
              ))}
            </g>

            {/* Severed Circuit Trace - Left Active Side */}
            <path
              d="M88 260H136L154 242H184"
              stroke="#2a79b5"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className={styles.signalFlow}
              d="M88 260H136L154 242H184"
              stroke="#9fffff"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="16 140"
            />

            {/* Severed Circuit Trace - Right Dead Side */}
            <path
              d="M296 242H326L344 260H392"
              stroke="#3a6b99"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeDasharray="5 5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Spark / Disconnection Node */}
            <g transform="translate(186 242)">
              <g className={styles.sparkPulse}>
                <circle r="10" fill="#fb7185" fillOpacity="0.22" />
                <path
                  d="M-6-6l3 3M6-6l-3 3M-7 1h3M0-8v3M5 5l-2-2"
                  stroke="#fda4af"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle r="3.2" fill="#fb7185" stroke="#ffffff" strokeWidth="1.2" />
              </g>
            </g>
            <circle cx="295" cy="242" r="3" fill="#4f82b0" stroke="#9bcbe8" strokeOpacity="0.5" strokeWidth="1.2" />

            {/* Dimensional 4 [Radar-0] 4 Centerpiece */}
            {/* Left 4 (extrusion + gradient fill) */}
            <text
              x="151"
              y="211"
              textAnchor="middle"
              fill="#031226"
              fillOpacity="0.7"
              fontSize="74"
              fontWeight="800"
              fontFamily="var(--font-sora), sans-serif"
            >
              4
            </text>
            <text
              x="148"
              y="207"
              textAnchor="middle"
              fill="url(#nf-digit)"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="0.8"
              fontSize="74"
              fontWeight="800"
              fontFamily="var(--font-sora), sans-serif"
            >
              4
            </text>

            {/* Right 4 (extrusion + gradient fill) */}
            <text
              x="335"
              y="211"
              textAnchor="middle"
              fill="#031226"
              fillOpacity="0.7"
              fontSize="74"
              fontWeight="800"
              fontFamily="var(--font-sora), sans-serif"
            >
              4
            </text>
            <text
              x="332"
              y="207"
              textAnchor="middle"
              fill="url(#nf-digit)"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="0.8"
              fontSize="74"
              fontWeight="800"
              fontFamily="var(--font-sora), sans-serif"
            >
              4
            </text>

            {/* Center Orbital Radar Core (replacing '0') */}
            <g transform="translate(240 182)">
              {/* Outer concentric rings */}
              <circle r="44" fill="#072c56" fillOpacity="0.7" stroke="#57dcff" strokeOpacity="0.32" strokeWidth="1.5" />
              <circle className={styles.sonarPing} r="36" stroke="#75faff" strokeWidth="1.6" />
              <circle
                className={styles.spinSlow}
                r="38"
                stroke="#75faff"
                strokeWidth="2"
                strokeDasharray="24 12 7 12"
                strokeLinecap="round"
              />

              {/* Radar sweep sector */}
              <g className={styles.radarSweep}>
                <path d="M0 0L0 -36A36 36 0 0 1 31.2 -18Z" fill="url(#nf-sweep)" />
                <path d="M0 0L0 -36" stroke="#9fffff" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              {/* Inner glowing core */}
              <circle r="24" fill="url(#nf-core)" stroke="#ffffff" strokeWidth="2" />

              {/* Disconnected link / broken route glyph */}
              <g stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-8 4l-2 2a4.5 4.5 0 0 0 6.4 6.4l2-2" />
                <path d="M8 -4l2-2a4.5 4.5 0 0 0-6.4-6.4l-2 2" />
                <path d="M-5-5l10 10" stroke="#fda4af" strokeWidth="2" />
              </g>
            </g>

            {/* Micro telemetry footer inside screen */}
            <text
              x="104"
              y="278"
              fill="#7abfe8"
              fillOpacity="0.7"
              fontSize="8.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              letterSpacing="0.8"
            >
              COORD 24.8607° N · 67.0011° E
            </text>
            <text
              x="376"
              y="278"
              textAnchor="end"
              fill="#7abfe8"
              fillOpacity="0.7"
              fontSize="8.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              letterSpacing="0.8"
            >
              PKT LOSS 100%
            </text>
          </g>
        </g>

        {/* Floating Top-Left Status Pill */}
        <g transform="translate(106 62) rotate(-4)">
          <g className={`${styles.floatCard} ${styles.floatA}`}>
            <rect x="-56" y="-19" width="122" height="38" rx="19" fill="#fbfeff" stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="-35" cy="0" r="8" fill="#fb7185" fillOpacity="0.18" />
            <circle cx="-35" cy="0" r="4" className={styles.alertBlink} fill="#f43f5e" />
            <text
              x="-19"
              y="4"
              fill="#041630"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.6"
              fontFamily="var(--font-sora), sans-serif"
            >
              SIGNAL LOST
            </text>
          </g>
        </g>

        {/* Floating Left Waypoint Chip */}
        <g transform="translate(56 226) rotate(-7)">
          <g className={`${styles.floatCard} ${styles.floatC}`}>
            <rect x="-24" y="-24" width="48" height="48" rx="16" fill="#f7fcff" stroke="#ffffff" strokeWidth="2" />
            <path
              d="M-6-5l-6 5 6 5M6-5l6 5-6 5M2-8l-4 16"
              stroke="#0a74b0"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Floating Right Search / Reroute Orb */}
        <g transform="translate(416 132)">
          <g className={`${styles.floatCard} ${styles.floatD}`}>
            <circle r="24" fill="#ffffff" fillOpacity="0.4" stroke="#ffffff" strokeWidth="1.5" />
            <circle r="19" fill="url(#nf-core)" stroke="#ffffff" strokeWidth="2" />
            <circle cx="-2" cy="-2" r="6" stroke="#ffffff" strokeWidth="2" />
            <path d="M2.5 2.5L7 7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Floating Bottom-Right Telemetry Diagnostic Card */}
        <g transform="translate(352 298) rotate(5)">
          <g className={`${styles.floatCard} ${styles.floatB}`}>
            <rect x="-82" y="-31" width="164" height="62" rx="18" fill="#fbfeff" stroke="#ffffff" strokeWidth="2" />
            <g transform="translate(-52 0)">
              <circle r="17" fill="#082f59" />
              <path
                d="M-7 3a9 9 0 0 1 13-4m1 0l-1-4m1 4l-4 1M7-3a9 9 0 0 1-13 4m-1 0l1 4m-1-4l4-1"
                stroke="#75faff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <text
              x="-26"
              y="-4"
              fill="#041630"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-sora), sans-serif"
            >
              HTTP 404
            </text>
            <text
              x="-26"
              y="12"
              fill="#4d5b77"
              fontSize="10.5"
              fontWeight="500"
              fontFamily="var(--font-sora), sans-serif"
            >
              Re-route ready
            </text>
            {/* Signal bars */}
            <rect x="52" y="4" width="4" height="8" rx="2" fill="#1595d3" />
            <rect x="59" y="-1" width="4" height="13" rx="2" fill="#1595d3" fillOpacity="0.35" />
            <rect x="66" y="-6" width="4" height="18" rx="2" fill="#fb7185" fillOpacity="0.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
