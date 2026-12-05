import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Cpu, Search, X, TrendingUp, ArrowUpRight, Sparkles } from 'lucide-react';
import { CORE_SOFTWARE, PRODUCTION_SKILLS } from '../../data/skills';
import sound from '../../utils/SoundEngine';
import usePortfolioData from '../../utils/usePortfolioData';
import { renderBladeVisual, CraftStageVisual } from './SkillsVisuals';

const DISCIPLINE_CATEGORIES = [
  { id: 'all', label: 'ALL' },
  { id: 'post', label: 'POST' },
  { id: 'growth', label: 'GROWTH' },
  { id: 'camera', label: 'CAMERA' },
];

const CATEGORY_GROUPS = {
  post: ['video-editing', 'hook-architecture', 'cinematic-video'],
  growth: ['smm-management', 'growth-analytics', 'short-form-reels', 'content-calendars', 'youtube-content'],
  camera: ['corporate-film', 'storytelling', 'cinematography', 'video-production'],
};

const SHORT_NAMES = {
  'premiere-pro': 'Premiere Pro',
  'after-effects': 'After Effects',
  'smm-growth-suite': 'Social Growth',
};

const SkillsSection = ({ isStandalonePage = false }) => {
  const { skills: liveSkills } = usePortfolioData();
  const softwareList = liveSkills && liveSkills.length > 0 ? liveSkills : CORE_SOFTWARE;

  const [activeSoftwareId, setActiveSoftwareId] = useState(softwareList[0]?.id || CORE_SOFTWARE[0].id);
  const [activeSpecIndex, setActiveSpecIndex] = useState(0);
  const [activeDisciplineFilter, setActiveDisciplineFilter] = useState('all');
  const [activeCraftId, setActiveCraftId] = useState(PRODUCTION_SKILLS[0]?.id || 'smm-management');
  const [searchQuery, setSearchQuery] = useState('');
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);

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

  const categoryCounts = useMemo(() => ({
    all: PRODUCTION_SKILLS.length,
    post: PRODUCTION_SKILLS.filter((s) => CATEGORY_GROUPS.post.includes(s.id)).length,
    growth: PRODUCTION_SKILLS.filter((s) => CATEGORY_GROUPS.growth.includes(s.id)).length,
    camera: PRODUCTION_SKILLS.filter((s) => CATEGORY_GROUPS.camera.includes(s.id)).length,
  }), []);

  const filteredDisciplines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTION_SKILLS.filter((skill) => {
      if (activeDisciplineFilter !== 'all') {
        const group = CATEGORY_GROUPS[activeDisciplineFilter] || [];
        if (!group.includes(skill.id)) return false;
      }
      if (query) {
        const haystack = `${skill.name} ${skill.description} ${skill.category} ${skill.highlight} ${skill.tag}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [activeDisciplineFilter, searchQuery]);

  const activeCraft =
    filteredDisciplines.find((s) => s.id === activeCraftId) ||
    filteredDisciplines[0] ||
    null;

  const handleSoftwareSelect = (id) => {
    if (activeSoftwareId !== id) {
      sound.playLensClick();
      setActiveSoftwareId(id);
      setActiveSpecIndex(0);
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 select-none ${
        isStandalonePage ? 'pt-3 pb-6' : 'py-16 md:py-20'
      } ${isInView ? '' : 'mg-paused'}`}
    >
      {/* Compact Balanced Header */}
      <div className="mb-8 pb-6 border-b border-white/10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-[10.5px] tracking-widest uppercase mb-2.5">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>{'SCENE 05 // STUDIO WORKSTATIONS & CRAFT'}</span>
        </div>

        <h1 className="font-syne font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase leading-[1.04]">
          TOOLS{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-blue-400">
            &amp; CRAFT
          </span>
        </h1>

        <p className="mt-2.5 text-sm text-zinc-400 max-w-xl font-light leading-relaxed">
          Select a production blade to inspect live editing workflows, or explore any craft discipline below.
        </p>
      </div>

      {/* SECTION 1: COMPACT EXPANDABLE 3-BLADE STUDIO */}
      <div className="mb-16">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-zinc-500 mb-3">
          <span>{'01 // INTERACTIVE STUDIO BLADES'}</span>
          <span className="hidden sm:inline text-cyan-400">SELECT BLADE TO EXPAND →</span>
        </div>

        <div className="flex flex-col lg:flex-row border-y border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {softwareList.map((sw, idx) => {
            const isActive = activeSoftwareId === sw.id;
            const accent = sw.accentColor || '#38bdf8';
            const badgeShort = sw.id === 'premiere-pro' ? 'Pr' : sw.id === 'after-effects' ? 'Ae' : null;
            const shortTitle = SHORT_NAMES[sw.id] || sw.name;
            const specs = sw.specializations || [];

            return (
              <div
                key={sw.id}
                onClick={isActive ? undefined : () => handleSoftwareSelect(sw.id)}
                role={isActive ? 'region' : 'button'}
                tabIndex={isActive ? undefined : 0}
                aria-label={isActive ? sw.name : `Inspect ${sw.name}`}
                aria-expanded={isActive}
                onKeyDown={isActive ? undefined : (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSoftwareSelect(sw.id);
                  }
                }}
                onMouseEnter={() => sound.playHover()}
                className={`relative overflow-hidden transition-[flex-grow,background-color,opacity] duration-500 ease-out cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400/70 ${
                  isActive
                    ? 'lg:flex-[2.5] p-5 sm:p-6 bg-white/[0.025]'
                    : 'lg:flex-[0.85] p-4 sm:p-5 hover:bg-white/[0.015] opacity-70 hover:opacity-100'
                }`}
              >
                {/* Top Active Accent Laser Edge */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 0 12px ${accent}`,
                  }}
                />

                {isActive && (
                  <div
                    className="absolute -right-8 -top-8 w-64 h-64 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
                    }}
                  />
                )}

                {isActive ? (
                  <div key={sw.id} className="space-y-4 animate-fadeIn relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center font-syne font-black text-sm border"
                          style={{
                            backgroundColor: `${accent}18`,
                            borderColor: `${accent}60`,
                            color: accent,
                          }}
                        >
                          {badgeShort || <TrendingUp className="w-4 h-4" />}
                        </span>
                        <div>
                          <span className="block font-mono text-[9px] tracking-widest uppercase" style={{ color: accent }}>
                            {`0${idx + 1} // ${sw.badge || sw.category}`}
                          </span>
                          <h2 className="font-syne font-black text-xl sm:text-2xl text-white tracking-tight leading-snug">
                            {sw.name}
                          </h2>
                        </div>
                      </div>
                      <span className="hidden sm:inline-block font-mono text-[9.5px] text-zinc-400 uppercase tracking-widest shrink-0">
                        {sw.level}
                      </span>
                    </div>

                    <div className="border-y border-white/10 py-1.5">
                      {renderBladeVisual(sw, activeSpecIndex)}
                    </div>

                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light max-w-xl">
                      {sw.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {specs.map((spec, sIdx) => {
                        const isChipActive = activeSpecIndex === sIdx;
                        return (
                          <button
                            key={spec}
                            type="button"
                            aria-pressed={isChipActive}
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playClick();
                              setActiveSpecIndex(sIdx);
                            }}
                            onMouseEnter={() => setActiveSpecIndex(sIdx)}
                            className={`min-h-[36px] sm:min-h-0 px-2.5 py-1.5 sm:py-1 border font-mono text-[10px] transition-colors cursor-pointer text-left ${
                              isChipActive
                                ? 'text-white bg-white/[0.08]'
                                : 'text-zinc-400 border-white/10 hover:text-zinc-200 hover:border-white/25'
                            }`}
                            style={{ borderColor: isChipActive ? accent : undefined }}
                          >
                            {spec}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="h-full min-h-[82px] lg:min-h-[300px] flex lg:flex-col justify-between items-center lg:items-start gap-4 relative z-10">
                    <div className="flex lg:flex-col items-center lg:items-start gap-3">
                      <span className="w-8 h-8 shrink-0 rounded-xl flex items-center justify-center font-syne font-black text-xs border border-white/15 text-zinc-400">
                        {badgeShort || <TrendingUp className="w-3.5 h-3.5" />}
                      </span>
                      <div>
                        <span className="block font-mono text-[9px] tracking-widest uppercase text-zinc-500">
                          {`0${idx + 1} // ${sw.badge || 'STACK'}`}
                        </span>
                        <span className="font-syne font-bold text-base sm:text-lg text-zinc-200 block mt-0.5 leading-snug">
                          {shortTitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[9.5px] tracking-widest uppercase shrink-0" style={{ color: accent }}>
                      <span>INSPECT</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: INTERACTIVE CRAFT INDEX + 12 UNIQUE VISUAL STAGES */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 mb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-cyan-400 block mb-1">
              {`02 // CRAFT STUDIO (${filteredDisciplines.length} DISCIPLINES)`}
            </span>
            <h2 className="font-syne font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Filmmaking &amp; Growth Craft
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] whitespace-nowrap">
              {DISCIPLINE_CATEGORIES.map((cat) => {
                const isCat = activeDisciplineFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      sound.playLensClick();
                      setActiveDisciplineFilter(cat.id);
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className={`min-h-[38px] sm:min-h-0 py-1.5 sm:py-0 transition-colors cursor-pointer focus:outline-none ${
                      isCat ? 'text-cyan-300 font-bold' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {cat.label} <span className="text-zinc-600">{categoryCounts[cat.id] ?? 0}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter crafts..."
                className="w-full sm:w-44 pl-5 pr-5 py-1 bg-transparent border-b border-white/15 focus:border-cyan-400 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSearchQuery('');
                  }}
                  aria-label="Clear Search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredDisciplines.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Interactive Scannable Craft Index + Mobile Inline Preview */}
            <div className="lg:col-span-5 divide-y divide-white/[0.07] border-y border-white/10">
              {filteredDisciplines.map((skill, idx) => {
                const isSel = activeCraft?.id === skill.id;
                return (
                  <div key={skill.id}>
                    <button
                      type="button"
                      onMouseEnter={() => {
                        sound.playHover();
                        setActiveCraftId(skill.id);
                      }}
                      onClick={() => {
                        sound.playClick();
                        setActiveCraftId(skill.id);
                      }}
                      className={`w-full py-3 px-2.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer focus:outline-none ${
                        isSel ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-[10px] shrink-0 transition-colors ${
                            isSel ? 'text-cyan-400 font-bold' : 'text-zinc-600'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-syne font-bold text-sm sm:text-base truncate transition-colors ${
                            isSel ? 'text-white' : 'text-zinc-400'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </div>
                      <span className={`font-mono text-[9px] tracking-widest uppercase shrink-0 ${isSel ? 'text-cyan-300' : 'text-zinc-600'}`}>
                        {skill.tag}
                      </span>
                    </button>

                    {isSel && (
                      <div className="lg:hidden px-2.5 pb-4 pt-2 space-y-2.5 animate-fadeIn">
                        <CraftStageVisual skill={skill} compact={true} />
                        <p className="text-xs text-zinc-300 font-light leading-relaxed">
                          {skill.description}
                        </p>
                        <div className="font-mono text-[10px] text-cyan-300">
                          {`FOCUS: ${skill.highlight}`}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Visual Craft Canvas (7 Cols) */}
            {activeCraft && (
              <div key={activeCraft.id} className="hidden lg:block lg:col-span-7 space-y-5 lg:sticky lg:top-28 animate-fadeIn">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-zinc-500 border-b border-white/10 pb-2.5">
                  <span className="inline-flex items-center gap-2 text-cyan-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{`${activeCraft.category} // ${activeCraft.tag}`}</span>
                  </span>
                  <span className="text-white font-semibold">{activeCraft.highlight}</span>
                </div>

                <div className="py-1">
                  <CraftStageVisual skill={activeCraft} />
                </div>

                <div className="space-y-2.5 border-t border-white/10 pt-4">
                  <h3 className="font-syne font-black text-3xl text-white tracking-tight">
                    {activeCraft.name}
                  </h3>
                  <p className="text-zinc-300 text-sm leading-relaxed font-light max-w-xl">
                    {activeCraft.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="py-12 text-center border-y border-white/10">
            <p className="font-mono text-sm text-zinc-400">
              No crafts found matching &quot;{searchQuery}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setSearchQuery('');
              }}
              className="mt-3 font-mono text-xs text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
