import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Layers,
  Grid,
  Aperture,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  Video,
} from 'lucide-react';
import { EXPERIENCES, TIMELINE_TRACKS, TIMELINE_SPAN } from '../../data/experience';
import sound from '../../utils/SoundEngine';
import useNetworkQuality from '../../utils/useNetworkQuality';
import usePortfolioData from '../../utils/usePortfolioData';
import { ToolIcon } from '../common/ProjectCardBadges';

const TRACK_COLORS = {
  V2: '#38bdf8',
  V1: '#818cf8',
  A1: '#34d399',
};

const ExperienceSection = () => {
  const { experience: liveExperiences } = usePortfolioData();
  const experiences =
    liveExperiences && liveExperiences.length > 0 ? liveExperiences : EXPERIENCES;

  const [selectedExpId, setSelectedExpId] = useState(
    experiences[0]?.id || EXPERIENCES[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResponsibilities, setShowResponsibilities] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isCutting, setIsCutting] = useState(false);
  const [lutMode, setLutMode] = useState('graded'); // 'graded' | 'log'
  const [showGuides, setShowGuides] = useState(false);

  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const timelineTrackRef = useRef(null);
  const isDraggingRef = useRef(false);
  const tcRef = useRef(null);
  const [isInView, setIsInView] = useState(true);

  const { videoPreload } = useNetworkQuality();

  // Keep selectedExpId valid if admin mutates experience items
  useEffect(() => {
    if (!experiences.some((e) => e.id === selectedExpId) && experiences[0]) {
      setSelectedExpId(experiences[0].id);
    }
  }, [experiences, selectedExpId]);

  const selectedExperience =
    experiences.find((e) => e.id === selectedExpId) || experiences[0] || EXPERIENCES[0];
  const currentIndex = experiences.findIndex((e) => e.id === selectedExperience.id);

  const [playheadPercent, setPlayheadPercent] = useState(() => {
    const start = selectedExperience.trackStartPercent ?? 0;
    const width = selectedExperience.trackWidthPercent ?? 20;
    return start + width / 2;
  });

  const getActiveExperienceAtPercent = useCallback(
    (percent) => {
      const matching = experiences.filter(
        (exp) =>
          percent >= (exp.trackStartPercent ?? 0) &&
          percent <= (exp.trackStartPercent ?? 0) + (exp.trackWidthPercent ?? 20)
      );
      if (matching.length === 0) return null;
      const trackOrder = { V2: 3, V1: 2, A1: 1 };
      matching.sort((a, b) => (trackOrder[b.track] || 0) - (trackOrder[a.track] || 0));
      return matching[0];
    },
    [experiences]
  );

  const triggerCut = useCallback(() => {
    setIsCutting(true);
    const t = setTimeout(() => setIsCutting(false), 240);
    return () => clearTimeout(t);
  }, []);

  // Viewport observer: pause playback/animations smoothly when scrolled off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting && isPlaying) {
          setIsPlaying(false);
        }
      },
      { rootMargin: '100px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlaying]);

  // Direct DOM frame counter when playing (0 extra React re-renders!)
  useEffect(() => {
    const prefix = (selectedExperience.timecode || '00:23:00:14').slice(0, 9);
    if (tcRef.current) {
      tcRef.current.textContent = selectedExperience.timecode || `${prefix}14`;
    }
    if (!isPlaying) return undefined;
    let tick = 14;
    const interval = setInterval(() => {
      if (document.hidden || !tcRef.current) return;
      tick = (tick + 1) % 24;
      tcRef.current.textContent = `${prefix}${String(tick).padStart(2, '0')}`;
    }, 1000 / 12);
    return () => clearInterval(interval);
  }, [isPlaying, selectedExperience.timecode]);

  // Sync HTML5 video play/pause
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
    }
  }, [isPlaying, selectedExpId]);

  const handleSelectExperience = useCallback(
    (expId) => {
      if (expId !== selectedExpId) {
        triggerCut();
      }
      sound.playLensClick();
      setSelectedExpId(expId);
      const target = experiences.find((e) => e.id === expId);
      if (target) {
        setPlayheadPercent(
          (target.trackStartPercent ?? 0) + (target.trackWidthPercent ?? 20) / 2
        );
      }
    },
    [experiences, selectedExpId, triggerCut]
  );

  const handleNext = useCallback(() => {
    sound.playClick();
    triggerCut();
    const nextExp = experiences[(currentIndex + 1) % experiences.length];
    if (nextExp) {
      setSelectedExpId(nextExp.id);
      setPlayheadPercent(
        (nextExp.trackStartPercent ?? 0) + (nextExp.trackWidthPercent ?? 20) / 2
      );
    }
  }, [currentIndex, experiences, triggerCut]);

  const handlePrev = useCallback(() => {
    sound.playClick();
    triggerCut();
    const prevExp = experiences[(currentIndex - 1 + experiences.length) % experiences.length];
    if (prevExp) {
      setSelectedExpId(prevExp.id);
      setPlayheadPercent(
        (prevExp.trackStartPercent ?? 0) + (prevExp.trackWidthPercent ?? 20) / 2
      );
    }
  }, [currentIndex, experiences, triggerCut]);

  const togglePlay = useCallback(() => {
    sound.playLensClick();
    setIsPlaying((prev) => !prev);
  }, []);

  // Keyboard J / K / L and Arrow navigation when focused/active inside page
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'j' || e.key === 'J') {
        handlePrev();
      } else if (e.key === 'l' || e.key === 'L') {
        handleNext();
      } else if (e.key === 'k' || e.key === 'K') {
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, togglePlay]);

  // Sequence playhead advancement when playing
  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setPlayheadPercent((prev) => {
        const next = prev + 0.7 > 98 ? 2 : prev + 0.7;
        const activeExp = getActiveExperienceAtPercent(next);
        if (activeExp && activeExp.id !== selectedExpId) {
          setSelectedExpId(activeExp.id);
          triggerCut();
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [isPlaying, selectedExpId, getActiveExperienceAtPercent, triggerCut]);

  const updatePlayheadFromClientX = useCallback(
    (clientX) => {
      if (!timelineTrackRef.current) return;
      const rect = timelineTrackRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percent = Math.max(1, Math.min(99, (x / rect.width) * 100));
      setPlayheadPercent(percent);
      const activeExp = getActiveExperienceAtPercent(percent);
      if (activeExp && activeExp.id !== selectedExpId) {
        setSelectedExpId(activeExp.id);
      }
    },
    [getActiveExperienceAtPercent, selectedExpId]
  );

  const handlePointerDownTrack = (e) => {
    isDraggingRef.current = true;
    sound.playLensClick();
    updatePlayheadFromClientX(e.clientX);

    const onMove = (ev) => {
      if (isDraggingRef.current) updatePlayheadFromClientX(ev.clientX);
    };
    const onUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const accent = selectedExperience.accentColor || '#38bdf8';
  const highlights =
    selectedExperience.highlights && selectedExperience.highlights.length > 0
      ? selectedExperience.highlights
      : selectedExperience.points || [];
  const responsibilities = selectedExperience.responsibilities || [];
  const currentYear = Math.floor(
    TIMELINE_SPAN.startYear +
      (playheadPercent / 100) * (TIMELINE_SPAN.endYear - TIMELINE_SPAN.startYear)
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`relative scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 ${
        isInView ? '' : 'mg-paused'
      }`}
    >
      {/* Unified Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <span className="font-mono text-[10px] tracking-widest uppercase text-cyan-400 flex items-center gap-1.5 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>{'03 // PRODUCTION TENURES & NLE SUITE'}</span>
          </span>
          <h2 className="font-syne font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
            Career &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">
              Timeline
            </span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 max-w-xl font-light">
            Scrub the multi-track editorial timeline or tap any brand tenure to inspect commercial reels, metrics, and deliverables.
          </p>
        </div>

        {/* Transport & J-K-L Quick Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 border border-white/15 bg-zinc-950/90 rounded-full p-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous milestone"
              title="Previous Milestone (J)"
              className="min-h-[34px] min-w-[34px] px-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              title="Play / Pause Reel & Timeline (K)"
              className={`min-h-[34px] px-4 rounded-full font-mono text-[10.5px] font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                isPlaying
                  ? 'bg-amber-400 text-black'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-black'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 fill-current" />
                  <span>PAUSE</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>PLAY REEL</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next milestone"
              title="Next Milestone (L)"
              className="min-h-[34px] min-w-[34px] px-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-2 font-mono text-[10px] text-zinc-500">
            <span className="text-cyan-400 font-bold">J / K / L</span>
            <span>TRANSPORT</span>
            <span className="text-zinc-700">•</span>
            <span ref={tcRef} className="text-zinc-300 font-semibold">
              {selectedExperience.timecode}
            </span>
          </div>
        </div>
      </div>

      {/* Tenure Selector Strip (Sleek Horizontal Scrubber Tabs for Mobile & Quick Jump) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pr-6 sm:pr-0 pb-1">
        {experiences.map((exp, idx) => {
          const isActive = exp.id === selectedExpId;
          const expAccent = exp.accentColor || '#38bdf8';
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => handleSelectExperience(exp.id)}
              onMouseEnter={() => sound.playHover()}
              className={`min-h-[40px] px-3.5 py-2 rounded-full font-mono text-[11px] flex items-center gap-2 shrink-0 whitespace-nowrap border transition-all cursor-pointer ${
                isActive
                  ? 'bg-white/[0.08] text-white font-bold'
                  : 'bg-transparent border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/25'
              }`}
              style={{
                borderColor: isActive ? expAccent : undefined,
              }}
            >
              <span className="text-[9.5px] opacity-65">{`0${idx + 1}`}</span>
              <span>{exp.shortLabel || exp.company}</span>
              <span className="text-[9px] text-zinc-500 hidden sm:inline">{exp.timelinePosition}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workstation: Program Monitor (6 cols) + Milestone Dossier (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN (6 cols): Program Monitor Screen + Hairline 3-Metric Telemetry */}
        <div className="lg:col-span-6 space-y-4">
          <div className="border-t-2 pt-3 space-y-3" style={{ borderColor: accent }}>
            {/* Monitor Control Strip */}
            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isPlaying ? 'bg-red-500 animate-ping' : 'bg-cyan-400'
                  }`}
                />
                <span className="text-zinc-300 font-semibold truncate">
                  {selectedExperience.cam1Label || 'PROGRAM MONITOR'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setLutMode((prev) => (prev === 'graded' ? 'log' : 'graded'));
                  }}
                  className={`min-h-[30px] px-2.5 py-1 rounded border flex items-center gap-1 transition-colors cursor-pointer ${
                    lutMode === 'graded'
                      ? 'bg-cyan-950/50 border-cyan-500/40 text-cyan-300'
                      : 'bg-zinc-900 border-amber-500/40 text-amber-300'
                  }`}
                  title={`Toggle Color Space (${selectedExperience.lutName || 'LUT'})`}
                >
                  <Aperture className="w-2.5 h-2.5" />
                  <span className="font-bold">{lutMode === 'graded' ? 'REC.709' : 'LOG-C'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setShowGuides((prev) => !prev);
                  }}
                  className={`hidden sm:inline-flex min-h-[30px] px-2 py-1 rounded border items-center gap-1 transition-colors cursor-pointer ${
                    showGuides
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-zinc-900/70 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                  title="Toggle 3x3 Framing Guides"
                >
                  <Grid className="w-2.5 h-2.5" />
                  <span>GRID</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setIsVideoMuted((prev) => !prev);
                  }}
                  className={`min-h-[30px] px-2.5 py-1 rounded border flex items-center gap-1 font-bold transition-colors cursor-pointer ${
                    !isVideoMuted
                      ? 'bg-emerald-950/70 border-emerald-400 text-emerald-300'
                      : 'bg-zinc-900/70 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                  title={isVideoMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isVideoMuted ? (
                    <VolumeX className="w-2.5 h-2.5" />
                  ) : (
                    <Volume2 className="w-2.5 h-2.5 text-emerald-400" />
                  )}
                  <span>{isVideoMuted ? 'MUTE' : 'AUDIO'}</span>
                </button>
              </div>
            </div>

            {/* Video Program Window */}
            <div
              onClick={togglePlay}
              className="relative rounded-xl overflow-hidden border border-white/15 bg-black aspect-video group cursor-pointer select-none"
              title={isPlaying ? 'Click to pause' : 'Click to play'}
            >
              <video
                ref={videoRef}
                key={`${selectedExperience.id}-cam1`}
                src={selectedExperience.videoUrl}
                poster={selectedExperience.previewImage}
                autoPlay={isPlaying}
                loop
                muted={isVideoMuted}
                playsInline
                preload={isPlaying ? 'auto' : videoPreload}
                className={`w-full h-full object-cover object-center transition-all duration-300 ${
                  lutMode === 'log' ? 'lut-raw-log' : 'lut-graded-rec709'
                }`}
              />

              {showGuides && <div className="footage-safe-grid" />}
              {isCutting && <div className="edit-shutter-flash" />}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none">
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-950/90 border border-cyan-400/50 text-white font-mono text-[10px] font-bold tracking-widest group-hover:scale-105 transition-transform">
                    <Play className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                    <span>PLAY REEL</span>
                  </div>
                </div>
              )}

              {/* Top Overlay Tags */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                <span
                  className="px-2 py-0.5 rounded font-mono text-[8.5px] font-bold uppercase tracking-wider bg-black/75 border"
                  style={{ color: accent, borderColor: `${accent}66` }}
                >
                  {selectedExperience.badge}
                </span>

                {selectedExperience.logoImage ? (
                  <div className="px-2 py-1 rounded bg-black/75 border border-white/15 flex items-center justify-center">
                    <img
                      src={selectedExperience.logoImage}
                      alt={selectedExperience.company}
                      loading="lazy"
                      className="h-3.5 sm:h-4 w-auto object-contain max-w-[84px]"
                    />
                  </div>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-black/75 border border-emerald-500/30 font-mono text-[8.5px] text-emerald-400 font-bold">
                    {"DIRECTOR'S CUT"}
                  </span>
                )}
              </div>

              {/* Bottom Viewfinder Lower-Third */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-black/80 border border-white/10 font-mono text-[9.5px] pointer-events-none">
                <span className="text-white font-semibold truncate">
                  {`@${selectedExperience.shortLabel || selectedExperience.company}`}
                </span>
                <span className="text-cyan-400 shrink-0 hidden xs:inline">
                  {selectedExperience.lutName || 'REC.709'}
                </span>
              </div>
            </div>
          </div>

          {/* Clean Hairline Impact Metrics Strip (Zero Cluttered Boxes) */}
          <div className="grid grid-cols-3 border-y border-white/10 divide-x divide-white/10">
            {(selectedExperience.impactMetrics || []).slice(0, 3).map((metric, idx) => {
              const val = String(metric.value || '');
              const sizeClass =
                val.length > 8
                  ? 'text-[11px] sm:text-sm'
                  : val.length > 5
                  ? 'text-xs sm:text-base'
                  : 'text-sm sm:text-lg';
              return (
                <div key={idx} className="py-3 px-1.5 sm:px-3 text-center min-w-0">
                  <div
                    className={`font-syne font-extrabold leading-tight break-words ${sizeClass}`}
                    style={{ color: idx === 0 ? accent : '#f4f4f5' }}
                    title={val}
                  >
                    {val}
                  </div>
                  <div className="font-mono text-[8px] sm:text-[9.5px] text-zinc-400 uppercase tracking-wider mt-0.5 leading-tight">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (6 cols): Editorial Milestone Dossier */}
        <div className="lg:col-span-6 space-y-5">
          {/* Tenure Heading */}
          <div className="pb-4 border-b border-white/10 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
              <span style={{ color: accent }} className="font-bold flex items-center gap-1.5">
                <Video className="w-3 h-3" />
                {`TRACK ${selectedExperience.track || 'V1'} // ${selectedExperience.timelinePosition}`}
              </span>
              <span className="text-zinc-400">
                {selectedExperience.durationLabel || selectedExperience.period}
              </span>
            </div>

            <h3 className="font-syne font-bold text-xl sm:text-2xl text-white leading-snug">
              {selectedExperience.role}
            </h3>
            <div className="font-mono text-xs text-cyan-300 font-semibold">
              {selectedExperience.company}
            </div>
          </div>

          {/* Core Mission Quote */}
          <p className="text-zinc-300 text-sm sm:text-[15px] font-light leading-relaxed pl-3.5 border-l-2" style={{ borderColor: accent }}>
            {selectedExperience.coreMission || selectedExperience.summary}
          </p>

          {/* Key Deliverables & Highlights (Always Readable) */}
          {highlights.length > 0 && (
            <div className="space-y-2">
              <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                KEY HIGHLIGHTS
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-zinc-300 font-light">
                {highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono text-xs font-bold shrink-0 mt-0.5" style={{ color: accent }}>
                      —
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Optional Full Responsibilities Expander */}
          {responsibilities.length > 0 && (
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowResponsibilities((prev) => !prev);
                }}
                className="min-h-[36px] inline-flex items-center gap-1.5 font-mono text-[10.5px] text-cyan-400 hover:text-cyan-300 uppercase tracking-wider cursor-pointer"
              >
                <span>{showResponsibilities ? 'HIDE RESPONSIBILITIES LOG' : `VIEW FULL RESPONSIBILITIES (${responsibilities.length})`}</span>
                {showResponsibilities ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {showResponsibilities && (
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-400 font-light animate-fadeIn">
                  {responsibilities.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-cyan-400 shrink-0">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Production Tools Stack */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[9.5px] text-zinc-500 uppercase tracking-widest">
                STACK:
              </span>
              <div className="flex items-center gap-1.5">
                {(selectedExperience.toolsUsed || ['Premiere Pro', 'After Effects']).map((tool) => (
                  <ToolIcon key={tool} tool={tool} />
                ))}
              </div>
            </div>

            <span className="font-mono text-[10px] text-zinc-500 uppercase">
              {selectedExperience.editPace || '24 FPS MASTER'}
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Sleek Hairline Multi-Track NLE Sequence Scrubber (Clean & Spacious on lg+) */}
      <div className="hidden lg:block pt-4 border-t border-white/10 select-none">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-3">
          <div className="flex items-center gap-4">
            <span className="text-zinc-300 uppercase tracking-widest font-semibold">
              {'NLE MULTI-TRACK SCRUBBER'}
            </span>
            <span className="text-cyan-400 font-bold">{`ACTIVE YEAR: ${currentYear}`}</span>
          </div>
          <div className="flex items-center gap-3">
            {TIMELINE_TRACKS.map((t) => (
              <span key={t.id} className="inline-flex items-center gap-1.5 text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t.color }} />
                <span>{t.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-stretch border-y border-white/10 bg-zinc-950/60">
          {/* Left Track Rail Labels */}
          <div className="w-20 shrink-0 divide-y divide-white/[0.08] border-r border-white/10 font-mono text-[10px]">
            <div className="h-7 px-2.5 flex items-center text-zinc-500">TIME</div>
            {TIMELINE_TRACKS.map((t) => {
              const active = selectedExperience.track === t.id;
              return (
                <div
                  key={t.id}
                  className="h-12 px-2.5 flex items-center justify-between"
                  style={{ color: active ? t.color : '#71717a' }}
                >
                  <span className="font-bold">{t.id}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: t.color }} />}
                </div>
              );
            })}
          </div>

          {/* Interactive Track Lanes */}
          <div
            ref={timelineTrackRef}
            onPointerDown={handlePointerDownTrack}
            className="relative flex-1 cursor-ew-resize divide-y divide-white/[0.06]"
          >
            {/* Ruby Laser Playhead */}
            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none transition-all duration-75"
              style={{ left: `${playheadPercent}%` }}
            >
              <div className="w-[2px] h-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
              <div className="nle-playhead-cap" />
            </div>

            {/* Ruler Lane */}
            <div className="relative h-7 bg-black/40">
              {TIMELINE_SPAN.ticks.map((tick) => (
                <div
                  key={tick.year}
                  className="absolute top-0 bottom-0 flex items-center pl-1.5 border-l border-white/15 font-mono text-[9.5px] text-zinc-400 pointer-events-none"
                  style={{ left: `${tick.position}%` }}
                >
                  {tick.label}
                </div>
              ))}
            </div>

            {/* Track Lanes V2, V1, A1 */}
            {['V2', 'V1', 'A1'].map((trackKey) => (
              <div key={trackKey} className="relative h-12">
                {experiences
                  .filter((e) => e.track === trackKey)
                  .map((exp) => {
                    const isSelected = exp.id === selectedExpId;
                    const c = TRACK_COLORS[trackKey] || '#38bdf8';
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectExperience(exp.id);
                        }}
                        title={`${exp.company} — ${exp.role} (${exp.durationLabel})`}
                        className={`absolute top-1.5 bottom-1.5 rounded-md px-2.5 flex items-center justify-between gap-2 border text-left transition-all cursor-pointer overflow-hidden ${
                          isSelected
                            ? 'bg-white/[0.1] text-white z-10'
                            : 'bg-zinc-900/80 border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/25'
                        }`}
                        style={{
                          left: `${exp.trackStartPercent}%`,
                          width: `${exp.trackWidthPercent}%`,
                          borderColor: isSelected ? c : undefined,
                          boxShadow: isSelected ? `0 0 14px ${c}30` : undefined,
                        }}
                      >
                        <span className="font-syne font-bold text-[11px] truncate">
                          {exp.shortLabel || exp.company}
                        </span>
                        <span className="font-mono text-[9px] shrink-0 opacity-75">
                          {exp.durationLabel}
                        </span>
                      </button>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(ExperienceSection);
