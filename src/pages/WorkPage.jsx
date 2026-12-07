import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, ArrowRight, Lightbulb, Play } from 'lucide-react';
import WorkSection from '../components/sections/WorkSection';
import sound from '../utils/SoundEngine';
import usePortfolioData from '../utils/usePortfolioData';

const WorkPage = ({ onSelectProject, onOpenTheaterArchive }) => {
  const navigate = useNavigate();
  const { clients, projects } = usePortfolioData();
  const clientNames = (clients || []).map((c) => c.name).filter(Boolean);
  const featuredClients =
    clientNames.length > 0
      ? clientNames.slice(0, 4).join(', ')
      : 'AdenTech, Reliance, Red Bull, and Vishwa Vinayak Group';

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 cinematic-page-enter">
      {/* Unified Page Hero Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] sm:text-[11px] tracking-wider sm:tracking-widest uppercase max-w-full">
              <Film className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">{'SCENE 03 // PRODUCTION REPERTOIRE • DIRECTED & EDITED'}</span>
            </div>

            <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight leading-none">
              CINEMATIC{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">
                PORTFOLIO
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
              Explore full-funnel commercial films, high-energy event recaps, viral retention edits, and narrative visual pieces crafted for {featuredClients}.
            </p>
          </div>

          {/* Quick Theater Mode & Archive Readout */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onOpenTheaterArchive && (
              <button
                type="button"
                onClick={() => {
                  sound.playLensClick();
                  onOpenTheaterArchive();
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="THEATER"
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950/90 hover:bg-zinc-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-mono text-xs tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.18)]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{`OPEN THEATER (${projects?.length || 16})`}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Work Gallery Section (Unified Controls + Responsive Grid) */}
      <WorkSection
        showAll={true}
        isStandalonePage={true}
        onSelectProject={onSelectProject}
        onOpenTheaterArchive={onOpenTheaterArchive}
      />

      {/* Next Step: Cue to Story Architecture (Scene 04) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-16">
        <div className="pt-10 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="text-[11px] font-mono text-cyan-400 tracking-widest uppercase mb-1 flex items-center justify-center lg:justify-start gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{'NEXT SCENE // 04 • STORY ARCHITECTURE'}</span>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl font-bold uppercase text-white">
              HOW I SEE A STORY • THE 6-STAGE PROCESS
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1 max-w-xl">
              Go behind the cuts and inspect the disciplined storytelling methodology: from hook psychology and scripting to final theatrical master delivery.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playLensClick();
              navigate('/process');
            }}
            onMouseEnter={() => sound.playHover()}
            data-cursor="PROCESS"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105 cursor-pointer shrink-0"
          >
            <span>EXPLORE THE PROCESS</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkPage;
