import React, { useState, useMemo, useEffect, useRef, memo } from 'react';
import { Play, Film, Clock, ArrowUpRight, Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../../data/projects';
import sound from '../../utils/SoundEngine';
import usePortfolioData from '../../utils/usePortfolioData';
import { ClientLogoBadge, ToolIcon } from '../common/ProjectCardBadges';

const DISPLAY_LIMIT = 3;

export const ProjectCard = memo(({ project, onSelect }) => {
  const accent = project.accentColor || '#38bdf8';

  return (
    <article
      onClick={(e) => {
        sound.playGoldenHour(e.clientX);
        onSelect(project);
      }}
      onMouseEnter={(e) => sound.playHover(e.clientX)}
      data-cursor="PLAY"
      className="group relative rounded-2xl overflow-hidden bg-zinc-950/90 border border-white/10 hover:border-cyan-500/45 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-0.5 shadow-lg hover:shadow-[0_14px_34px_rgba(0,0,0,0.75)]"
    >
      {/* Top Color Accent Hairline */}
      <div
        className="h-[2px] w-full opacity-55 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: accent }}
      />

      {/* Widescreen Poster Viewport */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
        <img
          src={project.previewPoster}
          alt={project.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/img/projects/adentech-lineup-master.jpg';
          }}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-105 brightness-95 group-hover:brightness-105"
          loading="lazy"
          decoding="async"
        />

        {/* Atmospheric Bottom Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-black/15 to-black/35 pointer-events-none" />

        {/* Top Left: Client Brand Mark */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <ClientLogoBadge client={project.client} />
        </div>

        {/* Top Right: Duration Badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 h-6 px-2.5 rounded-full bg-black/80 border border-white/15 text-zinc-200 font-mono text-[9.5px]">
          <Clock className="w-2.5 h-2.5 text-cyan-400" />
          <span>{project.duration}</span>
        </div>

        {/* Bottom-Right Subtle Play Action (Leaves Poster Focal Point Unobstructed) */}
        <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-white/15 group-hover:bg-cyan-500 group-hover:border-cyan-400 text-cyan-300 group-hover:text-black font-mono text-[9px] font-bold tracking-wider uppercase transition-all duration-300">
          <Play className="w-2.5 h-2.5 fill-current" />
          <span>PLAY</span>
        </div>

        {/* Bottom-Left Format Spec */}
        <div className="absolute bottom-2.5 left-2.5 z-10 font-mono text-[9px] text-zinc-300 bg-black/80 px-2 py-0.5 rounded border border-white/10">
          {project.aspectRatio || '16:9'}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-widest uppercase mb-1">
            <span className="text-cyan-400 truncate">{project.role}</span>
            <span className="text-zinc-500 shrink-0">{project.year}</span>
          </div>

          <h3 className="font-syne font-bold text-sm sm:text-base text-white group-hover:text-cyan-200 transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
            {project.title}
          </h3>
        </div>

        {/* Hairline Card Footer */}
        <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {(project.tools || []).map((tool) => (
              <ToolIcon key={tool} tool={tool} />
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-cyan-400 font-mono text-[10px] tracking-wider uppercase group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all shrink-0">
            <span>THEATER</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </article>
  );
});

const WorkSection = ({
  onSelectProject,
  onOpenTheaterArchive,
  showAll = false,
  isStandalonePage = false,
}) => {
  const { projects } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // Real keyboard '/' search focus & Escape clear/blur handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        if (searchQuery) {
          setSearchQuery('');
        } else {
          searchInputRef.current?.blur();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchQuery]);

  const dynamicCategories = useMemo(() => {
    return PROJECT_CATEGORIES.map((cat) => {
      let count = 0;
      if (cat.id === 'all') count = projects.length;
      else if (cat.id === 'smm') count = projects.filter((p) => p.category === 'smm' || p.category === 'reels').length;
      else count = projects.filter((p) => p.category === cat.id).length;
      return {
        ...cat,
        countLabel: String(count).padStart(2, '0'),
      };
    });
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesCategory =
        activeCategory === 'all' ||
        proj.category === activeCategory ||
        (activeCategory === 'smm' && (proj.category === 'smm' || proj.category === 'reels'));
      const matchesSearch =
        q === '' ||
        (proj.title && proj.title.toLowerCase().includes(q)) ||
        (proj.client && proj.client.toLowerCase().includes(q)) ||
        (proj.synopsis && proj.synopsis.toLowerCase().includes(q)) ||
        (Array.isArray(proj.tools) && proj.tools.some((t) => t.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleCategoryChange = (categoryId) => {
    sound.playLensClick();
    setActiveCategory(categoryId);
  };

  const effectiveLimit = showAll ? 999 : DISPLAY_LIMIT;
  const displayedProjects = filteredProjects.slice(0, effectiveLimit);
  const hasMore = !showAll && filteredProjects.length > DISPLAY_LIMIT;

  return (
    <section
      id="work"
      className={`relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${
        isStandalonePage ? 'pt-2 pb-10' : 'py-16 md:py-20'
      }`}
    >
      {/* Show Section Header ONLY when embedded outside standalone WorkPage */}
      {!isStandalonePage && (
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-5 border-b border-white/10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-xs tracking-widest uppercase mb-2">
              <Film className="w-3.5 h-3.5" />
              <span>{'SCENE 03 // PORTFOLIO GALLERY'}</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              SELECTED{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">
                WORKS
              </span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400 max-w-xl font-light">
              Cinematic corporate films, viral retention edits, long-form YouTube essays, and narrative visual pieces.
            </p>
          </div>
        </div>
      )}

      {/* Unified Hairline Filter & Search Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-white/10 mb-8 py-1">
        {/* Category Tabs */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pr-6 lg:pr-0">
          {dynamicCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                onMouseEnter={() => sound.playHover()}
                data-cursor="VIEW"
                className={`relative min-h-[42px] py-2.5 font-mono text-[11px] tracking-wider transition-colors flex items-center gap-1.5 focus:outline-none shrink-0 whitespace-nowrap cursor-pointer ${
                  isActive ? 'text-white font-bold' : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[9.5px] ${isActive ? 'text-cyan-400 font-bold' : 'text-zinc-600'}`}>
                  {cat.countLabel}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Inline Search & Count Readout */}
        <div className="flex items-center justify-between lg:justify-end gap-3 pb-2.5 lg:pb-0">
          <div className="relative flex-1 lg:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Filter client, style, tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter projects"
              className="w-full pl-5 pr-8 py-1.5 bg-transparent border-b border-white/15 focus:border-cyan-400 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setSearchQuery('');
                }}
                aria-label="Clear filter"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-cyan-300 p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[9px] text-zinc-500 border border-white/10 px-1.5 py-0.2 rounded pointer-events-none">
                /
              </kbd>
            )}
          </div>

          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest shrink-0">
            {`${displayedProjects.length} ${displayedProjects.length === 1 ? 'CUT' : 'CUTS'}`}
          </span>
        </div>
      </div>

      {/* Project Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center border-y border-white/10 font-mono text-zinc-400">
          <Film className="w-7 h-7 mx-auto mb-2.5 text-zinc-600" />
          <p className="text-xs tracking-wider">{`NO FILMS FOUND MATCHING "${searchQuery.toUpperCase()}"`}</p>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-4 min-h-[38px] px-4 py-2 rounded-full bg-zinc-900 border border-white/15 hover:border-cyan-400/50 text-cyan-400 text-xs uppercase tracking-wider cursor-pointer"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {displayedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => {
                  sound.playLensClick();
                  if (onOpenTheaterArchive) onOpenTheaterArchive();
                }}
                onMouseEnter={(e) => sound.playHover(e?.clientX)}
                data-cursor="THEATER"
                className="min-h-[44px] inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white border border-cyan-500/40 hover:border-cyan-400 font-mono text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(56,189,248,0.2)] group cursor-pointer"
              >
                <Film className="w-3.5 h-3.5 text-cyan-400" />
                <span>{`SHOW MORE // OPEN CINEMATIC THEATER (${projects.length} TITLES)`}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default memo(WorkSection);
