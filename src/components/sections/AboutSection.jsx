import React, { useState, useEffect, useRef, memo } from 'react';
import {
  Eye,
  Target,
  Compass,
  TrendingUp,
  Sparkles,
  ExternalLink,
  Film,
  Award,
} from 'lucide-react';
import usePortfolioData from '../../utils/usePortfolioData';
import sound from '../../utils/SoundEngine';
import { renderAboutPillarVisual } from './AboutVisuals';

const YouTubeIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z" />
  </svg>
);

const XTwitterIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const READING_TABS = [
  { id: 'creator', code: '01', label: 'Creator & Attention', shortLabel: 'Creator', icon: Sparkles, accent: '#38bdf8' },
  { id: 'directing', code: '02', label: 'Director & Craft', shortLabel: 'Director', icon: Film, accent: '#fbbf24' },
  { id: 'executive', code: '03', label: 'Executive Dossier', shortLabel: 'Dossier', icon: Award, accent: '#34d399' },
];

const CRAFT_PILLARS = [
  {
    step: '01',
    title: 'Visual Grammar',
    subtitle: 'Cinematography & Emulation',
    spec: 'ANAMORPHIC • 35MM HALATION',
    metric: '2.39:1 SCOPE',
    description:
      'Cinematic lighting ratios, deliberate camera blocking, and tactile 35mm film halation that stamp an immediate visual signature on every frame.',
    tags: ['Anamorphic Framing', 'ACEScct Color', 'Practical Light'],
    icon: Eye,
    accent: '#38bdf8',
  },
  {
    step: '02',
    title: 'Pacing & Retention',
    subtitle: 'Algorithmic Drop-Off Control',
    spec: '24FPS MICRO-CUTS • J/L OVERLAPS',
    metric: '72% AVG HOLD',
    description:
      'Frame-accurate cut rhythm and sound-designed micro-transitions calibrated to eliminate dead air and hold viewer momentum to the final frame.',
    tags: ['Frame-Accurate Cuts', 'Foley Risers', 'Speed Ramps'],
    icon: Target,
    accent: '#60a5fa',
  },
  {
    step: '03',
    title: 'Creator Psychology',
    subtitle: 'The 1.8-Second Hook Rule',
    spec: 'COGNITIVE PATTERN INTERRUPT',
    metric: '50M+ REACH',
    description:
      'Live A/B-tested pattern interrupts, thumbnail contrast hierarchy, and open curiosity loops engineered across Reels, Shorts, and long-form essays.',
    tags: ['3-Sec Hook', 'Curiosity Loops', 'Kinetic Titles'],
    icon: TrendingUp,
    accent: '#fbbf24',
  },
  {
    step: '04',
    title: 'Full-Funnel Reach',
    subtitle: 'Narrative to Conversion',
    spec: 'CROSS-PLATFORM MASTERING',
    metric: '100+ CAMPAIGNS',
    description:
      'Connecting human, emotional brand films directly to organic discovery, authority recall, and measurable growth across horizontal and vertical channels.',
    tags: ['16:9 Master', '9:16 Vertical', 'Brand Equity'],
    icon: Compass,
    accent: '#34d399',
  },
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const { experience, settings, clients, socialLinks } = usePortfolioData();

  const [readingMode, setReadingMode] = useState('creator');
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [isInView, setIsInView] = useState(true);

  // Pause CSS animations cleanly when scrolled off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentExp = experience && experience.length > 0 ? experience[0] : null;
  const currentRole = currentExp?.role || 'Video Production Executive & SMM Lead';
  const currentCompany = currentExp?.company || 'Vishwa Vinayak Group';
  const currentMission = currentExp?.coreMission || currentExp?.summary || '';

  const otherExperienceCompanies = (experience || [])
    .slice(1)
    .map((e) => e.company)
    .filter(Boolean);
  const clientNames = (clients || []).map((c) => c.name).filter(Boolean);
  const brandList = Array.from(new Set([...otherExperienceCompanies, ...clientNames])).filter(
    (name) => name !== currentCompany
  );
  const brandHighlights =
    brandList.length > 0 ? brandList.slice(0, 4).join(', ') : 'Adentech, Reliance Industries, Zaggle, and Red Bull';

  const authorName = settings?.name || 'RITIK SONI';

  const ytItem = socialLinks?.find((s) => s.platform?.toLowerCase().includes('youtube'));
  const igItem = socialLinks?.find((s) => s.platform?.toLowerCase().includes('instagram'));
  const liItem = socialLinks?.find((s) => s.platform?.toLowerCase().includes('linkedin'));
  const xItem = socialLinks?.find(
    (s) => s.platform?.toLowerCase().includes('x') || s.platform?.toLowerCase().includes('twitter')
  );

  const creatorSocials = [
    {
      id: 'soc-yt',
      name: 'YouTube',
      handle: ytItem?.handle || '@theritiksoni',
      url: ytItem?.url || 'https://youtube.com/@theritiksoni',
      tag: 'Video Essays & Shorts',
      icon: YouTubeIcon,
      color: 'text-red-400',
    },
    {
      id: 'soc-ig',
      name: 'Instagram',
      handle: igItem?.handle || '@theritiksoni',
      url: igItem?.url || 'https://instagram.com/theritiksoni',
      tag: 'Reels • 50M+ Reach',
      icon: InstagramIcon,
      color: 'text-pink-400',
    },
    {
      id: 'soc-li',
      name: 'LinkedIn',
      handle: liItem?.handle || 'in/theritiksoni',
      url: liItem?.url || 'https://linkedin.com/in/theritiksoni',
      tag: 'Brand Collaborations',
      icon: LinkedInIcon,
      color: 'text-sky-400',
    },
    {
      id: 'soc-x',
      name: 'X (Twitter)',
      handle: xItem?.handle || '@theritiksoni',
      url: xItem?.url || 'https://x.com/theritiksoni',
      tag: 'Trends & Pacing Notes',
      icon: XTwitterIcon,
      color: 'text-zinc-200',
    },
  ];

  const activePillar = CRAFT_PILLARS[activePillarIdx] || CRAFT_PILLARS[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative scroll-mt-24 pt-4 sm:pt-6 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-18 ${isInView ? '' : 'mg-paused'
        }`}
    >
      {/* Pure Radial-Gradient Ambient Lighting (Zero SVG Blur Filters) */}
      <div
        className="absolute -top-12 left-1/4 w-[420px] h-[360px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)' }}
      />

      {/* ─────────────────────────────────────────────────────────────────────────────
          1. BROADCAST MONITOR PORTRAIT (5 COLS) + INTERACTIVE DOSSIER MODES (7 COLS)
          ───────────────────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
        {/* Left Column (5 cols): Retro CRT TV Frame + Live Status Telemetry */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Retro CRT Television Frame */}
          <div className="relative group rounded-3xl overflow-hidden bg-zinc-950 border border-cyan-500/25 p-3 shadow-[0_0_50px_rgba(6,182,212,0.15)] group-hover:border-cyan-500/40 transition-all duration-700">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-950 crt-tv-container">
              {/* Ritik Portrait (Optimized WebP with Fallback) */}
              <picture className="w-full h-full block">
                <source srcSet="/img/ritik-portrait.webp" type="image/webp" />
                <img
                  src="/img/ritik-portrait.png"
                  alt={`${authorName} - Content Creator, Film Director & Video Editor`}
                  loading="lazy"
                  decoding="async"
                  width="960"
                  height="677"
                  className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 crt-tv-screen"
                />
              </picture>

              {/* CRT Simulation Effects */}
              <div className="crt-tv-vignette" aria-hidden="true" />
              <div className="crt-tv-scanlines" aria-hidden="true" />
              <div className="crt-tv-roll" aria-hidden="true" />
              <div className="crt-tv-glare" aria-hidden="true" />

              {/* Top Retro TV OSD (On-Screen Display) */}
              <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[9px] tracking-widest pointer-events-none z-10">
                <span className="px-2 py-0.5 rounded bg-black/75 border border-cyan-500/30 text-cyan-300 font-semibold shadow-sm">
                  {'CH 04 // AV-1'}
                </span>
                <span className="flex items-center gap-1.5 text-red-400 bg-black/70 px-2 py-0.5 rounded border border-white/10 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> REC
                </span>
              </div>
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-white/10 text-zinc-400 font-mono text-[9px] tracking-widest pointer-events-none z-10 shadow-sm">
                NTSC • 60Hz
              </div>

              {/* Bottom TV Telemetry Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-zinc-300 bg-black/80 px-3 py-1.5 rounded-lg border border-white/15 z-10 shadow-md">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  {authorName.toUpperCase()}
                </span>
                <span className="text-cyan-400 tracking-wider truncate max-w-[200px] text-right font-semibold">
                  {'CONTENT CREATOR // DIRECTOR'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Underline-Tabbed Editorial Dossier */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          {/* Underline Tab Bar */}
          <div
            role="tablist"
            aria-label="About reading mode"
            className="flex items-center gap-5 sm:gap-7 border-b border-white/10 overflow-x-auto no-scrollbar pr-4 sm:pr-0"
          >
            {READING_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = readingMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    sound.playClick();
                    setReadingMode(tab.id);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className={`relative min-h-[42px] py-2.5 inline-flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none ${isSelected ? 'text-white font-bold' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: isSelected ? tab.accent : undefined }} />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {isSelected && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ backgroundColor: tab.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dynamic Editorial Body */}
          {readingMode === 'creator' && (
            <div key="creator" className="space-y-5 animate-fadeIn">
              <blockquote className="pl-4 border-l-2 border-cyan-400 text-cyan-100 font-syne text-lg sm:text-xl font-bold leading-snug">
                &ldquo;In today&rsquo;s digital feed, viewers decide in 1.8 seconds whether to stay or scroll. I engineer retention from frame zero.&rdquo;
              </blockquote>

              <div className="space-y-3.5 text-zinc-300 text-sm sm:text-[15px] leading-relaxed font-light">
                <p>
                  As an active <strong className="text-white font-medium">Content Creator</strong> generating{' '}
                  <strong className="text-cyan-300 font-medium">50M+ cumulative organic impressions</strong> across{' '}
                  <a
                    href="https://instagram.com/theritiksoni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline font-mono font-medium"
                  >
                    @theritiksoni
                  </a>
                  , I test pacing, visual disruption, and hook formulas live on real audiences every week.
                </p>
                <p>
                  My methodology decodes algorithmic retention across Instagram Reels, YouTube Shorts, and long-form essays &mdash; fusing theatrical color and kinetic typography with psychological curiosity loops to turn passive scrollers into loyal brand audiences.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px]">
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#RetentionEngineering</span>
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#ViralShorts</span>
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#HookPsychology</span>
                <span className="px-2.5 py-1 border border-cyan-500/30 text-cyan-300">#50MImpressions</span>
              </div>
            </div>
          )}

          {readingMode === 'directing' && (
            <div key="directing" className="space-y-5 animate-fadeIn">
              <blockquote className="pl-4 border-l-2 border-amber-400 text-amber-100 font-syne text-lg sm:text-xl font-bold leading-snug">
                &ldquo;Every cut is an emotional choice. From camera blocking to ACES color grading and foley design, every frame serves the story.&rdquo;
              </blockquote>

              <div className="space-y-3.5 text-zinc-300 text-sm sm:text-[15px] leading-relaxed font-light">
                <p>
                  Leading editorial means owning the full visual arc. Currently serving as{' '}
                  <strong className="text-white font-medium">{currentRole}</strong> at{' '}
                  <strong className="text-amber-300 font-medium">{currentCompany}</strong>, I connect directorial vision with repeatable studio delivery.
                </p>
                <p>
                  With over <strong className="text-white font-medium">100+ delivered commercial campaigns</strong> spanning brands such as{' '}
                  <strong className="text-white font-medium">{brandHighlights}</strong>, I oversee multi-cam anamorphic shoots, node-based DaVinci Resolve grades, and mix-ready stems built for broadcast and social delivery.
                </p>
                {currentMission && (
                  <p className="border-l-2 border-amber-500/50 pl-3 py-1 italic text-amber-200/90 text-xs sm:text-sm">
                    &ldquo;{currentMission}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px]">
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#CommercialDirecting</span>
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#DaVinciResolve</span>
                <span className="px-2.5 py-1 border border-white/10 text-zinc-300">#SoundDesign</span>
                <span className="px-2.5 py-1 border border-amber-500/30 text-amber-300">#100MasterCuts</span>
              </div>
            </div>
          )}

          {readingMode === 'executive' && (
            <div key="executive" className="space-y-5 animate-fadeIn">
              <blockquote className="pl-4 border-l-2 border-emerald-400 text-emerald-100 font-syne text-lg sm:text-xl font-bold leading-snug">
                Executive Brief {'//'} Ritik Soni &mdash; Content Creator, Commercial Film Director &amp; Lead Video Editor
              </blockquote>

              <div className="border-y border-white/10 divide-y divide-white/10 font-mono text-xs">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span className="sm:col-span-4 text-zinc-500 uppercase tracking-widest text-[10px]">CURRENT ROLE</span>
                  <span className="sm:col-span-8 text-white font-semibold">
                    {currentRole} <span className="text-cyan-400 font-normal">@{currentCompany}</span>
                  </span>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span className="sm:col-span-4 text-zinc-500 uppercase tracking-widest text-[10px]">CORE STACK</span>
                  <span className="sm:col-span-8 text-zinc-300">Premiere Pro, After Effects, DaVinci Resolve Studio, Logic / Fairlight</span>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span className="sm:col-span-4 text-zinc-500 uppercase tracking-widest text-[10px]">LOCATIONS</span>
                  <span className="sm:col-span-8 text-emerald-400">Global • Worldwide Remote Production</span>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span className="sm:col-span-4 text-zinc-500 uppercase tracking-widest text-[10px]">KEY CLIENTS</span>
                  <span className="sm:col-span-8 text-zinc-300">Adentech, Reliance Industries, Red Bull, Vishwa Vinayak, Zaggle, Yukio</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────────────
          2. INTERACTIVE 4 PILLARS EDITORIAL CODEX (HAIRLINE INDEX + LIVE INSPECTOR)
          ───────────────────────────────────────────────────────────────────────────── */}
      <div id="about-codex" className="relative z-10 scroll-mt-24 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-cyan-400 block mb-1">
              {'02 // RETENTION & FILMMAKING ARCHITECTURE'}
            </span>
            <h2 className="font-syne font-bold text-2xl sm:text-3xl text-white tracking-tight">
              4 Pillars of Editorial Craft
            </h2>
          </div>
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            SELECT PILLAR TO INSPECT BLUEPRINT
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clickable Hairline Pillar Ledger */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/10">
            {CRAFT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activePillarIdx === idx;
              return (
                <button
                  key={pillar.step}
                  type="button"
                  onMouseEnter={() => setActivePillarIdx(idx)}
                  onClick={() => {
                    sound.playClick();
                    setActivePillarIdx(idx);
                  }}
                  className={`w-full min-h-[54px] py-3.5 px-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none ${isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="font-mono text-xs font-bold shrink-0"
                      style={{ color: isSelected ? pillar.accent : '#52525b' }}
                    >
                      {pillar.step}
                    </span>
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{ color: isSelected ? pillar.accent : '#71717a' }}
                    />
                    <div className="min-w-0">
                      <div className={`font-syne font-bold text-sm sm:text-base truncate ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                        {pillar.title}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 truncate">{pillar.subtitle}</div>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[9.5px] uppercase tracking-wider shrink-0"
                    style={{ color: isSelected ? pillar.accent : '#52525b' }}
                  >
                    {pillar.metric}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Pillar Telemetry & Blueprint */}
          <div className="lg:col-span-7 border-t-2 pt-5 transition-colors duration-300" style={{ borderColor: activePillar.accent }}>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <h3 className="font-syne font-black text-xl sm:text-2xl text-white">
                {activePillar.title}
              </h3>
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest hidden sm:inline">
                {activePillar.subtitle}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase">
                <span style={{ color: activePillar.accent }} className="font-bold">
                  {`${activePillar.step} // ${activePillar.spec}`}
                </span>
                <span className="text-zinc-300 font-semibold">{activePillar.metric}</span>
              </div>

              {renderAboutPillarVisual(activePillar)}

              <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">
                {activePillar.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {activePillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 border border-white/10 font-mono text-[10px] text-zinc-300 bg-white/[0.02]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────────────
          3. CREATOR CHANNELS & VERIFIED HUBS (HAIRLINE STUDIO MATRIX)
          ───────────────────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 space-y-4 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>{'CREATOR CHANNELS // VERIFIED HUBS'}</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest hidden sm:inline">
            LIVE DISTRIBUTIONS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/10">
          {creatorSocials.map((item, idx) => {
            const IconComponent = item.icon;
            const mobileBorder = idx < 3 ? 'border-b' : '';
            const smBorder = idx < 2 ? 'sm:border-b' : 'sm:border-b-0';
            const smCol = idx % 2 === 0 ? 'sm:border-r' : '';
            const lgBorder = `lg:border-b-0 ${idx < 3 ? 'lg:border-r' : 'lg:border-r-0'}`;
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sound.playHover()}
                data-cursor="VIEW"
                className={`group min-h-[68px] py-4 px-4 hover:bg-white/[0.03] transition-colors flex items-center justify-between gap-3 border-white/10 ${mobileBorder} ${smBorder} ${smCol} ${lgBorder}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center justify-center ${item.color} group-hover:scale-105 transition-transform shrink-0`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-syne font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                      {item.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-300 truncate">{item.handle}</div>
                    <div className="text-[10px] font-mono text-zinc-500 truncate">{item.tag}</div>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default memo(AboutSection);
