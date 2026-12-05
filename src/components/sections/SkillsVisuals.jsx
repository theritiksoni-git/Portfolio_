import React, { memo } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// HOISTED STATIC GEOMETRY & WAVEFORM DATA (ZERO PER-RENDER ALLOCATIONS)
// ─────────────────────────────────────────────────────────────────────────────

const LUMETRI_BARS = [24, 52, 74, 42, 68, 86, 62, 48, 78, 56, 40, 64];
const AE_MATTE_LAYERS = [
  { y: 26, w: 128, pct: 0.88, label: '01 SUBTITLE MASK' },
  { y: 46, w: 106, pct: 0.72, label: '02 OPTICAL FLOW', col: '#38bdf8' },
  { y: 66, w: 118, pct: 0.94, label: '03 LUMA MATTE', col: '#c084fc' },
];
const EDIT_STEREO_BARS = [24, 52, 74, 38, 86, 60, 92, 48, 70, 32, 82, 94, 56, 40, 76, 58, 84, 38, 66, 88, 46, 30];
const COHORT_BARS = [42, 66, 52, 82, 74, 96];
const REELS_EQ_BARS = [28, 48, 34, 56, 40];
const CALENDAR_DAYS = [
  { d: 'MON', tag: 'HOOK', active: true },
  { d: 'TUE', tag: 'CUT', active: false },
  { d: 'WED', tag: 'POST', active: true },
  { d: 'THU', tag: 'GRADE', active: false },
  { d: 'FRI', tag: 'POST', active: true },
  { d: 'SAT', tag: 'AUDIT', active: false },
  { d: 'SUN', tag: 'BATCH', active: true },
];
const YT_CHAPTERS = [
  { x: 24, w: 66, label: '01 HOOK' },
  { x: 94, w: 94, label: '02 CONTEXT' },
  { x: 192, w: 92, label: '03 ESSAY' },
  { x: 288, w: 68, label: '04 PAYOFF' },
];
const PROD_NODES = [
  { x: 42, label: '01 PRE' },
  { x: 140, label: '02 SET' },
  { x: 240, label: '03 DIT' },
  { x: 338, label: '04 MASTER' },
];
const SMM_CHANNELS = [
  { path: 'M 190,70 L 82,34', x: 82, y: 34, label: 'IG REELS' },
  { path: 'M 190,70 L 298,34', x: 298, y: 34, label: 'YOUTUBE' },
  { path: 'M 190,70 L 190,122', x: 190, y: 122, label: 'LINKEDIN' },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3 DISTINCT WORKSTATION BLADE VISUALS
// ─────────────────────────────────────────────────────────────────────────────

const PremiereBladeVisual = memo(({ accent, activeSpecIndex, activeSpec }) => {
  const activeCam = activeSpecIndex % 4;
  const cams = [
    { x: 6, y: 6, label: 'CAM 01 • WIDE', color: accent },
    { x: 102, y: 6, label: 'CAM 02 • 50MM', color: '#38bdf8' },
    { x: 6, y: 50, label: 'CAM 03 • TOP', color: '#34d399' },
    { x: 102, y: 50, label: 'PGM MASTER', color: '#f472b6' },
  ];

  return (
    <div className="w-full py-1.5 select-none">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-zinc-400 mb-1.5">
        <span style={{ color: accent }} className="truncate">
          {`MULTICAM QUAD // ${activeSpec || 'LIVE SWITCHER'}`}
        </span>
        <span className="shrink-0 text-zinc-500">SYNC LOCK 00:00</span>
      </div>
      <svg viewBox="0 0 360 96" className="w-full h-24 overflow-visible">
        {cams.map((cam, idx) => {
          const isHot = idx === activeCam;
          return (
            <g key={cam.label}>
              <rect
                x={cam.x}
                y={cam.y}
                width="90"
                height="38"
                rx="2"
                fill={isHot ? `${cam.color}20` : 'rgba(255,255,255,0.025)'}
                stroke={isHot ? cam.color : 'rgba(255,255,255,0.14)'}
                strokeWidth={isHot ? 1.5 : 1}
              />
              <circle
                cx={cam.x + 10}
                cy={cam.y + 12}
                r="2.5"
                fill={isHot ? '#ef4444' : '#71717a'}
                className={isHot ? 'mg-beat-dot' : ''}
              />
              <text
                x={cam.x + 17}
                y={cam.y + 14.5}
                fill={isHot ? '#ffffff' : '#a1a1aa'}
                fontSize="6.8"
                fontFamily="JetBrains Mono, monospace"
              >
                {cam.label}
              </text>
              <rect
                x={cam.x + 8}
                y={cam.y + 27}
                width={isHot ? 68 : 38}
                height="3"
                rx="1"
                fill={cam.color}
                fillOpacity={isHot ? 0.9 : 0.38}
              />
            </g>
          );
        })}

        {/* Right Side: Live Lumetri Waveform & Stereo Scope */}
        <rect x="206" y="6" width="148" height="82" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
        <text x="214" y="18" fill="#d4d4d8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
          LUMETRI LUMA &amp; RGB
        </text>
        <line x1="214" y1="81" x2="346" y2="81" stroke="rgba(255,255,255,0.12)" />
        {LUMETRI_BARS.map((h, i) => {
          const barH = (h / 100) * 52;
          return (
            <rect
              key={i}
              x={216 + i * 11}
              y={80 - barH}
              width="6"
              height={barH}
              rx="1"
              fill={i % 3 === 0 ? '#fb7185' : i % 3 === 1 ? '#34d399' : '#38bdf8'}
              fillOpacity="0.8"
              className="mg-scope-bar"
              style={{ animationDelay: `${((i * 0.12) % 1.8).toFixed(2)}s` }}
            />
          );
        })}
      </svg>
    </div>
  );
});

const AfterEffectsBladeVisual = memo(({ accent, activeSpecIndex, activeSpec }) => {
  const offset = (activeSpecIndex % 3) * 6;
  const polyPoints = `${28 + offset},14 ${194 - offset},22 184,82 ${38 + offset},76`;
  const corners = [
    { x: 28 + offset, y: 14 },
    { x: 194 - offset, y: 22 },
    { x: 184, y: 82 },
    { x: 38 + offset, y: 76 },
  ];

  return (
    <div className="w-full py-1.5 select-none">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-zinc-400 mb-1.5">
        <span style={{ color: accent }} className="truncate">
          {`PLANAR TRACKER // ${activeSpec || 'KINETIC VFX'}`}
        </span>
        <span className="shrink-0 text-zinc-500">4-PT CORNER PIN</span>
      </div>
      <svg viewBox="0 0 360 96" className="w-full h-24 overflow-visible">
        {/* Additive Halo + Perspective Mesh */}
        <polygon points={polyPoints} fill={`${accent}14`} stroke={accent} strokeOpacity="0.22" strokeWidth="4" />
        <polygon points={polyPoints} fill="none" stroke={accent} strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1={28 + offset} y1="14" x2="184" y2="82" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1" />
        <line x1={194 - offset} y1="22" x2={38 + offset} y2="76" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1" />

        {corners.map((pt, i) => (
          <g key={i}>
            <rect x={pt.x - 4} y={pt.y - 4} width="8" height="8" fill="#050608" stroke="#38bdf8" strokeWidth="1.3" />
            <circle cx={pt.x} cy={pt.y} r="1.6" fill="#ffffff" />
          </g>
        ))}

        {/* Staggered Kinetic Matte Progress Bars */}
        <text x="216" y="18" fill="#d4d4d8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
          KINETIC ALPHA STACK
        </text>
        {AE_MATTE_LAYERS.map((layer, idx) => {
          const color = layer.col || accent;
          const isHot = activeSpecIndex % 3 === idx;
          return (
            <g key={layer.label}>
              <rect
                x="216"
                y={layer.y}
                width={layer.w}
                height="14"
                rx="1.5"
                fill="rgba(255,255,255,0.03)"
                stroke={color}
                strokeOpacity={isHot ? 0.95 : 0.45}
              />
              <rect
                x="216"
                y={layer.y + 11}
                width={layer.w * layer.pct}
                height="2"
                fill={color}
                fillOpacity={isHot ? 0.95 : 0.5}
              />
              <text x="222" y={layer.y + 9} fill="#e4e4e7" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                {layer.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
});

const SmmBladeVisual = memo(({ accent, activeSpecIndex, activeSpec }) => {
  const streams = [
    { y: 18, label: 'IG 9:16', metric: '94% HOOK', path: 'M 72,48 C 120,48 138,18 188,18', col: '#38bdf8' },
    { y: 48, label: 'YT 16:9', metric: '68% APV', path: 'M 72,48 L 188,48', col: accent },
    { y: 78, label: 'LI 4:5', metric: '+3.8X', path: 'M 72,48 C 120,48 138,78 188,78', col: '#a78bfa' },
  ];
  const highlighted = activeSpecIndex % 3;

  return (
    <div className="w-full py-1.5 select-none">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-zinc-400 mb-1.5">
        <span style={{ color: accent }} className="truncate">
          {`SYNDICATION HUB // ${activeSpec || 'MULTI-CHANNEL'}`}
        </span>
        <span className="shrink-0 text-zinc-500">IG • YT • LI</span>
      </div>
      <svg viewBox="0 0 360 96" className="w-full h-24 overflow-visible">
        <circle cx="42" cy="48" r="24" fill={`${accent}18`} stroke={accent} strokeWidth="1.4" />
        <circle cx="42" cy="48" r="28" fill="none" stroke={accent} strokeOpacity="0.4" className="mg-sonar" />
        <text x="42" y="46" textAnchor="middle" fill="#ffffff" fontSize="6.8" fontFamily="JetBrains Mono, monospace">BATCH</text>
        <text x="42" y="56" textAnchor="middle" fill={accent} fontSize="6.2" fontFamily="JetBrains Mono, monospace">HUB</text>

        {streams.map((st, idx) => {
          const isHot = idx === highlighted;
          return (
            <g key={st.label}>
              {isHot && <path d={st.path} fill="none" stroke={st.col} strokeOpacity="0.22" strokeWidth="5" />}
              <path d={st.path} fill="none" stroke={st.col} strokeOpacity={isHot ? 0.9 : 0.35} strokeWidth={isHot ? 1.8 : 1.2} />
              <circle r={isHot ? 3 : 2.2} fill="#ffffff">
                <animateMotion dur={`${2.4 + idx * 0.4}s`} repeatCount="indefinite" path={st.path} />
              </circle>
              <rect
                x="192"
                y={st.y - 11}
                width="156"
                height="22"
                rx="2"
                fill={isHot ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)'}
                stroke={isHot ? st.col : 'rgba(255,255,255,0.14)'}
              />
              <text x="200" y={st.y + 3} fill="#ffffff" fontSize="7" fontFamily="JetBrains Mono, monospace">
                {st.label}
              </text>
              <text x="340" y={st.y + 3} textAnchor="end" fill={st.col} fontSize="7" fontFamily="JetBrains Mono, monospace">
                {st.metric}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
});

export const renderBladeVisual = (sw, activeSpecIndex) => {
  const accent = sw?.accentColor || '#38bdf8';
  const activeSpec = (sw?.specializations || [])[activeSpecIndex];
  if (sw?.id === 'after-effects') {
    return <AfterEffectsBladeVisual accent={accent} activeSpecIndex={activeSpecIndex} activeSpec={activeSpec} />;
  }
  if (sw?.id === 'smm-growth-suite') {
    return <SmmBladeVisual accent={accent} activeSpecIndex={activeSpecIndex} activeSpec={activeSpec} />;
  }
  return <PremiereBladeVisual accent={accent} activeSpecIndex={activeSpecIndex} activeSpec={activeSpec} />;
};

// ─────────────────────────────────────────────────────────────────────────────
// 12 BESPOKE CRAFT STUDIO MOTION GRAPHICS (OPTIMIZED POLISH + NO BLUR FILTER)
// ─────────────────────────────────────────────────────────────────────────────

const SmmManagementVisual = () => (
  <g>
    <circle cx="190" cy="70" r="54" fill="none" stroke="rgba(56,189,248,0.16)" strokeDasharray="3 5" className="mg-coat-spin" />
    <circle cx="190" cy="70" r="34" fill="none" stroke="rgba(56,189,248,0.28)" className="mg-sonar" />
    {SMM_CHANNELS.map((ch, idx) => (
      <g key={ch.label}>
        <path d={ch.path} stroke="#38bdf8" strokeOpacity="0.45" strokeDasharray="4 4" className="mg-stroke-flow" />
        <circle r="3" fill="#ffffff">
          <animateMotion dur={`${2.2 + idx * 0.4}s`} repeatCount="indefinite" path={ch.path} />
        </circle>
        <circle cx={ch.x} cy={ch.y} r="10" fill="#050608" stroke="#38bdf8" strokeWidth="1.4" />
        <text x={ch.x} y={ch.y - 14} textAnchor="middle" fill="#bae6fd" fontSize="7" fontFamily="JetBrains Mono, monospace">
          {ch.label}
        </text>
      </g>
    ))}
    <circle cx="190" cy="70" r="16" fill="#050608" stroke="#38bdf8" strokeWidth="2" />
    <text x="190" y="73" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="JetBrains Mono, monospace">VOICE</text>
  </g>
);

const HookArchitectureVisual = () => (
  <g>
    <rect x="20" y="18" width="132" height="104" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.35)" strokeDasharray="3 3" />
    <text x="28" y="32" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">0.0S - 3.0S INTERRUPT</text>
    <circle cx="86" cy="72" r="24" fill="none" stroke="#38bdf8" strokeWidth="1.5" className="mg-sonar" />
    <circle cx="86" cy="72" r="24" fill="none" stroke="#f472b6" strokeWidth="1.2" className="mg-sonar" style={{ animationDelay: '1.3s' }} />
    <path d="M 20,96 L 62,96 L 78,34 L 94,104 L 116,52 L 152,82 L 360,82" fill="none" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="6" />
    <path d="M 20,96 L 62,96 L 78,34 L 94,104 L 116,52 L 152,82 L 360,82" fill="none" stroke="#38bdf8" strokeWidth="2.2" className="mg-draw-curve" />
    <line x1="152" y1="14" x2="152" y2="128" stroke="#fbbf24" strokeDasharray="3 3" />
    <text x="160" y="32" fill="#fbbf24" fontSize="7" fontFamily="JetBrains Mono, monospace">VIEWER LOCKED</text>
  </g>
);

const VideoEditingVisual = () => (
  <g>
    <rect x="16" y="24" width="110" height="20" rx="2" fill="rgba(52,211,153,0.22)" stroke="#34d399" />
    <rect x="130" y="24" width="96" height="20" rx="2" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" />
    <rect x="230" y="24" width="134" height="20" rx="2" fill="rgba(52,211,153,0.28)" stroke="#34d399" />
    <rect x="108" y="48" width="160" height="14" rx="2" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" />
    {EDIT_STEREO_BARS.map((h, i) => {
      const bh = (h / 100) * 38;
      return (
        <rect
          key={i}
          x={22 + i * 15.5}
          y={98 - bh / 2}
          width="6.5"
          height={bh}
          rx="1.5"
          fill={i % 4 === 0 ? '#38bdf8' : '#34d399'}
          className="mg-stereo-bar"
          style={{ animationDelay: `${((i * 0.08) % 1.6).toFixed(2)}s` }}
        />
      );
    })}
    <g className="mg-playhead-x">
      <line x1="20" y1="12" x2="20" y2="124" stroke="#ffffff" strokeWidth="1.6" />
    </g>
  </g>
);

const GrowthAnalyticsVisual = () => (
  <g>
    <line x1="24" y1="112" x2="356" y2="112" stroke="rgba(255,255,255,0.12)" />
    <path d="M 24,104 C 96,102 146,84 220,76 C 280,70 318,64 356,58" fill="none" stroke="#71717a" strokeWidth="1.5" strokeDasharray="3 4" />
    <path d="M 24,104 C 84,102 128,44 212,38 C 282,34 316,22 356,14" fill="none" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="6" />
    <path d="M 24,104 C 84,102 128,44 212,38 C 282,34 316,22 356,14" fill="none" stroke="#38bdf8" strokeWidth="2.4" className="mg-draw-curve" />
    <text x="352" y="10" textAnchor="end" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">VARIANT B (+APV)</text>
    <text x="352" y="52" textAnchor="end" fill="#71717a" fontSize="7" fontFamily="JetBrains Mono, monospace">BASELINE A</text>
    {COHORT_BARS.map((h, i) => (
      <rect
        key={i}
        x={44 + i * 48}
        y={112 - h * 0.36}
        width="18"
        height={h * 0.36}
        fill="rgba(56,189,248,0.22)"
        stroke="#38bdf8"
        strokeOpacity="0.55"
        className="mg-scope-bar"
        style={{ animationDelay: `${i * 0.18}s` }}
      />
    ))}
  </g>
);

const ShortFormReelsVisual = () => (
  <g>
    {/* Centered 9:16 Vertical Viewport + Edge Stereo Equalizers */}
    <rect x="150" y="10" width="80" height="118" rx="6" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" strokeWidth="1.5" />
    <rect x="158" y="20" width="64" height="94" fill="none" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 3" />
    <line x1="162" y1="16" x2="218" y2="16" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="2" />
    <rect x="164" y="84" width="52" height="11" rx="2" fill="#fbbf24" fillOpacity="0.9" className="mg-beat-dot" />
    <text x="190" y="92" textAnchor="middle" fill="#050608" fontSize="6" fontFamily="JetBrains Mono, monospace" fontWeight="bold">KINETIC CAP</text>
    {REELS_EQ_BARS.map((h, i) => {
      const y = 34 + i * 16;
      return (
        <g key={i}>
          <rect x={140 - h} y={y} width={h} height="6" rx="1" fill="#f472b6" fillOpacity="0.6" className="mg-stereo-bar" style={{ animationDelay: `${i * 0.16}s` }} />
          <rect x="240" y={y} width={h} height="6" rx="1" fill="#38bdf8" fillOpacity="0.6" className="mg-stereo-bar" style={{ animationDelay: `${(i * 0.16 + 0.3).toFixed(2)}s` }} />
        </g>
      );
    })}
  </g>
);

const ContentCalendarsVisual = () => (
  <g>
    {CALENDAR_DAYS.map((item, i) => {
      const x = 22 + i * 49;
      return (
        <g key={item.d}>
          <text x={x + 20} y="24" textAnchor="middle" fill="#a1a1aa" fontSize="7" fontFamily="JetBrains Mono, monospace">{item.d}</text>
          <rect x={x} y="32" width="40" height="78" rx="2" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.1)" />
          <rect
            x={x + 4}
            y={item.active ? 40 : 60}
            width="32"
            height="18"
            rx="1.5"
            fill={item.active ? 'rgba(56,189,248,0.28)' : 'rgba(167,139,250,0.25)'}
            stroke={item.active ? '#38bdf8' : '#a78bfa'}
          />
          <text x={x + 20} y={item.active ? 51 : 71} textAnchor="middle" fill="#ffffff" fontSize="5.8" fontFamily="JetBrains Mono, monospace">
            {item.tag}
          </text>
          <rect
            x={x + 4}
            y={86}
            width="32"
            height="16"
            rx="1.5"
            fill="rgba(52,211,153,0.18)"
            stroke="#34d399"
            strokeOpacity="0.6"
          />
        </g>
      );
    })}
    <g className="mg-playhead-x">
      <line x1="22" y1="28" x2="22" y2="114" stroke="#ffffff" strokeWidth="1.6" />
    </g>
  </g>
);

const CinematicVideoVisual = () => (
  <g>
    <rect x="20" y="14" width="340" height="106" fill="#07090e" stroke="rgba(255,255,255,0.15)" />
    <rect x="20" y="14" width="340" height="16" fill="#000000" />
    <rect x="20" y="104" width="340" height="16" fill="#000000" />
    <circle cx="112" cy="64" r="18" fill="#38bdf8" fillOpacity="0.16" className="mg-float-slow" />
    <circle cx="246" cy="70" r="24" fill="#fbbf24" fillOpacity="0.14" className="mg-float-slow" style={{ animationDelay: '1.1s' }} />
    <line x1="44" y1="67" x2="336" y2="67" stroke="#38bdf8" strokeOpacity="0.22" strokeWidth="6" className="mg-flare-sweep" />
    <line x1="44" y1="67" x2="336" y2="67" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.75" className="mg-flare-sweep" />
    <text x="32" y="25" fill="#71717a" fontSize="6.5" fontFamily="JetBrains Mono, monospace">2.39:1 ANAMORPHIC GATE</text>
  </g>
);

const CorporateFilmVisual = () => (
  <g>
    <rect x="24" y="18" width="332" height="98" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
    <line x1="24" y1="50" x2="356" y2="50" stroke="rgba(255,255,255,0.06)" />
    <line x1="190" y1="18" x2="190" y2="116" stroke="rgba(255,255,255,0.06)" />
    <rect x="44" y="72" width="176" height="28" rx="1.5" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.2" />
    <rect x="44" y="72" width="4" height="28" fill="#fbbf24" />
    <text x="56" y="84" fill="#ffffff" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold">EXECUTIVE KEYNOTE</text>
    <text x="56" y="95" fill="#38bdf8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">BRAND ALIGNED LOWER-THIRD</text>
    <circle cx="312" cy="50" r="18" fill="none" stroke="#fbbf24" strokeOpacity="0.5" strokeDasharray="3 3" className="mg-coat-spin" />
  </g>
);

const VisualStorytellingVisual = () => {
  const arc = 'M 28,104 C 94,104 128,26 190,26 C 252,26 286,104 352,104';
  const beats = [
    { x: 28, y: 104, label: '01 SETUP' },
    { x: 190, y: 26, label: '02 CLIMAX' },
    { x: 352, y: 104, label: '03 CATHARSIS' },
  ];
  return (
    <g>
      <path d={arc} fill="none" stroke="#818cf8" strokeOpacity="0.22" strokeWidth="6" />
      <path d={arc} fill="none" stroke="#818cf8" strokeWidth="2.4" className="mg-draw-curve" />
      {beats.map((n) => (
        <g key={n.label}>
          <rect x={n.x - 4.5} y={n.y - 4.5} width="9" height="9" transform={`rotate(45 ${n.x} ${n.y})`} fill="#050608" stroke="#818cf8" strokeWidth="1.8" />
          <text x={n.x} y={n.y === 26 ? 14 : 120} textAnchor="middle" fill="#c7d2fe" fontSize="7" fontFamily="JetBrains Mono, monospace">
            {n.label}
          </text>
        </g>
      ))}
      <circle r="4.5" fill="#ffffff" stroke="#818cf8" strokeWidth="2">
        <animateMotion dur="4s" repeatCount="indefinite" path={arc} />
      </circle>
    </g>
  );
};

const CinematographyVisual = () => (
  <g>
    {/* Subtle Polar Studio Grid Ring */}
    <circle cx="190" cy="68" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 4" />
    {/* Directional Volumetric Light Cones */}
    <polygon points="76,30 180,58 176,78" fill="rgba(251,191,36,0.09)" />
    <polygon points="304,34 202,58 202,78" fill="rgba(56,189,248,0.08)" />
    <polygon points="190,116 178,76 202,76" fill="rgba(244,114,182,0.09)" />

    <circle cx="190" cy="68" r="15" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.5" />
    <text x="190" y="70.5" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontFamily="JetBrains Mono, monospace">SUBJ</text>
    <path d="M 76,30 L 190,68" stroke="#fbbf24" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="4 3" className="mg-stroke-flow" />
    <path d="M 304,34 L 190,68" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="4 3" className="mg-stroke-flow" />
    <path d="M 190,116 L 190,68" stroke="#f472b6" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 3" className="mg-stroke-flow" />
    <circle cx="76" cy="30" r="8" fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" />
    <circle cx="304" cy="34" r="8" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" />
    <circle cx="190" cy="116" r="7" fill="#f472b6" fillOpacity="0.25" stroke="#f472b6" />
    <text x="76" y="18" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="JetBrains Mono, monospace">KEY LIGHT 45°</text>
    <text x="304" y="20" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">SOFT FILL</text>
    <text x="206" y="120" fill="#f472b6" fontSize="7" fontFamily="JetBrains Mono, monospace">RIM SEPARATION</text>
  </g>
);

const YoutubeContentVisual = () => (
  <g>
    <rect x="24" y="18" width="332" height="74" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
    <polygon points="184,46 184,64 202,55" fill="#ef4444" fillOpacity="0.9" className="mg-beat-dot" />
    {YT_CHAPTERS.map((ch, idx) => (
      <g key={ch.label}>
        <rect x={ch.x} y="102" width={ch.w} height="6" rx="1" fill={idx === 0 ? '#ef4444' : 'rgba(255,255,255,0.22)'} />
        <text x={ch.x + ch.w / 2} y="120" textAnchor="middle" fill={idx === 0 ? '#fca5a5' : '#71717a'} fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          {ch.label}
        </text>
      </g>
    ))}
  </g>
);

const VideoProductionVisual = () => {
  const pipe = 'M 42,68 L 338,68';
  return (
    <g>
      <path d={pipe} stroke="rgba(251,191,36,0.3)" strokeWidth="2" />
      <circle r="4.5" fill="#ffffff" stroke="#fbbf24" strokeWidth="2">
        <animateMotion dur="3.4s" repeatCount="indefinite" path={pipe} />
      </circle>
      {PROD_NODES.map((n) => (
        <g key={n.label}>
          <rect x={n.x - 24} y="52" width="48" height="32" rx="2" fill="#050608" stroke="#fbbf24" strokeOpacity="0.7" />
          <text x={n.x} y="71" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="JetBrains Mono, monospace">
            {n.label}
          </text>
        </g>
      ))}
      <text x="190" y="108" textAnchor="middle" fill="#a1a1aa" fontSize="7" fontFamily="JetBrains Mono, monospace">
        END-TO-END LOGISTICS CONVEYOR
      </text>
    </g>
  );
};

const CRAFT_VISUAL_MAP = {
  'smm-management': SmmManagementVisual,
  'hook-architecture': HookArchitectureVisual,
  'video-editing': VideoEditingVisual,
  'growth-analytics': GrowthAnalyticsVisual,
  'short-form-reels': ShortFormReelsVisual,
  'content-calendars': ContentCalendarsVisual,
  'cinematic-video': CinematicVideoVisual,
  'corporate-film': CorporateFilmVisual,
  storytelling: VisualStorytellingVisual,
  cinematography: CinematographyVisual,
  'youtube-content': YoutubeContentVisual,
  'video-production': VideoProductionVisual,
};

export const CraftStageVisual = memo(({ skill, compact = false }) => {
  if (!skill) return null;
  const VisualBody = CRAFT_VISUAL_MAP[skill.id] || VideoEditingVisual;
  return (
    <svg viewBox="0 0 380 136" className={`w-full overflow-visible select-none ${compact ? 'h-28' : 'h-auto'}`}>
      <VisualBody />
    </svg>
  );
});
