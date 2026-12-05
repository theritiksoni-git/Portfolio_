import React, { useState, useRef, useEffect, memo } from 'react';
import sound from '../../utils/SoundEngine';

// ─────────────────────────────────────────────────────────────────────────────
// HOISTED STATIC CONSTANTS (ZERO PER-RENDER ALLOCATIONS, ZERO BLUR FILTERS)
// ─────────────────────────────────────────────────────────────────────────────

const IDEA_CONDUITS = [
  { id: 'break', path: 'M 42,46 C 102,28 158,64 210,102', dur: '3.2s', delay: '0s', metric: 'PATTERN BREAK • 94% HOLD' },
  { id: 'algo', path: 'M 378,46 C 318,28 262,64 210,102', dur: '3.6s', delay: '0.8s', metric: 'ALGO SIGNAL • +3.8X CTR' },
  { id: 'psych', path: 'M 56,158 C 118,162 162,136 210,102', dur: '3.4s', delay: '1.4s', metric: 'DROP GUARD • < 1.2S LOCK' },
  { id: 'gap', path: 'M 364,158 C 302,162 258,136 210,102', dur: '3.8s', delay: '0.4s', metric: 'CURIOSITY GAP • LOOP HOOK' },
];
const IDEA_TERMINALS = [
  { id: 'break', x: 42, y: 46, label: 'PATTERN BREAK', align: 'start', dy: -11 },
  { id: 'algo', x: 378, y: 46, label: 'ALGO SIGNAL', align: 'end', dy: -11 },
  { id: 'psych', x: 56, y: 158, label: 'AUDIENCE PSYCH', align: 'start', dy: 17 },
  { id: 'gap', x: 364, y: 158, label: 'CURIOSITY GAP', align: 'end', dy: 17 },
];

const STORY_ACTS = [
  { id: 0, label: 'ACT I // HOOK', x: 24, w: 110 },
  { id: 1, label: 'ACT II // ESCALATION', x: 134, w: 126 },
  { id: 2, label: 'ACT III // CLIMAX', x: 260, w: 136 },
];
const STORY_KEYFRAMES = [
  { act: 0, x: 24, y: 174, label: 'INCITING BEAT' },
  { act: 1, x: 152, y: 120, label: 'MIDPOINT TURN' },
  { act: 2, x: 296, y: 48, label: 'CLIMAX PEAK', hero: true },
  { act: 2, x: 396, y: 108, label: 'RESOLUTION' },
];

const SHOOT_LENSES = [
  { id: '35mm', label: '35MM WIDE', scale: 1.04, ratio: '3 : 1', focusIdx: 0 },
  { id: '50mm', label: '50MM T1.4', scale: 0.9, ratio: '4 : 1', focusIdx: 2 },
  { id: '85mm', label: '85MM T1.8', scale: 0.74, ratio: '8 : 1', focusIdx: 3 },
];
const SHOOT_BLADES = Array.from({ length: 10 }, (_, idx) => idx * 36);
const SHOOT_TICKS = [
  { x: 96, d: '1.2M' },
  { x: 152, d: '2.4M' },
  { x: 210, d: '3.8M' },
  { x: 268, d: '8.0M' },
  { x: 324, d: 'INF' },
];

const EDIT_TRACK_FILTERS = [
  { id: 'all', label: 'ALL TRACKS' },
  { id: 'v2', label: 'V2 SPEED_RAMP' },
  { id: 'v1', label: 'V1 HERO ROLL' },
  { id: 'a1', label: 'A1 J/L CUT' },
];
const STEREO_AMP = [
  16, 38, 62, 44, 82, 54, 92, 40, 68, 28, 86, 98, 52, 34, 76, 58, 90, 42, 72,
  94, 48, 30, 66, 84, 52, 74, 36, 88, 60, 44, 78, 50, 32, 64, 40, 26,
];

const REFINE_NODES = [
  { id: 'cst', label: '01 CST', filter: 'contrast-110 saturate-110 brightness-100', tag: 'REC.709 GAMUT', defaultSplit: 38 },
  { id: 'curves', label: '02 CURVES', filter: 'contrast-125 saturate-110 brightness-95', tag: 'FILMIC ROLLOFF', defaultSplit: 50 },
  { id: 'kodak', label: '03 KODAK 2383', filter: 'contrast-125 saturate-125 brightness-95', tag: 'DCI-P3 KODAK 2383', defaultSplit: 56 },
  { id: 'halation', label: '04 HALATION', filter: 'contrast-130 saturate-140 brightness-95', tag: '35MM HALATION', defaultSplit: 68 },
];
const REFINE_CHANNELS = [
  { label: 'RED', color: '#fb7185', heights: [48, 76, 92, 64, 46, 82] },
  { label: 'GREEN', color: '#34d399', heights: [58, 70, 78, 86, 56, 66] },
  { label: 'BLUE', color: '#38bdf8', heights: [82, 64, 50, 74, 94, 58] },
];

