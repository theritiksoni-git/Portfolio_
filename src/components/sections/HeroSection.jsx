import React, { useState, useEffect, useRef, useMemo, memo } from 'react';
import {
  Play,
  ArrowDown,
  ChevronRight,
  Sparkles,
  Scissors,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import sound from '../../utils/SoundEngine';
import usePortfolioData from '../../utils/usePortfolioData';

const CLIENTS = [
  { name: 'Red Bull', logo: '/img/client-logos/redbull.png', width: 'w-20 sm:w-24', height: 'h-5 sm:h-6' },
  { name: 'Reliance Industries', logo: '/img/client-logos/reliance-industries-limited.png', width: 'w-24 sm:w-28', height: 'h-5 sm:h-6' },
  { name: 'AdenTech', logo: '/img/client-logos/adentech.png', width: 'w-28 sm:w-36', height: 'h-8 sm:h-10', extra: 'scale-110' },
  { name: 'Vishwa Vinayak Group', logo: '/img/client-logos/vishwa-vinayak-group.png', width: 'w-24 sm:w-28', height: 'h-5 sm:h-6' },
];

const HERO_AUDIO_BARS = [42, 78, 58, 92, 66, 86, 48, 72, 95, 54];

const PREFERRED_HERO_REEL_IDS = [
  'red-bull-action-reel',
  'reliance-mumbai-summit',
  'adentech-lineup-master',
];

const getShortClientName = (reel, idx) => {
  const client = (reel?.client || '').trim();
  if (/^red bull/i.test(client)) return 'RED BULL';
  if (/^reliance/i.test(client)) return 'RELIANCE';
  if (/^vishwa vinayak/i.test(client)) return 'VISHWA VINAYAK';
  return (client || reel?.title || `REEL ${idx + 1}`).split(' ')[0];
};

const HeroSection = ({ onExploreWork, onExploreAbout, onPlayReel }) => {
  const { clients: liveClients, overview, projects } = usePortfolioData();
  const sectionRef = useRef(null);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isInView, setIsInView] = useState(true);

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

  const heroReels = useMemo(() => {
    const list = projects || [];
    const prioritized = PREFERRED_HERO_REEL_IDS.map((id) => list.find((p) => p.id === id)).filter(Boolean);
    if (prioritized.length >= 3) return prioritized.slice(0, 3);
    const seen = new Set(prioritized.map((p) => p.id));
    for (const p of list) {
      if (!seen.has(p.id)) {
        prioritized.push(p);
        seen.add(p.id);
      }
      if (prioritized.length >= 3) break;
    }
    return prioritized;
  }, [projects]);

  const activeReel = heroReels[activeReelIdx] || heroReels[0] || null;
  const activeAccent = activeReel?.accentColor || '#38bdf8';

  const clientList = useMemo(
    () =>
      liveClients && liveClients.length > 0
        ? liveClients.map((c) => ({
            name: c.name,
            logo: c.logoUrl || c.logo || '/img/client-logos/adentech.png',
            width: 'w-24 sm:w-28',
            height: 'h-5 sm:h-6',
          }))
        : CLIENTS,
    [liveClients]
  );

  const metrics = useMemo(
    () => [
      { label: 'MASTER CUTS', val: overview?.masterCutsCount || '100+', accent: 'text-cyan-400' },
      { label: 'ORGANIC REACH', val: overview?.monthlyImpressions || '50M+', accent: 'text-sky-300' },
      { label: 'SMM STRATEGY', val: 'FULL-FUNNEL', accent: 'text-emerald-400' },
      { label: 'POST LEAD', val: 'PREMIERE & AE', accent: 'text-amber-400' },
    ],
    [overview?.masterCutsCount, overview?.monthlyImpressions]
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative min-h-screen flex flex-col justify-between px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 pb-4 sm:pb-6 overflow-hidden select-none ${
        isInView ? '' : 'mg-paused'
      }`}
    >
      {/* Pure Radial Atmospheric Radiance (Zero Heavy DOM Blur Filters) */}
      <div
        className="absolute top-[22%] left-[28%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 70%)' }}
      />
      <div
        className="hidden lg:block absolute top-[45%] right-[8%] w-[460px] h-[380px] pointer-events-none transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${activeAccent}14 0%, transparent 70%)`,
        }}
      />

      {/* Main Split Stage: Director Identity (7 cols) + Interactive Cinema Showreel Deck (5 cols) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center pt-1">
        {/* LEFT COLUMN (7 cols): Production Slate, CRT Title, Craft Line & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Production Slate Header Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/90 border border-white/10 text-zinc-300 font-mono text-[9.5px] sm:text-xs tracking-[0.12em] sm:tracking-widest uppercase mb-3.5 max-w-full whitespace-nowrap">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 shrink-0" />
            <span className="text-zinc-400 font-bold shrink-0">{'SLATE //'}</span>
            <span className="text-cyan-300 truncate">SCENE 01 • 24 FPS • 4K DCI</span>
          </div>

          {/* Display Hero Name with Retro CRT Phosphor Sweep (Exact Preserved Scale) */}
          <h1 className="font-syne font-extrabold text-[2.9rem] sm:text-7xl md:text-8xl xl:text-9xl tracking-tight uppercase leading-[0.93] w-fit max-w-full pointer-events-none select-none">
            <span className="hero-name-tv pointer-events-auto inline cursor-default">
              RITIK SONI
            </span>
          </h1>

          {/* Craft Disciplines Strip */}
          <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono text-xs sm:text-[13px] tracking-wider text-zinc-300 select-none">
            <div className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="font-medium tracking-widest uppercase">CONTENT CREATOR</span>
            </div>
            <span className="text-zinc-600">{'//'}</span>
            <div className="inline-flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="font-medium tracking-widest uppercase">VIDEO EDITOR</span>
            </div>
            <span className="text-zinc-600">{'//'}</span>
            <div className="inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-medium tracking-widest uppercase">SOCIAL MEDIA MANAGER</span>
            </div>
          </div>

          {/* Narrative Subtitle (Balanced max-w-2xl prevents 1-word orphan wrap) */}
          <p className="mt-3.5 max-w-2xl text-sm sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed">
            Content Creator &amp; Filmmaker directing high-impact commercial films, creator-led digital narratives, and full-funnel social media campaigns that bridge cinematic emotion with audience hook retention.
          </p>

          {/* Action Row */}
          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={(e) => {
                sound.playLensClick(e.clientX);
                onExploreWork();
              }}
              onMouseEnter={(e) => sound.playHover(e.clientX)}
              data-cursor="EXPLORE"
              className="group relative min-h-[46px] px-7 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-sky-400 text-black font-mono font-bold text-xs tracking-wider uppercase shadow-[0_0_24px_rgba(56,189,248,0.42)] hover:shadow-[0_0_34px_rgba(56,189,248,0.72)] hover:scale-102 active:scale-[0.98] transition-all duration-300 focus:outline-none flex items-center justify-center gap-2.5 w-full sm:w-auto cursor-pointer whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-black/90 shrink-0" />
              <span>EXPLORE SELECTED WORK</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                sound.playLensClick(e.clientX);
                onExploreAbout();
              }}
              onMouseEnter={(e) => sound.playHover(e.clientX)}
              data-cursor="ABOUT"
              className="group min-h-[46px] px-6 rounded-full bg-zinc-950/90 text-zinc-200 font-mono font-semibold text-xs tracking-wider uppercase border border-white/20 hover:border-cyan-400 hover:text-cyan-300 hover:bg-zinc-900/90 active:scale-[0.98] transition-all duration-300 focus:outline-none flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer whitespace-nowrap"
            >
              <span>ABOUT ME</span>
              <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Interactive Multi-Reel Director's Monitor Deck */}
        <div className="lg:col-span-5 w-full">
          <div
            className="border-t-2 pt-3 transition-colors duration-500"
            style={{ borderColor: activeAccent }}
          >
            {/* Interactive Reel Channel Switcher Bar */}
            {heroReels.length > 0 && (
              <div className="flex items-center justify-between gap-2 pb-2.5 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 shrink-0">
                  {heroReels.map((reel, idx) => {
                    const isSelected = idx === activeReelIdx;
                    const c = reel.accentColor || '#38bdf8';
                    const shortBrand = getShortClientName(reel, idx);
                    return (
                      <button
                        key={reel.id}
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          setActiveReelIdx(idx);
                        }}
                        onMouseEnter={() => sound.playHover()}
                        className={`min-h-[34px] px-2.5 py-1 border font-mono text-[10px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'text-white bg-white/[0.08] font-bold'
                            : 'text-zinc-500 border-white/10 hover:text-zinc-200 hover:border-white/25'
                        }`}
                        style={{ borderColor: isSelected ? c : undefined }}
                      >
                        <span className="opacity-60 mr-1">{`0${idx + 1}`}</span>
                        <span>{shortBrand}</span>
                      </button>
                    );
                  })}
                </div>

                <span
                  className="font-mono text-[10px] tracking-widest uppercase font-semibold shrink-0 hidden xs:inline"
                  style={{ color: activeAccent }}
                >
                  {activeReel?.timecode || 'TC 00:00:50:04'}
                </span>
              </div>
            )}

            {/* Main Cinema Viewport Frame */}
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                sound.playGoldenHour(e.clientX);
                if (onPlayReel) onPlayReel(activeReel);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  sound.playGoldenHour();
                  if (onPlayReel) onPlayReel(activeReel);
                }
              }}
              onMouseEnter={(e) => sound.playHover(e.clientX)}
              data-cursor="WATCH REEL"
              className="group relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/15 hover:border-white/30 shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-all duration-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              <div className="relative aspect-video bg-zinc-900 overflow-hidden">
                <img
                  key={activeReel?.previewPoster || 'hero-poster'}
                  src={activeReel?.previewPoster || '/img/projects/red-bull-action-reel.jpg'}
                  alt={activeReel?.title || 'Ritik Soni Showreel'}
                  className="w-full h-full object-cover filter contrast-110 brightness-95 group-hover:scale-[1.03] transition-transform duration-700"
                />

                {/* Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/45 pointer-events-none" />

                {/* Corner Viewfinder Brackets */}
                <span className="hidden sm:block absolute top-3 left-3 w-3 h-3 border-t border-l border-white/35 pointer-events-none" />
                <span className="hidden sm:block absolute top-3 right-3 w-3 h-3 border-t border-r border-white/35 pointer-events-none" />

                {/* Top Meta Strip */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="px-2.5 py-0.5 rounded bg-black/80 border font-mono text-[9px] font-bold tracking-widest uppercase truncate"
                      style={{ color: activeAccent, borderColor: `${activeAccent}55` }}
                    >
                      {activeReel?.badge || 'SHOWREEL MASTER'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/75 border border-white/10 text-zinc-300 font-mono text-[9px] shrink-0">
                      {activeReel?.aspectRatio || '16:9 UHD'}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded bg-black/80 border border-white/10 text-amber-300 font-mono text-[9px] font-bold shrink-0">
                    {activeReel?.duration || '00:50'}
                  </span>
                </div>

                {/* Bottom Unobstructed Showreel Bar + Live Stereo Meter */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-black/80 border border-white/15">
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 truncate">
                      {activeReel?.client || 'DIRECTOR SHOWREEL'} • {activeReel?.year || '2024'}
                    </div>
                    <div className="font-syne font-bold text-xs sm:text-sm text-white truncate">
                      {activeReel?.title || "2024 SHOWREEL // DIRECTOR'S CUT"}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {/* Subtle Animated Stereo Peaks (Zero Filters, GPU scaleY) */}
                    <div className="hidden sm:flex items-end gap-[2px] h-4" aria-hidden="true">
                      {HERO_AUDIO_BARS.map((h, i) => (
                        <span
                          key={i}
                          className="w-[2px] rounded-full mg-stereo-bar"
                          style={{
                            height: `${Math.round(h * 0.16)}px`,
                            backgroundColor: i % 3 === 0 ? activeAccent : '#71717a',
                            animationDelay: `${i * 0.11}s`,
                          }}
                        />
                      ))}
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-black font-mono text-[10px] font-bold uppercase tracking-wider group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: activeAccent }}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>WATCH</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Monitor Sub-Bar */}
            <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-400 px-0.5">
              <span className="truncate">{activeReel?.stats?.deliveryFormat || '4K DCI // PRO-RES MASTER'}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playLensClick();
                  onExploreWork();
                }}
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer shrink-0 focus:outline-none"
              >
                <span>ALL {projects?.length || 16} FILMS</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FULL-WIDTH DOCK: Hairline Credibility Strip + Client Marquee + Scroll Cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto mt-5 sm:mt-6 space-y-4">
        {/* Full-Width 4-Column Hairline Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`py-2.5 sm:py-3 px-2.5 sm:px-4 flex flex-col xl:flex-row xl:items-baseline justify-between gap-0.5 xl:gap-2 ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : 'lg:border-r'} border-white/10 min-w-0`}
            >
              <span className={`font-syne font-extrabold text-sm sm:text-base ${m.accent} shrink-0 leading-tight`}>
                {m.val}
              </span>
              <span className="font-mono text-[8.5px] sm:text-[9.5px] text-zinc-400 uppercase tracking-wider truncate">
                {m.label}
              </span>
            </div>
          ))}
        </div>

        {/* Client Logo Marquee + Discover Trigger */}
        <div className="flex flex-col items-center space-y-3">
          <div className="text-[9.5px] font-mono tracking-[0.22em] text-zinc-500 uppercase flex items-center gap-2">
            <span className="w-6 h-[1px] bg-zinc-800" />
            <span>SELECTED CLIENT COLLABORATIONS</span>
            <span className="w-6 h-[1px] bg-zinc-800" />
          </div>

          <div className="w-full overflow-hidden relative marquee-mask py-0.5">
            <div className="animate-marquee-infinite flex items-center gap-10 sm:gap-14">
              {[...clientList, ...clientList, ...clientList].map((client, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center opacity-70 filter grayscale brightness-0 invert cursor-default select-none pointer-events-none"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className={`${client.height || 'h-5 sm:h-6'} ${client.width} ${client.extra || ''} object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onExploreWork();
            }}
            onMouseEnter={() => sound.playHover()}
            className="group min-h-[40px] px-4 flex items-center gap-2 text-zinc-400 hover:text-cyan-300 transition-colors focus:outline-none cursor-pointer"
            data-cursor="DISCOVER"
          >
            <span className="text-[10.5px] sm:text-xs font-mono tracking-[0.2em] uppercase font-medium">
              DISCOVER PORTFOLIO
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400/80 group-hover:translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default memo(HeroSection);
