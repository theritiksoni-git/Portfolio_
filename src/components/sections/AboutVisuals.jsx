import React, { useState, memo } from 'react';

/* ── Hoisted Static Data (Zero Per-Render Reallocations) ── */
const ASPECT_MODES = [
  { id: 'scope', label: '2.39:1 SCOPE', w: 280, h: 112, x: 40, y: 24, readout: 'ANAMORPHIC • 50MM T1.4' },
  { id: 'uhd', label: '16:9 UHD', w: 248, h: 132, x: 56, y: 14, readout: 'DCI MASTER • REC.709' },
  { id: 'reel', label: '9:16 REEL', w: 94, h: 142, x: 133, y: 9, readout: 'VERTICAL SAFE • 1080P' },
];

const PACING_MODES = [
  { id: 'hook', label: 'HOOK 0–3S', hold: '94% HOOK HOLD', playX: 98, delta: '0.8s CUT', focusIdx: 0 },
  { id: 'mid', label: 'MID ESCALATION', hold: '72% AVG HOLD', playX: 196, delta: 'J/L OVERLAP', focusIdx: 1 },
  { id: 'lock', label: 'CLIMAX LOCK', hold: '88% FINAL HOLD', playX: 294, delta: '120 BPM SYNC', focusIdx: 2 },
];

const PACING_CLIPS = [
  { id: 'hook', label: 'HOOK_OPEN', x: 16, w: 92, rowY: 28 },
  { id: 'mid', label: 'SPEED_RAMP', x: 116, w: 112, rowY: 28 },
  { id: 'lock', label: 'CLIMAX_HIT', x: 236, w: 108, rowY: 28 },
];

const PACING_AUDIO_BARS = [24, 48, 34, 62, 44, 70, 38, 56, 66, 40, 60, 46, 68, 36];

const PSYCH_TRIGGERS = [
  { id: 'break', label: 'PATTERN BREAK', badge: '0.4S STOP • +3.8X CTR', cx: 92, cy: 48, curvePeak: '1.2S LOCK' },
  { id: 'contrast', label: 'THUMBNAIL HUE', badge: '78% CLICK LIFT', cx: 180, cy: 44, curvePeak: 'VALUE CONTRAST' },
  { id: 'loop', label: 'CURIOSITY LOOP', badge: '2.1X REWATCH', cx: 268, cy: 52, curvePeak: 'OPEN PAYOFF' },
];

const FUNNEL_STAGES = [
  {
    id: 'discovery',
    label: 'DISCOVERY 9:16',
    metric: '50M+ IMPRESSIONS',
    pathD: 'M 62 80 C 110 80, 128 41, 152 41',
    cx: 62,
    cy: 80,
    caption: 'ORGANIC TOP-OF-FUNNEL',
  },
  {
    id: 'authority',
    label: 'AUTHORITY 16:9',
    metric: '100+ FILMS',
    pathD: 'M 208 41 C 236 41, 250 80, 288 80',
    cx: 208,
    cy: 41,
    caption: 'LONG-FORM TRUST ENGINE',
  },
  {
    id: 'conversion',
    label: 'CONVERSION',
    metric: 'BRAND RECALL',
    pathD: 'M 62 92 C 135 128, 225 128, 288 92',
    cx: 288,
    cy: 80,
    caption: 'INBOUND & RETAINER SCALE',
  },
];

/* ───────────────────────────────────────────────────────────────────────────
   01 // VISUAL GRAMMAR — ANAMORPHIC VIEWFINDER & OPTICAL HALATION RING
   ─────────────────────────────────────────────────────────────────────────── */
