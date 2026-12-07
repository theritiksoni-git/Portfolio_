import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Aperture,
  ArrowRight,
  ChevronDown,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import AboutSection from '../components/sections/AboutSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import PhilosophySection from '../components/sections/PhilosophySection';
import sound from '../utils/SoundEngine';
import usePortfolioData from '../utils/usePortfolioData';

const TELEMETRY_HIGHLIGHTS = [
  { key: 'reach', value: '50M+', label: 'Organic Impressions', accent: 'text-cyan-400' },
  { key: 'cuts', value: '100+', label: 'Commercial Cuts', accent: 'text-amber-400' },
  { key: 'craft', value: '5+ YRS', label: 'Post-Production Craft', accent: 'text-sky-400' },
];

const ANCHOR_NAV = [
  { id: 'about', code: '01', label: 'DOSSIER & TV' },
  { id: 'about-codex', code: '02', label: 'CRAFT PILLARS' },
  { id: 'experience', code: '03', label: 'NLE TIMELINE' },
  { id: 'philosophy', code: '04', label: 'PHILOSOPHY' },
];

const AboutPage = () => {
  const navigate = useNavigate();
  const { settings, availability } = usePortfolioData();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const name = settings?.name || 'Ritik Soni';
  const firstName = name.split(' ')[0].toUpperCase() || 'ME';
  const adminEmail = settings?.adminEmail || 'theritiksoni@gmail.com';
  const bookingStatus = availability?.status || 'Booking Q2 / Q3 2026';

  const scrollToAnchor = (id) => {
    sound.playClick();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    sound.playClick();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(adminEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 cinematic-page-enter">
      {/* Unified Director's Dossier Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 sm:mb-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] sm:text-[11px] tracking-wider sm:tracking-widest uppercase max-w-full">
              <Aperture className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">{'SCENE 02 // CREATOR & DIRECTOR DOSSIER'}</span>
            </div>

            <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight leading-none">
              ABOUT{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">
                {firstName}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl font-light leading-relaxed">
              {settings?.bioSummary ||
                `Content Creator, Film Director & Video Editor bridging retention psychology with disciplined cinematic post-production across brand campaigns and flagship digital formats.`}
            </p>
          </div>

          {/* Direct Email Utility */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              onMouseEnter={() => sound.playHover()}
              className="min-h-[40px] px-4 py-2 rounded-full bg-zinc-950/90 hover:bg-zinc-900 border border-white/15 hover:border-cyan-400/50 text-xs font-mono text-zinc-200 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
              title="Copy direct studio email"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              )}
              <span>{copiedEmail ? 'EMAIL COPIED TO CLIPBOARD' : adminEmail}</span>
            </button>
          </div>
        </div>

        {/* Box-Free Hairline Telemetry Bar (Eliminates Card Clutter & Text Clipping) */}
        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 border-y border-white/10">
          {TELEMETRY_HIGHLIGHTS.map((stat, idx) => (
            <div
              key={stat.key}
              className={`py-3.5 sm:py-4 px-3 sm:px-5 ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : 'lg:border-r'} border-white/10`}
            >
              <div className={`font-syne font-black text-xl sm:text-2xl ${stat.accent} leading-tight`}>
                {stat.value}
              </div>
              <div className="font-mono text-[9.5px] sm:text-[10px] text-zinc-400 uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
          <div className="py-3.5 sm:py-4 px-3 sm:px-5">
            <div className="font-syne font-black text-base sm:text-2xl text-white leading-tight">
              Global
            </div>
            <div className="font-mono text-[9.5px] sm:text-[10px] text-emerald-400 uppercase tracking-wider mt-0.5 truncate">
              {bookingStatus}
            </div>
          </div>
        </div>

        {/* Hairline Section Index Jump Strip */}
        <nav
          aria-label="About page sections"
          className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pr-6 sm:pr-0 pt-2 border-b border-white/10 font-mono text-[10.5px]"
        >
          {ANCHOR_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToAnchor(item.id)}
              onMouseEnter={() => sound.playHover()}
              className="min-h-[38px] py-2 inline-flex items-center gap-1.5 text-zinc-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
            >
              <span className="text-cyan-400/75 font-bold">{item.code}</span>
              <span className="text-zinc-600">{'//'}</span>
              <span className="tracking-wider uppercase">{item.label}</span>
              <ChevronDown className="w-3 h-3 text-zinc-600" />
            </button>
          ))}
        </nav>
      </header>

      {/* Part 1: Interactive CRT Broadcast Monitor, Dossier Modes, Pillars & Channels */}
      <AboutSection />

      {/* Part 2: Interactive Multi-Track NLE Timeline */}
      <div className="border-t border-white/10">
        <ExperienceSection />
      </div>

      {/* Part 3: Creative Philosophy Statement */}
      <div className="border-t border-white/10">
        <PhilosophySection />
      </div>

      {/* Next Scene Transition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-10">
        <div className="pt-10 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="text-[11px] font-mono text-cyan-400 tracking-widest uppercase mb-1 flex items-center justify-center lg:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{'NEXT SCENE // 03 • CINEMATIC ARCHIVE'}</span>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl font-bold uppercase text-white">
              EXPLORE DIRECTED FILMS OR STORY PROCESS
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1">
              Inspect the commercial reel or dive into the 6-stage storytelling framework.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playLensClick();
              navigate('/work');
            }}
            onMouseEnter={() => sound.playHover()}
            data-cursor="WORK"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105 cursor-pointer shrink-0"
          >
            <span>VIEW WORK (SCENE 03)</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
