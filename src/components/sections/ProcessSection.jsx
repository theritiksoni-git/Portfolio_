import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Lightbulb,
  BookOpen,
  Camera,
  Scissors,
  Sparkles,
  Send,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import sound from '../../utils/SoundEngine';
import { renderProcessMotionGraphic } from './ProcessVisuals';

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'IDEA',
    subtitle: 'Concept, Algorithm Strategy & Audience Psychology',
    icon: Lightbulb,
    accent: '#38bdf8',
    accentRgb: '56, 189, 248',
    details:
      'Every impactful campaign starts with strategic intention. Before opening a timeline or turning on a camera, I dissect the core hook, algorithm positioning, and target audience psychology.',
    deliverable: 'Creative Brief & Content Architecture',
    metrics: ['RETENTION HOOK FRAMEWORK', 'TARGET AUDIENCE PROFILE', 'VIRALITY MATRIX'],
    focalLens: '24MM WIDE',
    telemetry: '0-3S RETENTION BLUEPRINT',
    stageCode: 'PRE-PROD // 01',
  },
  {
    step: '02',
    title: 'STORY',
    subtitle: 'Narrative Architecture & Emotional Pacing',
    icon: BookOpen,
    accent: '#818cf8',
    accentRgb: '129, 140, 248',
    details:
      'Structuring the rise and fall of visual tension. Whether crafting a 30-second high-retention reel or a 4-minute corporate documentary, the story blueprint determines viewer retention.',
    deliverable: 'Storyboard & Script Breakdown',
    metrics: ['SCENE RHYTHM MAP', 'AUDIO-VISUAL STORYBOARD', 'BEAT TIMELINE'],
    focalLens: '35MM T1.4',
    telemetry: '3-ACT TENSION HARMONICS',
    stageCode: 'NARRATIVE // 02',
  },
  {
    step: '03',
    title: 'SHOOT',
    subtitle: 'Cinematography, Lighting & Composition',
    icon: Camera,
    accent: '#fbbf24',
    accentRgb: '251, 191, 36',
    details:
      'Capturing deliberate frames with cinematic lighting ratios, focal length precision, and intentional camera movement that serves the emotional tone of the piece.',
    deliverable: '4K Raw Footage & Camera Logs',
    metrics: ['4K LOG CAPTURE', 'ANAMORPHIC FRAMING', 'DUAL-MIC FOLEY STEMS'],
    focalLens: '50MM ANAMORPHIC',
    telemetry: '4K DCI RAW • 4:1 RATIO',
    stageCode: 'CINEMA // 03',
  },
  {
    step: '04',
    title: 'EDIT',
    subtitle: 'Assembly, Micro-Pacing & Dynamic Flow',
    icon: Scissors,
    accent: '#34d399',
    accentRgb: '52, 211, 153',
    details:
      'The heartbeat of filmmaking. Selecting the exact frame where energy transfers, trimming dead air, building rhythmic momentum, and cutting on motion to create hypnotic flow.',
    deliverable: 'Rough Cut & Director Picture Lock',
    metrics: ['FRAME-ACCURATE PACING', 'J-CUT / L-CUT DIALOGUE', 'SEAMLESS TRANSITIONS'],
    focalLens: '85MM T1.5',
    telemetry: 'FRAME-ACCURATE J/L OVERLAP',
    stageCode: 'EDITORIAL // 04',
  },
  {
    step: '05',
    title: 'REFINE',
    subtitle: 'Color Grading, Sound Design & Motion VFX',
    icon: Sparkles,
    accent: '#f472b6',
    accentRgb: '244, 114, 182',
    details:
      'Elevating the sensory atmosphere. Sculpting deep cinematic contrast curves, applying rich LUTs, and layering multi-track foley sound design, impacts, and kinetic graphic elements.',
    deliverable: 'Master Color Graded & Mixed Stems',
    metrics: ['DAVINCI COLOR SCULPT', 'MULTI-STEM SOUND DESIGN', 'AFTER EFFECTS MOTION'],
    focalLens: '35MM MACRO',
    telemetry: 'DAVINCI DCI-P3 THEATRICAL',
    stageCode: 'FINISHING // 05',
  },
  {
    step: '06',
    title: 'GROW',
    subtitle: 'Multi-Platform Launch, Analytics & Growth',
    icon: Send,
    accent: '#a78bfa',
    accentRgb: '167, 139, 250',
    details:
      'Exporting pristine masters calibrated for YouTube 4K, broadcast, and social vertical algorithms, paired with strategic thumbnail frameworks, hook timing, and analytics diagnostics.',
    deliverable: 'Master Package, Social Schedule & KPI Tracker',
    metrics: ['4K UHD MASTERS', 'VERTICAL 9:16 OPTIMIZATION', 'ALGORITHM DIAGNOSTICS'],
    focalLens: '135MM MASTER',
    telemetry: 'ALGORITHMIC VELOCITY',
    stageCode: 'DISTRIBUTION // 06',
  },
];

