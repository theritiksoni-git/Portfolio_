import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles, Workflow, Send } from 'lucide-react';
import HeroSection from '../components/sections/HeroSection';
import { ProjectCard } from '../components/sections/WorkSection';
import sound from '../utils/SoundEngine';
import usePortfolioData from '../utils/usePortfolioData';

const CRAFT_DISCIPLINES = [
  '01 // 3-SEC HOOK PSYCHOLOGY',
  '02 // ACES & REC.709 COLOR',
  '03 // BROADCAST LUFS AUDIO',
];

const HomePage = ({ onSelectProject }) => {
  const navigate = useNavigate();
  const { projects } = usePortfolioData();

  const featured = projects.filter((p) => p.status === 'Featured' || p.featured);
  const featuredProjects = (featured.length > 0 ? featured : projects).slice(0, 3);

  return (
    <div className="relative cinematic-page-enter">
      {/* 1. Hero Scene (Untouched) */}
      <HeroSection
        onExploreWork={() => {
          sound.playLensClick();
          navigate('/work');
        }}
        onExploreAbout={() => {
          sound.playLensClick();
          navigate('/about');
        }}
        onPlayReel={(reel) => onSelectProject(reel || projects[0] || null)}
      />

      {/* 2. Curated Featured Master Cuts (3 Unique Highlights Only — Metrics Remain in Hero) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-2.5 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] sm:text-[11px] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{'SCENE 02 // CURATED MASTER CUTS'}</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold uppercase tracking-tight text-white leading-none">
              FEATURED{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">
                MASTER CUTS
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playLensClick();
              navigate('/work');
            }}
            onMouseEnter={() => sound.playHover()}
            className="group inline-flex items-center gap-2 min-h-[40px] py-2 font-mono text-[11px] tracking-widest text-cyan-400 hover:text-cyan-300 transition-colors uppercase self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            data-cursor="ALL WORKS"
          >
            <span>{`VIEW COMPLETE VAULT (${projects.length} FILMS)`}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* 3 Featured Cards Grid (Unified with /work ProjectCard) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </section>

      {/* 3. Streamlined Workflow & Commission Gateway (Zero Duplicate Bio/Metrics/Footer Links) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-16">
        <div className="rounded-2xl bg-zinc-950/90 border border-white/10 overflow-hidden">
          <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-sky-500/50 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Pipeline Focus (8 cols) */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-cyan-400 font-mono text-[10px] sm:text-[11px] tracking-widest uppercase">
                <Workflow className="w-3.5 h-3.5 shrink-0" />
                <span>{'SCENE 03 // PRODUCTION PIPELINE'}</span>
              </div>

              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-tight leading-snug">
                ENGINEERED FROM{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">
                  FIRST 3 SECONDS TO FINAL GRADE.
                </span>
              </h2>

              <div className="pt-1 flex flex-wrap gap-2">
                {CRAFT_DISCIPLINES.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded bg-white/[0.03] border border-white/10 font-mono text-[10px] text-zinc-400 tracking-wider uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Stack (4 cols) */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 bg-black/40 p-6 sm:p-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  sound.playLensClick();
                  navigate('/contact');
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="CONTACT"
                className="group w-full min-h-[44px] px-5 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(56,189,248,0.3)] cursor-pointer"
              >
                <span>START A PROJECT</span>
                <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playLensClick();
                  navigate('/process');
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="PROCESS"
                className="group w-full min-h-[44px] px-5 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/15 hover:border-cyan-500/40 font-mono text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>INSPECT 6-STAGE WORKFLOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