const VisualGrammarGraphic = memo(({ accent }) => {
  const [aspectId, setAspectId] = useState('scope');
  const activeAspect = ASPECT_MODES.find((a) => a.id === aspectId) || ASPECT_MODES[0];

  const thirdX1 = activeAspect.x + activeAspect.w / 3;
  const thirdX2 = activeAspect.x + (activeAspect.w * 2) / 3;
  const thirdY1 = activeAspect.y + activeAspect.h / 3;
  const thirdY2 = activeAspect.y + (activeAspect.h * 2) / 3;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
          {ASPECT_MODES.map((mode) => {
            const isSel = mode.id === aspectId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setAspectId(mode.id)}
                className={`min-h-[30px] px-2.5 py-1 border tracking-wider transition-colors cursor-pointer ${
                  isSel
                    ? 'text-white bg-white/[0.08] font-bold'
                    : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-wider" style={{ color: accent }}>
          {activeAspect.readout}
        </span>
      </div>

      <div className="relative h-40 sm:h-44 w-full border-y border-white/10 overflow-hidden bg-black/30">
        <svg viewBox="0 0 360 160" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <radialGradient id="pillarOpticalHalation" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="35%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pillarAnamorphicFlare" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.7" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle Optical Halation Glow */}
          <circle cx="180" cy="80" r="54" fill="url(#pillarOpticalHalation)" />

          {/* Morphing Aspect Frame */}
          <rect
            x={activeAspect.x}
            y={activeAspect.y}
            width={activeAspect.w}
            height={activeAspect.h}
            rx="4"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
            className="transition-all duration-500"
          />

          {/* Rule-of-Thirds Optical Guides */}
          <line x1={thirdX1} y1={activeAspect.y} x2={thirdX1} y2={activeAspect.y + activeAspect.h} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />
          <line x1={thirdX2} y1={activeAspect.y} x2={thirdX2} y2={activeAspect.y + activeAspect.h} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />
          <line x1={activeAspect.x} y1={thirdY1} x2={activeAspect.x + activeAspect.w} y2={thirdY1} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />
          <line x1={activeAspect.x} y1={thirdY2} x2={activeAspect.x + activeAspect.w} y2={thirdY2} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />

          {/* Rotating Lens Coating Barrel & Center Iris */}
          <circle
            cx="180"
            cy="80"
            r="34"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            strokeDasharray="6 5"
            opacity="0.55"
            className="mg-coat-spin"
          />
          <circle cx="180" cy="80" r="18" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" className="mg-iris-ring" />
          <circle cx="180" cy="80" r="3" fill="#ffffff" />

          {/* Anamorphic Streak Sweep */}
          <ellipse cx="180" cy="80" rx="110" ry="2.2" fill="url(#pillarAnamorphicFlare)" className="mg-flare-sweep" />

          <text x="12" y="152" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {'35MM HALATION // RULE OF THIRDS'}
          </text>
          <text x="278" y="152" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">
            ACEScct
          </text>
        </svg>
      </div>
    </div>
  );
});

/* ───────────────────────────────────────────────────────────────────────────
   02 // PACING & RETENTION — NLE MICRO-CUT TIMELINE & HOLD WAVEFORM
   ─────────────────────────────────────────────────────────────────────────── */
const PacingRetentionGraphic = memo(({ accent }) => {
  const [paceId, setPaceId] = useState('mid');
  const activePace = PACING_MODES.find((p) => p.id === paceId) || PACING_MODES[1];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
          {PACING_MODES.map((mode) => {
            const isSel = mode.id === paceId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setPaceId(mode.id)}
                className={`min-h-[30px] px-2.5 py-1 border tracking-wider transition-colors cursor-pointer ${
                  isSel
                    ? 'text-white bg-white/[0.08] font-bold'
                    : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-wider" style={{ color: accent }}>
          {activePace.hold}
        </span>
      </div>

      <div className="relative h-40 sm:h-44 w-full border-y border-white/10 overflow-hidden bg-black/30">
        <svg viewBox="0 0 360 160" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <linearGradient id="pacingCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="55%" stopColor={accent} stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Time Ruler Ticks */}
          <line x1="16" y1="18" x2="344" y2="18" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {[16, 98, 180, 262, 344].map((tx, idx) => (
            <line key={idx} x1={tx} y1="14" x2={tx} y2="22" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          ))}

          {/* Timeline Clips Row (V1) */}
          {PACING_CLIPS.map((clip, idx) => {
            const isFocus = idx === activePace.focusIdx;
            return (
              <g key={clip.id}>
                <rect
                  x={clip.x}
                  y={clip.rowY}
                  width={clip.w}
                  height="26"
                  rx="4"
                  fill={isFocus ? `${accent}24` : 'rgba(255,255,255,0.03)'}
                  stroke={isFocus ? accent : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isFocus ? 1.5 : 1}
                />
                <text
                  x={clip.x + 10}
                  y={clip.rowY + 16}
                  fill={isFocus ? '#ffffff' : '#71717a'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {clip.label}
                </text>
              </g>
            );
          })}

          {/* J/L Audio Transition Envelope (A1) */}
          {PACING_AUDIO_BARS.map((h, i) => (
            <rect
              key={i}
              x={20 + i * 23}
              y={104 - h * 0.42}
              width="4"
              height={h * 0.42}
              rx="1.5"
              fill={accent}
              opacity={i % 2 === 0 ? 0.65 : 0.35}
              className="mg-scope-bar"
              style={{ animationDelay: `${i * 0.09}s` }}
            />
          ))}

          {/* Retention Hold Curve */}
          <path
            d="M 16 124 C 85 118, 130 78, 196 86 C 258 94, 295 72, 344 76"
            fill="none"
            stroke="url(#pacingCurveGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="mg-draw-curve"
          />

          {/* Active Playhead & Sweeping Scanner */}
          <g className="mg-playhead-x">
            <line x1="0" y1="12" x2="0" y2="140" stroke={accent} strokeWidth="1.5" opacity="0.85" />
            <polygon points="-4,10 4,10 0,16" fill="#ffffff" />
          </g>

          <circle cx={activePace.playX} cy="86" r="4" fill="#ffffff" />
          <text x="16" y="150" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {`CADENCE // ${activePace.delta}`}
          </text>
          <text x="274" y="150" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">
            24.00 FPS
          </text>
        </svg>
      </div>
    </div>
  );
});

/* ───────────────────────────────────────────────────────────────────────────
   03 // CREATOR PSYCHOLOGY — 1.8S HOOK DISRUPTION & CURIOSITY CURVE
   ─────────────────────────────────────────────────────────────────────────── */
const CreatorPsychologyGraphic = memo(({ accent }) => {
  const [trigId, setTrigId] = useState('break');
  const activeTrig = PSYCH_TRIGGERS.find((t) => t.id === trigId) || PSYCH_TRIGGERS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
          {PSYCH_TRIGGERS.map((mode) => {
            const isSel = mode.id === trigId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTrigId(mode.id)}
                className={`min-h-[30px] px-2.5 py-1 border tracking-wider transition-colors cursor-pointer ${
                  isSel
                    ? 'text-white bg-white/[0.08] font-bold'
                    : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-wider" style={{ color: accent }}>
          {activeTrig.badge}
        </span>
      </div>

      <div className="relative h-40 sm:h-44 w-full border-y border-white/10 overflow-hidden bg-black/30">
        <svg viewBox="0 0 360 160" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <linearGradient id="psychCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="45%" stopColor={accent} stopOpacity="0.95" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* 0-3s Attention Window Highlight */}
          <rect x="20" y="16" width="110" height="114" fill={accent} opacity="0.06" />
          <line x1="130" y1="16" x2="130" y2="130" stroke={accent} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

          {/* Retention / Engagement Curve */}
          <path
            d="M 20 112 C 44 42, 68 32, 92 48 C 145 84, 215 44, 268 52 C 302 58, 326 42, 342 36"
            fill="none"
            stroke="url(#psychCurveGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="mg-draw-curve"
          />

          {/* Interactive Sonar Pulse on Selected Trigger Node */}
          <circle
            cx={activeTrig.cx}
            cy={activeTrig.cy}
            r="20"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            className="mg-sonar"
          />
          <circle cx={activeTrig.cx} cy={activeTrig.cy} r="5.5" fill="#ffffff" />

          {/* Node Anchors */}
          {PSYCH_TRIGGERS.map((pt) => (
            <circle
              key={pt.id}
              cx={pt.cx}
              cy={pt.cy}
              r={pt.id === trigId ? 0 : 3}
              fill={accent}
              opacity="0.55"
            />
          ))}

          <text x="24" y="148" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {'0.0S THUMB STOP'}
          </text>
          <text x="244" y="148" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">
            {activeTrig.curvePeak}
          </text>
        </svg>
      </div>
    </div>
  );
});

/* ───────────────────────────────────────────────────────────────────────────
   04 // FULL-FUNNEL REACH — CROSS-PLATFORM MASTER CONDUIT
   ─────────────────────────────────────────────────────────────────────────── */
const FullFunnelGraphic = memo(({ accent }) => {
  const [stageId, setStageId] = useState('discovery');
  const activeStage = FUNNEL_STAGES.find((s) => s.id === stageId) || FUNNEL_STAGES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
          {FUNNEL_STAGES.map((stage) => {
            const isSel = stage.id === stageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setStageId(stage.id)}
                className={`min-h-[30px] px-2.5 py-1 border tracking-wider transition-colors cursor-pointer ${
                  isSel
                    ? 'text-white bg-white/[0.08] font-bold'
                    : 'text-zinc-500 border-white/10 hover:text-zinc-300'
                }`}
                style={{ borderColor: isSel ? accent : undefined }}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-wider" style={{ color: accent }}>
          {activeStage.metric}
        </span>
      </div>

      <div className="relative h-40 sm:h-44 w-full border-y border-white/10 overflow-hidden bg-black/30">
        <svg viewBox="0 0 360 160" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {/* Funnel Conduit Arcs */}
          {FUNNEL_STAGES.map((st) => {
            const isFocus = st.id === stageId;
            return (
              <path
                key={st.id}
                d={st.pathD}
                fill="none"
                stroke={isFocus ? accent : 'rgba(255,255,255,0.16)'}
                strokeWidth={isFocus ? 2.4 : 1.2}
                strokeDasharray={isFocus ? '8 6' : undefined}
                className={isFocus ? 'mg-stroke-flow' : undefined}
              />
            );
          })}

          {/* Pipeline Nodes: 9:16 Reels -> 16:9 Master -> Brand Conversion */}
          <g>
            <rect x="22" y="64" width="40" height="32" rx="4" fill="rgba(255,255,255,0.04)" stroke={stageId === 'discovery' ? accent : 'rgba(255,255,255,0.2)'} />
            <text x="31" y="83" fill="#e4e4e7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              9:16
            </text>

            <rect x="152" y="24" width="56" height="34" rx="4" fill="rgba(255,255,255,0.04)" stroke={stageId === 'authority' ? accent : 'rgba(255,255,255,0.2)'} />
            <text x="166" y="44" fill="#e4e4e7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              16:9
            </text>

            <rect x="288" y="64" width="52" height="32" rx="4" fill="rgba(255,255,255,0.04)" stroke={stageId === 'conversion' ? accent : 'rgba(255,255,255,0.2)'} />
            <text x="299" y="83" fill={stageId === 'conversion' ? accent : '#e4e4e7'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              GROW
            </text>
          </g>

          <circle cx={activeStage.cx} cy={activeStage.cy} r="5" fill="#ffffff" />

          <text x="16" y="148" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {`STAGE // ${activeStage.caption}`}
          </text>
          <text x="266" y="148" fill={accent} fontSize="8" fontFamily="JetBrains Mono, monospace">
            MULTI-FORMAT
          </text>
        </svg>
      </div>
    </div>
  );
});

export function renderAboutPillarVisual(pillar) {
  switch (pillar?.step) {
    case '01':
      return <VisualGrammarGraphic accent={pillar.accent} />;
    case '02':
      return <PacingRetentionGraphic accent={pillar.accent} />;
    case '03':
      return <CreatorPsychologyGraphic accent={pillar.accent} />;
    case '04':
      return <FullFunnelGraphic accent={pillar.accent} />;
    default:
      return <VisualGrammarGraphic accent={pillar?.accent || '#38bdf8'} />;
  }
}