const STAGE_TIMECODES = [
  '00:00:12:18',
  '00:01:26:04',
  '00:02:40:12',
  '00:03:54:20',
  '00:04:18:08',
  '00:05:42:16',
];

const ProcessSection = ({ isStandalonePage = true }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [railBounds, setRailBounds] = useState({ top: 20, height: 0 });
  const [isInView, setIsInView] = useState(true);
  const itemRefs = useRef([]);
  const iconRefs = useRef([]);
  const timelineContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const programmaticIdxRef = useRef(null);
  const programmaticTimerRef = useRef(null);
  const activeStep = PROCESS_STEPS[activeStepIndex] || PROCESS_STEPS[0];
  const liveTimecode = STAGE_TIMECODES[activeStepIndex] || STAGE_TIMECODES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToStage = useCallback((idx) => {
    setActiveStepIndex(idx);
    sound.playLensClick();
    if (programmaticTimerRef.current) {
      clearTimeout(programmaticTimerRef.current);
    }
    programmaticIdxRef.current = idx;
    programmaticTimerRef.current = setTimeout(() => {
      programmaticIdxRef.current = null;
      programmaticTimerRef.current = null;
    }, 950);

    const targetEl = iconRefs.current[idx] || itemRefs.current[idx];
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const scanY = window.innerHeight * 0.48;
      const centerAbsY = rect.top + rect.height / 2 + window.scrollY;
      window.scrollTo({ top: Math.max(0, centerAbsY - scanY + 6), behavior: 'smooth' });
    }
  }, []);

  const handleNextStage = useCallback(() => {
    scrollToStage((activeStepIndex + 1) % PROCESS_STEPS.length);
  }, [activeStepIndex, scrollToStage]);

  const handlePrevStage = useCallback(() => {
    scrollToStage((activeStepIndex - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  }, [activeStepIndex, scrollToStage]);

  useEffect(() => {
    const handleScroll = () => {
      const container = timelineContainerRef.current;
      const firstIcon = iconRefs.current[0];
      const lastIcon = iconRefs.current[PROCESS_STEPS.length - 1];
      if (!container || !firstIcon || !lastIcon) return;

      const containerRect = container.getBoundingClientRect();
      const iconOffsets = iconRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - containerRect.top;
      });

      const railTop = iconOffsets[0];
      const railHeight = Math.max(1, iconOffsets[iconOffsets.length - 1] - railTop);
      setRailBounds((prev) =>
        Math.abs(prev.top - railTop) > 1 || Math.abs(prev.height - railHeight) > 1
          ? { top: railTop, height: railHeight }
          : prev
      );

      const scanY = window.innerHeight * 0.48;
      const firstAbsY = containerRect.top + window.scrollY + railTop;
      const beamPx = Math.max(0, Math.min(railHeight, window.scrollY + scanY - firstAbsY));
      setScrollProgress(Math.max(0, Math.min(1, beamPx / railHeight)));

      if (programmaticIdxRef.current !== null) {
        const lockIcon = iconRefs.current[programmaticIdxRef.current];
        if (lockIcon) {
          const lr = lockIcon.getBoundingClientRect();
          const lockCenter = lr.top + lr.height / 2;
          if (Math.abs(lockCenter - scanY) < 42) {
            programmaticIdxRef.current = null;
            if (programmaticTimerRef.current) {
              clearTimeout(programmaticTimerRef.current);
              programmaticTimerRef.current = null;
            }
          } else {
            return;
          }
        }
      }

      let reachedIdx = 0;
      iconOffsets.forEach((offset, idx) => {
        if (beamPx >= offset - railTop - 16) {
          reachedIdx = idx;
        }
      });

      setActiveStepIndex(reachedIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (programmaticTimerRef.current) {
        clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`${isStandalonePage ? 'pt-4 sm:pt-6 pb-16' : 'py-20 sm:py-28'} px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative`}
    >
      {/* Top Minimal Scrub Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3.5 mb-7 sm:mb-12 font-mono text-[11px]">
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pr-6 sm:pr-0 w-full sm:w-auto">
          {PROCESS_STEPS.map((s, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => scrollToStage(idx)}
                onMouseEnter={() => sound.playHover()}
                className={`relative min-h-[38px] sm:min-h-0 py-2 sm:py-0 sm:pb-2 px-1 sm:px-0 transition-colors whitespace-nowrap tracking-wider cursor-pointer shrink-0 ${
                  isActive ? 'text-white font-bold' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span className="mr-1.5 opacity-60">{s.step}</span>
                <span>{s.title}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: s.accent }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <span className="text-zinc-500 tracking-widest hidden sm:inline text-[10px]">
          SCROLL TO SCRUB ↓
        </span>
      </div>

      {/* Main Split: Left Scroll-Driven Editorial Timeline (6 Cols) + Right Interactive Stage (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start relative">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 relative pl-10 sm:pl-12 pb-10 sm:pb-20 lg:pb-48">
          <div ref={timelineContainerRef} className="relative space-y-14 sm:space-y-28 pt-2">
            {/* Exact Icon-to-Icon Vertical Track & Neon Scroll Beam */}
            <div
              className="absolute -left-[26px] sm:-left-[32px] w-px bg-white/10 z-0"
              style={{
                top: `${railBounds.top}px`,
                height: railBounds.height > 0 ? `${railBounds.height}px` : 'calc(100% - 8rem)',
              }}
              aria-hidden="true"
            >
              <div
                className="relative w-full transition-colors duration-300"
                style={{
                  height: `${scrollProgress * 100}%`,
                  background: `linear-gradient(180deg, #38bdf8 0%, ${activeStep.accent} 100%)`,
                  boxShadow: `0 0 12px rgba(${activeStep.accentRgb}, 0.75)`,
                }}
              >
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-white pointer-events-none"
                  style={{
                    boxShadow: `0 0 10px ${activeStep.accent}, 0 0 18px ${activeStep.accent}`,
                  }}
                />
              </div>
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStepIndex;

              return (
                <article
                  key={step.step}
                  ref={(el) => (itemRefs.current[idx] = el)}
                  onClick={() => scrollToStage(idx)}
                  className={`relative cursor-pointer transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                  }`}
                >
                  {isActive && (
                    <div
                      className="absolute -left-6 top-0 w-64 h-44 pointer-events-none transition-opacity duration-700"
                      style={{
                        background: `radial-gradient(circle, rgba(${step.accentRgb}, 0.14) 0%, transparent 72%)`,
                      }}
                    />
                  )}

                  {/* Lens Node Marker */}
                  <div
                    ref={(el) => (iconRefs.current[idx] = el)}
                    className={`absolute -left-10 sm:-left-12 top-1 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all duration-500 bg-[#050608] ${
                      isActive ? 'scale-110' : 'border-white/15'
                    }`}
                    style={{
                      borderColor: isActive ? step.accent : undefined,
                      boxShadow: isActive ? `0 0 20px rgba(${step.accentRgb}, 0.55)` : undefined,
                    }}
                  >
                    <Icon
                      className="w-3.5 h-3.5 transition-colors relative z-10"
                      style={{ color: isActive ? step.accent : '#71717a' }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-zinc-500 mb-2">
                    <span style={{ color: isActive ? step.accent : undefined }}>{step.stageCode}</span>
                    <span>•</span>
                    <span>{step.focalLens}</span>
                  </div>

                  <h2 className="font-syne font-black text-3xl sm:text-4xl text-white tracking-tight leading-none mb-2">
                    {step.title}
                  </h2>
                  <p className="font-mono text-xs font-medium tracking-wide mb-3" style={{ color: step.accent }}>
                    {step.subtitle}
                  </p>

                  <p className="text-zinc-300 text-sm sm:text-[15px] leading-relaxed font-light mb-5">
                    {step.details}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
                    {step.metrics.map((metric) => (
                      <div key={metric} className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                        <CheckCircle2 className="w-3 h-3 shrink-0" style={{ color: step.accent }} />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-zinc-500 text-[10px] tracking-widest">DELIVERABLE</span>
                    <span className="text-white font-semibold" style={{ color: isActive ? step.accent : '#e4e4e7' }}>
                      → {step.deliverable}
                    </span>
                  </div>

                  {/* Mobile-Only Motion Graphic Theater */}
                  {isActive && (
                    <div className={`mt-6 lg:hidden animate-process-fade border-t border-white/10 pt-4 ${isInView ? '' : 'mg-paused'}`}>
                      {renderProcessMotionGraphic(idx, step.accent)}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Flat-Plane Sticky Motion Graphics Theater (Desktop) */}
        <div className={`hidden lg:block lg:col-span-6 lg:sticky lg:top-28 lg:self-start ${isInView ? '' : 'mg-paused'}`}>
          <div className="relative space-y-4 pt-2 pr-4">
            <div
              className="absolute inset-x-4 top-6 h-72 pointer-events-none transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse at center, rgba(${activeStep.accentRgb}, 0.14) 0%, transparent 72%)`,
              }}
            />

            {/* Synchronized Right-Edge Vertical Neon Scroll Rail */}
            <div
              className="absolute right-0 top-10 bottom-10 w-[2px] bg-white/10 rounded-full pointer-events-none overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="w-full rounded-full transition-colors duration-500"
                style={{
                  height: `${Math.max(8, scrollProgress * 100)}%`,
                  background: `linear-gradient(180deg, #38bdf8 0%, ${activeStep.accent} 100%)`,
                  boxShadow: `0 0 14px rgba(${activeStep.accentRgb}, 0.85)`,
                }}
              />
            </div>

            {/* Minimal Top Timecode Bar + Scroll-Linked Neon Scrubber Beam */}
            <div className="relative pb-3 border-b border-white/10 z-10">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-500">
                <span className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: activeStep.accent }}
                  />
                  <span className="text-zinc-300">TC {liveTimecode}</span>
                </span>
                <span style={{ color: activeStep.accent }} className="font-semibold">
                  {activeStep.telemetry}
                </span>
              </div>
              <div
                className="absolute left-0 -bottom-[1px] h-[2px] transition-colors duration-500"
                style={{
                  width: `${Math.max(6, scrollProgress * 100)}%`,
                  background: `linear-gradient(90deg, #38bdf8 0%, ${activeStep.accent} 100%)`,
                  boxShadow: `0 0 12px rgba(${activeStep.accentRgb}, 0.8)`,
                }}
              />
            </div>

            {/* Active Stage Interactive Motion Graphic */}
            <div key={activeStep.step} className="relative z-10 animate-process-fade min-h-[280px] flex items-center">
              {renderProcessMotionGraphic(activeStepIndex, activeStep.accent)}
            </div>

            {/* Minimal Navigation Controls */}
            <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-500 pt-3 border-t border-white/10 relative z-10">
              <button
                type="button"
                onClick={handlePrevStage}
                onMouseEnter={() => sound.playHover()}
                aria-label="Previous Stage"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>PREV</span>
              </button>

              <div className="flex items-center gap-1.5">
                {PROCESS_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => scrollToStage(idx)}
                    aria-label={`Jump to ${s.title}`}
                    className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeStepIndex ? 'w-5' : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                    style={{
                      backgroundColor: idx === activeStepIndex ? s.accent : undefined,
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextStage}
                onMouseEnter={() => sound.playHover()}
                aria-label="Next Stage"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <span>NEXT</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