const GROW_MODES = [
  { id: 'auto', label: 'AUTO MORPH', boxClass: 'mg-aspect-morph', tag: '16:9 ↔ 9:16', reach: '1M+ REACH' },
  { id: 'wide', label: '16:9 MASTER', boxClass: 'w-full max-w-[316px] h-[178px]', tag: '4K YOUTUBE', reach: '68% AVG APV' },
  { id: 'reel', label: '9:16 REEL', boxClass: 'w-[122px] h-[214px]', tag: 'IG / SHORTS', reach: '+240% LIFT' },
];

// ─────────────────────────────────────────────────────────────────────────────
// 01 IDEA: Interactive Hook Radar, Conduit Spotlights & 0-3s Attention Wave
// ─────────────────────────────────────────────────────────────────────────────
const IdeaMotionGraphic = memo(({ accent }) => {
  const [focusId, setFocusId] = useState('break');
  const activeConduit = IDEA_CONDUITS.find((c) => c.id === focusId) || IDEA_CONDUITS[0];

  return (
    <div className="w-full py-1 select-none space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
        <div className="flex flex-wrap items-center gap-1.5">
          {IDEA_CONDUITS.map((c) => {
            const isSel = focusId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setFocusId(c.id);
                }}
                onMouseEnter={() => setFocusId(c.id)}
                className={`px-2 py-0.5 border tracking-wider uppercase transition-colors cursor-pointer ${
                  isSel ? 'text-white bg-white/[0.08]' : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {c.id}
              </button>
            );
          })}
        </div>
        <span style={{ color: accent }} className="tracking-wider">
          {activeConduit.metric}
        </span>
      </div>

      <svg viewBox="0 0 420 238" className="w-full h-auto overflow-visible">
        <defs>
          <radialGradient id="ideaNeonHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.42" />
            <stop offset="55%" stopColor="#818cf8" stopOpacity="0.12" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ideaRetentionGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={accent} />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="ideaRetentionFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="100" r="96" fill="url(#ideaNeonHalo)" />

        <circle
          cx="210"
          cy="100"
          r="84"
          fill="none"
          stroke="rgba(56,189,248,0.18)"
          strokeDasharray="2 7"
          strokeWidth="1.2"
          className="mg-coat-spin"
        />
        <circle
          cx="210"
          cy="100"
          r="60"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeDasharray="14 6 3 6"
          strokeWidth="1"
          className="mg-coat-spin-rev"
        />

        <circle cx="210" cy="100" r="28" fill="none" stroke={accent} strokeWidth="1.4" className="mg-sonar" />
        <circle
          cx="210"
          cy="100"
          r="28"
          fill="none"
          stroke="#818cf8"
          strokeWidth="1"
          className="mg-sonar"
          style={{ animationDelay: '1.6s' }}
        />

        {IDEA_CONDUITS.map((c) => {
          const isHot = c.id === focusId;
          return (
            <g key={c.id}>
              {isHot && <path d={c.path} fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="6" />}
              <path d={c.path} fill="none" stroke={accent} strokeOpacity={isHot ? 0.85 : 0.22} strokeWidth={isHot ? 1.8 : 1.1} />
              <path d={c.path} fill="none" stroke={accent} strokeOpacity={isHot ? 0.9 : 0.45} strokeWidth="1.2" className="mg-stroke-flow" />
              <circle r={isHot ? 3.8 : 2.4} fill="#ffffff">
                <animateMotion dur={c.dur} begin={c.delay} repeatCount="indefinite" path={c.path} />
              </circle>
            </g>
          );
        })}

        <circle cx="210" cy="100" r="24" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="6" />
        <circle cx="210" cy="100" r="20" fill="#050608" fillOpacity="0.88" stroke={accent} strokeWidth="1.6" />
        <rect x="202" y="92" width="16" height="16" transform="rotate(45 210 100)" fill={accent} fillOpacity="0.22" stroke="#ffffff" strokeWidth="1.3" />
        <circle cx="210" cy="100" r="4" fill="#ffffff" className="mg-beat-dot" />
        <text x="210" y="135" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
          0-3S HOOK MATRIX
        </text>

        {IDEA_TERMINALS.map((n) => {
          const isHot = n.id === focusId;
          return (
            <g key={n.label}>
              <rect
                x={n.x - 4.5}
                y={n.y - 4.5}
                width="9"
                height="9"
                transform={`rotate(45 ${n.x} ${n.y})`}
                fill={isHot ? accent : '#050608'}
                stroke={accent}
                strokeWidth="1.6"
              />
              <circle cx={n.x} cy={n.y} r="1.8" fill="#ffffff" />
              <text
                x={n.x}
                y={n.y + n.dy}
                textAnchor={n.align}
                fill={isHot ? '#ffffff' : '#a1a1aa'}
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.3"
              >
                {n.label}
              </text>
            </g>
          );
        })}

        <line x1="24" y1="216" x2="396" y2="216" stroke="rgba(255,255,255,0.1)" />
        <path d="M 24,216 C 60,216 76,178 112,178 C 154,178 178,206 248,200 C 314,194 356,186 396,182 L 396,216 Z" fill="url(#ideaRetentionFill)" />
        <path d="M 24,216 C 60,216 76,178 112,178 C 154,178 178,206 248,200 C 314,194 356,186 396,182" fill="none" stroke={accent} strokeOpacity="0.24" strokeWidth="6" />
        <path
          d="M 24,216 C 60,216 76,178 112,178 C 154,178 178,206 248,200 C 314,194 356,186 396,182"
          fill="none"
          stroke="url(#ideaRetentionGrad)"
          strokeWidth="2.4"
          className="mg-draw-curve"
        />
        <circle cx="112" cy="178" r="7" fill={accent} fillOpacity="0.28" />
        <circle cx="112" cy="178" r="4" fill="#ffffff" stroke={accent} strokeWidth="2" />
        <text x="24" y="232" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">0.0S</text>
        <text x="112" y="232" textAnchor="middle" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">PEAK LOCK (1.2S)</text>
        <text x="396" y="232" textAnchor="end" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">ALGO HOLD</text>
      </svg>
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// 02 STORY: Interactive 3-Act Pacing Synthesizer & Live Spline Tracer
// ─────────────────────────────────────────────────────────────────────────────
const StoryMotionGraphic = memo(({ accent }) => {
  const [activeAct, setActiveAct] = useState(2);
  const storyCurve = 'M 24,174 C 78,172 102,132 152,120 C 198,108 224,142 264,82 C 292,38 322,48 396,108';

  return (
    <div className="w-full py-1 select-none space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
        <div className="flex items-center gap-1.5">
          {STORY_ACTS.map((act) => {
            const isSel = activeAct === act.id;
            return (
              <button
                key={act.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setActiveAct(act.id);
                }}
                onMouseEnter={() => setActiveAct(act.id)}
                className={`px-2 py-0.5 border tracking-wider transition-colors cursor-pointer ${
                  isSel ? 'text-white bg-white/[0.08]' : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {act.label}
              </button>
            );
          })}
        </div>
        <span style={{ color: accent }}>AE SPEED GRAPH</span>
      </div>

      <svg viewBox="0 0 420 246" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="storyAreaStudio" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="storyLineStudio" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="60%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>

        {[46, 86, 126, 166, 206].map((y) => (
          <line key={y} x1="24" y1={y} x2="396" y2={y} stroke="rgba(255,255,255,0.06)" />
        ))}
        {[134, 260, 356].map((x) => (
          <line key={x} x1={x} y1="28" x2={x} y2="206" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
        ))}

        {/* Interactive Act Highlight Band */}
        {STORY_ACTS.map((act) => (
          <rect
            key={act.id}
            x={act.x}
            y="28"
            width={act.w}
            height="178"
            fill={activeAct === act.id ? accent : 'transparent'}
            fillOpacity={activeAct === act.id ? 0.08 : 0}
          />
        ))}

        <path d={`${storyCurve} L 396,206 L 24,206 Z`} fill="url(#storyAreaStudio)" />

        <path
          d="M 24,188 Q 84,158 144,174 T 256,142 T 396,154"
          fill="none"
          stroke="#f472b6"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          className="mg-stroke-flow"
        />

        <path d={storyCurve} fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="7" />
        <path
          d={storyCurve}
          fill="none"
          stroke="url(#storyLineStudio)"
          strokeWidth="2.8"
          className="mg-draw-curve"
        />

        <g opacity="0.9">
          <line x1="112" y1="130" x2="192" y2="110" stroke="#f472b6" strokeWidth="1.2" />
          <circle cx="112" cy="130" r="3" fill="#f472b6" />
          <circle cx="192" cy="110" r="3" fill="#f472b6" />

          <line x1="252" y1="48" x2="340" y2="48" stroke="#38bdf8" strokeWidth="1.3" />
          <circle cx="252" cy="48" r="3.4" fill="#38bdf8" />
          <circle cx="340" cy="48" r="3.4" fill="#38bdf8" />
        </g>

        {STORY_KEYFRAMES.map((kf, i) => {
          const isHot = kf.act === activeAct || kf.hero;
          return (
            <g key={kf.label}>
              <rect
                x={kf.x - (isHot ? 6 : 4.5)}
                y={kf.y - (isHot ? 6 : 4.5)}
                width={isHot ? 12 : 9}
                height={isHot ? 12 : 9}
                transform={`rotate(45 ${kf.x} ${kf.y})`}
                fill={kf.act === activeAct ? '#ffffff' : '#050608'}
                stroke={kf.act === activeAct ? '#38bdf8' : accent}
                strokeWidth="2"
                className="mg-beat-dot"
                style={{ animationDelay: `${i * 0.55}s` }}
              />
              <text
                x={kf.x === 396 ? 392 : kf.x === 24 ? 28 : kf.x}
                y={kf.y + (kf.hero ? -13 : 20)}
                textAnchor={kf.x === 396 ? 'end' : kf.x === 24 ? 'start' : 'middle'}
                fill={kf.act === activeAct ? '#ffffff' : '#71717a'}
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {kf.label}
              </text>
            </g>
          );
        })}

        <circle r="5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.2">
          <animateMotion dur="5.2s" repeatCount="indefinite" path={storyCurve} />
        </circle>

        <text x="24" y="234" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
          {'CUBIC-BEZIER(0.16, 1, 0.3, 1)'}
        </text>
        <text x="396" y="234" textAnchor="end" fill="#38bdf8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          DUAL-CURVE HARMONICS
        </text>
      </svg>
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// 03 SHOOT: Interactive Optical Lens Selector, 10-Blade Iris & Anamorphic Flare
// ─────────────────────────────────────────────────────────────────────────────
const ShootMotionGraphic = memo(({ accent }) => {
  const [lensId, setLensId] = useState('50mm');
  const activeLens = SHOOT_LENSES.find((l) => l.id === lensId) || SHOOT_LENSES[1];

  return (
    <div className="w-full py-1 select-none space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
        <div className="flex items-center gap-1.5">
          {SHOOT_LENSES.map((l) => {
            const isSel = lensId === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setLensId(l.id);
                }}
                className={`px-2 py-0.5 border tracking-wider transition-colors cursor-pointer ${
                  isSel ? 'text-white bg-white/[0.08]' : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {l.label}
              </button>
            );
          })}
        </div>
        <span style={{ color: accent }}>KEY RATIO {activeLens.ratio}</span>
      </div>

      <svg viewBox="0 0 420 246" className="w-full h-auto overflow-visible">
        <defs>
          <radialGradient id="lensCoatingGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#818cf8" stopOpacity="0.16" />
            <stop offset="78%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#050608" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="anamorphicStreaks" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="70%" stopColor={accent} stopOpacity="0.7" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bladeMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#27272a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <path
          d="M 18,36 L 18,14 L 48,14 M 402,36 L 402,14 L 372,14 M 18,194 L 18,216 L 48,216 M 402,194 L 402,216 L 372,216"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.5"
        />

        <circle cx="32" cy="30" r="6" fill="#ef4444" fillOpacity="0.28" />
        <circle cx="32" cy="30" r="3.5" fill="#ef4444" className="mg-beat-dot" />
        <text x="43" y="33" fill="#ffffff" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ARRI LOG-C4</text>
        <text x="388" y="33" textAnchor="end" fill={accent} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {activeLens.label} ANAMORPHIC
        </text>

        <text x="30" y="88" fill="#71717a" fontSize="7" fontFamily="JetBrains Mono, monospace">CH1</text>
        <text x="30" y="102" fill="#71717a" fontSize="7" fontFamily="JetBrains Mono, monospace">CH2</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`c1-${i}`}
            x={48 + i * 7}
            y="82"
            width="4.5"
            height="6"
            fill={i > 4 ? accent : '#34d399'}
            className="mg-stereo-bar"
            style={{ animationDelay: `${i * 0.14}s` }}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`c2-${i}`}
            x={48 + i * 7}
            y="96"
            width="4.5"
            height="6"
            fill={i > 4 ? accent : '#38bdf8'}
            className="mg-stereo-bar"
            style={{ animationDelay: `${(i * 0.14 + 0.3).toFixed(2)}s` }}
          />
        ))}

        <text x="388" y="88" textAnchor="end" fill="#71717a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">IRIS STOP</text>
        <text x="388" y="102" textAnchor="end" fill="#f4f4f5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{activeLens.ratio}</text>

        <circle cx="210" cy="116" r="84" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <circle cx="210" cy="116" r="78" fill="url(#lensCoatingGrad)" stroke={accent} strokeOpacity="0.45" strokeWidth="1.4" />
        <circle
          cx="210"
          cy="116"
          r="72"
          fill="none"
          stroke={accent}
          strokeOpacity="0.45"
          strokeDasharray="1 5"
          strokeWidth="1.4"
          className="mg-coat-spin"
        />

        <g transform={`translate(210 116) scale(${activeLens.scale}) translate(-210 -116)`} className="transition-transform duration-500">
          <g className="mg-iris-ring">
            {SHOOT_BLADES.map((deg) => (
              <path
                key={deg}
                d="M 210,44 Q 254,64 258,116 L 222,98 Q 214,72 210,44 Z"
                fill="url(#bladeMetal)"
                stroke={accent}
                strokeOpacity="0.42"
                strokeWidth="0.9"
                transform={`rotate(${deg} 210 116)`}
              />
            ))}
          </g>
        </g>

        <ellipse cx="210" cy="116" rx="16" ry="26" fill="none" stroke={accent} strokeOpacity="0.5" strokeWidth="1.2" />
        <rect x="44" y="113" width="332" height="6" fill="url(#anamorphicStreaks)" fillOpacity="0.32" className="mg-flare-sweep" />
        <rect x="44" y="114.5" width="332" height="3" fill="url(#anamorphicStreaks)" className="mg-flare-sweep" />
        <ellipse cx="210" cy="116" rx="44" ry="4" fill="#ffffff" fillOpacity="0.42" className="mg-flare-sweep" />

        <circle cx="210" cy="116" r="6" fill="#ffffff" fillOpacity="0.25" />
        <circle cx="210" cy="116" r="3" fill="#ffffff" />

        <line x1="78" y1="224" x2="342" y2="224" stroke="rgba(255,255,255,0.16)" />
        {SHOOT_TICKS.map((tick, idx) => {
          const focus = idx === activeLens.focusIdx;
          return (
            <g key={tick.d}>
              <line
                x1={tick.x}
                y1={focus ? 216 : 220}
                x2={tick.x}
                y2={focus ? 232 : 228}
                stroke={focus ? accent : 'rgba(255,255,255,0.3)'}
                strokeWidth={focus ? 2 : 1}
              />
              <text
                x={tick.x}
                y="243"
                textAnchor="middle"
                fill={focus ? accent : '#71717a'}
                fontSize="7.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick.d}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// 04 EDIT: Interactive Multi-Track NLE Deck + Track Solo Selector
// ─────────────────────────────────────────────────────────────────────────────
const EditMotionGraphic = memo(({ accent }) => {
  const [trackFocus, setTrackFocus] = useState('all');

  const isDimmed = (trackId) => trackFocus !== 'all' && trackFocus !== trackId;

  return (
    <div className="w-full py-1 select-none space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
        <div className="flex flex-wrap items-center gap-1.5">
          {EDIT_TRACK_FILTERS.map((tf) => {
            const isSel = trackFocus === tf.id;
            return (
              <button
                key={tf.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setTrackFocus(tf.id);
                }}
                className={`px-2 py-0.5 border tracking-wider transition-colors cursor-pointer ${
                  isSel ? 'text-white bg-white/[0.08]' : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {tf.label}
              </button>
            );
          })}
        </div>
        <span style={{ color: accent }}>24.00 FPS</span>
      </div>

      <svg viewBox="0 0 420 248" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="editClipHero" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={accent} stopOpacity="0.38" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="editClipVfx" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <text x="46" y="14" fill="#71717a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">00:00</text>
        <text x="158" y="14" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontFamily="JetBrains Mono, monospace">WHIP CUT</text>
        <text x="268" y="14" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">MATCH L-CUT</text>
        <text x="396" y="14" textAnchor="end" fill={accent} fontSize="7.5" fontFamily="JetBrains Mono, monospace">PICTURE LOCK</text>

        <line x1="46" y1="26" x2="396" y2="26" stroke="rgba(255,255,255,0.18)" />
        {[46, 96, 146, 196, 246, 296, 346, 396].map((x) => (
          <line key={x} x1={x} y1="21" x2={x} y2="28" stroke="rgba(255,255,255,0.32)" />
        ))}

        <text x="14" y="56" fill="#38bdf8" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold">V2</text>
        <text x="14" y="92" fill={accent} fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold">V1</text>
        <text x="14" y="128" fill="#818cf8" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold">A1</text>
        <text x="14" y="164" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold">A2</text>

        {[40, 76, 112, 148].map((y) => (
          <rect key={y} x="46" y={y} width="350" height="26" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" />
        ))}

        {/* V2 */}
        <g opacity={isDimmed('v2') ? 0.25 : 1}>
          <rect x="86" y="43" width="92" height="20" rx="2" fill="url(#editClipVfx)" stroke="#38bdf8" strokeWidth="1.2" />
          <path d="M 88,61 Q 124,60 132,46 T 176,58" fill="none" stroke="#bae6fd" strokeWidth="1" strokeOpacity="0.8" />
          <text x="92" y="56" fill="#ffffff" fontSize="7" fontFamily="JetBrains Mono, monospace">SPEED_RAMP</text>

          <rect x="218" y="43" width="108" height="20" rx="2" fill="url(#editClipVfx)" stroke={accent} strokeWidth="1.2" />
          <text x="226" y="56" fill="#a7f3d0" fontSize="7" fontFamily="JetBrains Mono, monospace">KINETIC_TITLES</text>
        </g>

        {/* V1 */}
        <g opacity={isDimmed('v1') ? 0.25 : 1}>
          <rect x="46" y="79" width="112" height="20" rx="2" fill="url(#editClipHero)" stroke={accent} strokeWidth="1.3" />
          <text x="54" y="92" fill="#ffffff" fontSize="7.5" fontFamily="JetBrains Mono, monospace">01_HERO_HOOK</text>

          <rect x="160" y="79" width="108" height="20" rx="2" fill="url(#editClipHero)" stroke={accent} strokeWidth="1.3" />
          <text x="168" y="92" fill="#e4e4e7" fontSize="7.5" fontFamily="JetBrains Mono, monospace">02_MOTION_MATCH</text>

          <rect x="270" y="79" width="126" height="20" rx="2" fill="url(#editClipHero)" stroke={accent} strokeWidth="1.3" />
          <text x="278" y="92" fill="#ffffff" fontSize="7.5" fontFamily="JetBrains Mono, monospace">03_CLIMAX_LOCK</text>

          {[159, 269].map((x) => (
            <rect key={x} x={x - 3} y="86" width="6" height="6" transform={`rotate(45 ${x} 89)`} fill="#fbbf24" />
          ))}
        </g>

        {/* A1 */}
        <g opacity={isDimmed('a1') ? 0.25 : 1}>
          <rect x="138" y="115" width="146" height="20" rx="2" fill="rgba(129,140,248,0.2)" stroke="#818cf8" strokeWidth="1.2" />
          <line x1="138" y1="115" x2="159" y2="99" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="2 2" />
          <text x="148" y="128" fill="#e0e7ff" fontSize="7" fontFamily="JetBrains Mono, monospace">J-CUT DIALOGUE OVERLAP</text>

          <rect x="286" y="115" width="110" height="20" rx="2" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.1" />
          <text x="294" y="128" fill="#bae6fd" fontSize="7" fontFamily="JetBrains Mono, monospace">L-CUT BREATH</text>
        </g>

        {/* A2 */}
        <g opacity={isDimmed('v1') ? 0.45 : 1}>
          <rect x="46" y="151" width="350" height="20" rx="2" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          <text x="54" y="164" fill="#a1a1aa" fontSize="7" fontFamily="JetBrains Mono, monospace">
            SCORE STEM + SUB_IMPACT + FOLEY AMBIENCE (PHASE LOCKED)
          </text>
        </g>

        <line x1="46" y1="208" x2="396" y2="208" stroke="rgba(255,255,255,0.1)" />
        <text x="14" y="211" fill="#71717a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">MSTR</text>
        {STEREO_AMP.map((amp, i) => {
          const barH = (amp / 100) * 34;
          const x = 48 + i * 9.6;
          return (
            <rect
              key={i}
              x={x}
              y={208 - barH / 2}
              width="5"
              height={barH}
              rx="1.5"
              fill={i % 4 === 0 ? '#38bdf8' : accent}
              className="mg-stereo-bar"
              style={{ animationDelay: `${((i * 0.08) % 1.6).toFixed(2)}s` }}
            />
          );
        })}

        <g className="mg-playhead-x">
          <line x1="60" y1="28" x2="60" y2="236" stroke={accent} strokeOpacity="0.28" strokeWidth="6" />
          <polygon points="54,19 66,19 60,28" fill="#ffffff" />
          <line x1="60" y1="28" x2="60" y2="236" stroke={accent} strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// 05 REFINE: Clickable DaVinci Node Look Switcher + Drag Split + Scopes
// ─────────────────────────────────────────────────────────────────────────────
const RefineMotionGraphic = memo(({ accent }) => {
  const [activeNodeId, setActiveNodeId] = useState('kodak');
  const [splitPercent, setSplitPercent] = useState(52);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const activeNode = REFINE_NODES.find((n) => n.id === activeNodeId) || REFINE_NODES[2];

  const updateSplit = (clientX) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(10, Math.min(90, pct)));
  };

  useEffect(() => {
    const stop = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointerup', stop);
    return () => window.removeEventListener('pointerup', stop);
  }, []);

  return (
    <div className="w-full space-y-3.5 py-1 select-none">
      {/* Interactive DaVinci Node Pipeline */}
      <div className="flex items-center justify-between gap-2 font-mono text-[8.5px]">
        {REFINE_NODES.map((node, i) => {
          const isHot = node.id === activeNodeId;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setActiveNodeId(node.id);
                  setSplitPercent(node.defaultSplit);
                }}
                className={`px-2.5 py-1 border tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  isHot ? 'text-white bg-pink-500/[0.14]' : 'text-zinc-400 border-white/15 bg-white/[0.02] hover:text-zinc-200'
                }`}
                style={{ borderColor: isHot ? accent : undefined }}
              >
                {node.label}
              </button>
              {i < 3 && (
                <div className="flex-1 h-[2px] relative overflow-hidden bg-white/15">
                  <div
                    className="absolute inset-y-0 w-7 mg-flare-sweep"
                    style={{ backgroundColor: accent, animationDuration: '2s', animationDelay: `${i * 0.35}s` }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Photographic Split-Screen Grade Comparison */}
      <div
        ref={frameRef}
        onClick={(e) => {
          e.stopPropagation();
          updateSplit(e.clientX);
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          draggingRef.current = true;
          updateSplit(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateSplit(e.clientX);
        }}
        role="slider"
        aria-label="Color grade before and after comparison"
        aria-valuenow={Math.round(splitPercent)}
        aria-valuemin={10}
        aria-valuemax={90}
        tabIndex={0}
        className="relative aspect-[16/9] w-full overflow-hidden border border-white/15 cursor-ew-resize"
      >
        <img
          src="/img/mountain-ascent.jpg"
          alt="DCI-P3 color grade preview"
          className={`w-full h-full object-cover ${activeNode.filter} pointer-events-none transition-all duration-500`}
        />
        <div
          className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-pink-300/20 to-transparent pointer-events-none mg-sheen-sweep"
        />

        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <img
            src="/img/mountain-ascent.jpg"
            alt="Flat ungraded camera LOG"
            className="w-full h-full object-cover contrast-75 saturate-50 brightness-110"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-px pointer-events-none"
          style={{
            left: `${splitPercent}%`,
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}`,
          }}
        >
          <div
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/90 border flex items-center justify-center font-mono text-[9px] text-white"
            style={{ borderColor: accent }}
          >
            ↔
          </div>
        </div>

        <span className="absolute top-2.5 left-3 font-mono text-[8.5px] text-zinc-200 bg-black/75 px-2 py-0.5 pointer-events-none">
          RAW LOG-C
        </span>
        <span className="absolute top-2.5 right-3 font-mono text-[8.5px] text-pink-300 bg-black/75 px-2 py-0.5 pointer-events-none">
          {activeNode.tag}
        </span>
      </div>

      <div className="grid grid-cols-12 gap-3 items-center pt-1">
        <div className="col-span-3 flex items-center gap-2">
          <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0">
            <circle cx="28" cy="28" r="24" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" />
            <circle cx="28" cy="28" r="14" fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="2 3" />
            <line x1="28" y1="4" x2="28" y2="52" stroke="rgba(255,255,255,0.08)" />
            <line x1="4" y1="28" x2="52" y2="28" stroke="rgba(255,255,255,0.08)" />
            <ellipse cx="28" cy="28" rx="11" ry="6" transform="rotate(-32 28 28)" fill="rgba(244,114,182,0.28)" stroke={accent} strokeWidth="1.2" className="mg-beat-dot" />
            <circle cx="19" cy="34" r="2.2" fill="#38bdf8" />
            <circle cx="36" cy="21" r="2.2" fill="#fbbf24" />
          </svg>
          <span className="font-mono text-[7.5px] text-zinc-400 leading-tight hidden sm:inline">
            VECTORSCOPE
            <br />
            <span className="text-pink-300">-14 LUFS</span>
          </span>
        </div>

        <div className="col-span-9 grid grid-cols-3 gap-2.5">
          {REFINE_CHANNELS.map((ch, cIdx) => (
            <div key={ch.label} className="space-y-1">
              <div className="h-9 flex items-end justify-between gap-1 border-b border-white/10 pb-1">
                {ch.heights.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 mg-scope-bar rounded-t-[1px]"
                    style={{
                      height: `${h}%`,
                      backgroundColor: ch.color,
                      opacity: 0.78,
                      animationDelay: `${((cIdx * 0.32 + i * 0.14) % 2).toFixed(2)}s`,
                    }}
                  />
                ))}
              </div>
              <div className="font-mono text-[7.5px] tracking-widest text-zinc-500">{ch.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// 06 GROW: Interactive Multi-Aspect Reframe Selector + Viral Velocity Curve
// ─────────────────────────────────────────────────────────────────────────────
const GrowMotionGraphic = memo(({ accent }) => {
  const [modeId, setModeId] = useState('auto');
  const activeMode = GROW_MODES.find((m) => m.id === modeId) || GROW_MODES[0];
  const velocityCurve = 'M 14,44 C 110,42 182,36 242,24 C 296,14 348,8 406,4';

  return (
    <div className="w-full py-1 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
        <div className="flex items-center gap-1.5">
          {GROW_MODES.map((m) => {
            const isSel = modeId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  setModeId(m.id);
                }}
                className={`px-2 py-0.5 border tracking-wider transition-colors cursor-pointer ${
                  isSel ? 'text-white bg-white/[0.08]' : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {m.label}
              </button>
            );
          })}
        </div>
        <span style={{ color: accent }}>{activeMode.reach}</span>
      </div>

      <div className="h-52 w-full flex items-center justify-center relative">
        <div
          className={`${activeMode.boxClass} relative border border-purple-400/45 bg-gradient-to-br from-purple-950/30 via-[#07090e] to-sky-950/20 flex items-center justify-center overflow-hidden transition-all duration-500`}
          style={{ boxShadow: '0 0 36px rgba(167, 139, 250, 0.14)' }}
        >
          <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none mg-sheen-sweep" />

          <div className="absolute inset-4 border border-dashed border-purple-300/30 pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/10 pointer-events-none" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/10 pointer-events-none" />

          <div className="mg-tracker-float relative z-10 w-28 h-20 border border-purple-300/60 flex flex-col items-center justify-center gap-1 bg-black/35 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-purple-400 mg-beat-dot" />
            <span className="font-mono text-[8.5px] tracking-[0.2em] text-white font-bold">AF REFRAME</span>
            <span className="font-mono text-[7.5px] text-purple-300">{activeMode.tag}</span>
          </div>

          <span className="absolute top-1.5 left-2.5 bg-[#050608]/95 px-1.5 py-0.5 font-mono text-[8px] text-zinc-300">
            4K UHD MASTER
          </span>
          <span className="absolute bottom-1.5 right-2.5 bg-[#050608]/95 px-1.5 py-0.5 font-mono text-[8px] text-purple-300">
            REEL EXPORT
          </span>
        </div>
      </div>

      <svg viewBox="0 0 420 62" className="w-full h-16 overflow-visible">
        <defs>
          <linearGradient id="growGradStudio" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="growLineStudio" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>

        <line x1="14" y1="46" x2="406" y2="46" stroke="rgba(255,255,255,0.1)" />
        <path d={`${velocityCurve} L 406,46 L 14,46 Z`} fill="url(#growGradStudio)" />
        <path d={velocityCurve} fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="6" />
        <path
          d={velocityCurve}
          fill="none"
          stroke="url(#growLineStudio)"
          strokeWidth="2.5"
          className="mg-draw-curve"
        />

        <circle r="4.5" fill="#ffffff" stroke={accent} strokeWidth="2.2">
          <animateMotion dur="4.2s" repeatCount="indefinite" path={velocityCurve} />
        </circle>

        <text x="14" y="59" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">LAUNCH</text>
        <text x="210" y="59" textAnchor="middle" fill="#d4d4d8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          +240% AVG RETENTION
        </text>
        <text x="406" y="59" textAnchor="end" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">
          {activeMode.reach}
        </text>
      </svg>
    </div>
  );
});

export const renderProcessMotionGraphic = (stepIndex, accent) => {
  switch (stepIndex) {
    case 0:
      return <IdeaMotionGraphic accent={accent} />;
    case 1:
      return <StoryMotionGraphic accent={accent} />;
    case 2:
      return <ShootMotionGraphic accent={accent} />;
    case 3:
      return <EditMotionGraphic accent={accent} />;
    case 4:
      return <RefineMotionGraphic accent={accent} />;
    case 5:
      return <GrowMotionGraphic accent={accent} />;
    default:
      return <IdeaMotionGraphic accent={accent} />;
  }
};
