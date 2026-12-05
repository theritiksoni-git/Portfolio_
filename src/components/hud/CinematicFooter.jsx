import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Disc, ArrowUp, FileText, Mail } from 'lucide-react';
import sound from '../../utils/SoundEngine';
import usePortfolioData from '../../utils/usePortfolioData';

const FOOTER_NAV = [
  { path: '/', label: 'HOME', code: '01' },
  { path: '/work', label: 'WORK', code: '02' },
  { path: '/about', label: 'ABOUT', code: '03' },
  { path: '/process', label: 'PROCESS', code: '04' },
  { path: '/skills', label: 'SKILLS', code: '05' },
  { path: '/contact', label: 'CONTACT', code: '06' },
];

const renderSocialIcon = (platform = '') => {
  const p = platform.toLowerCase();
  if (p.includes('linkedin')) {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z" />
      </svg>
    );
  }
  if (p.includes('instagram')) {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    );
  }
  if (p.includes('twitter') || p === 'x') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    );
  }
  if (p.includes('youtube')) {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    );
  }
  return <Mail className="w-4 h-4" />;
};

const CinematicFooter = ({ onOpenResume }) => {
  const { socialLinks, settings, availability } = usePortfolioData();
  const location = useLocation();
  const navigate = useNavigate();

  const activeSocials = (socialLinks && socialLinks.length > 0 ? socialLinks : [
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/theritiksoni' },
    { platform: 'Instagram', url: 'https://instagram.com/theritiksoni' },
    { platform: 'YouTube', url: 'https://youtube.com/@theritiksoni' },
    { platform: 'Email Transmit', url: `mailto:${settings?.adminEmail || 'theritiksoni@gmail.com'}` },
  ]).filter((s) => s.active !== false);

  const handleScrollTop = () => {
    sound.playLensClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (path) => {
    sound.playLensClick();
    navigate(path);
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/90 backdrop-blur-2xl py-14 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Upper Footer: Brand & Scene Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand & Slate Info (Col 5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-cyan-500/40 flex items-center justify-center">
                <Disc className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              </div>
              <div>
                <div className="font-syne font-bold text-base tracking-wider text-white flex items-center gap-1.5">
                  {settings?.studioTitle ? settings.studioTitle.toUpperCase() : 'RITIK SONI'}
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                </div>
                <div className="text-[10px] tracking-widest text-zinc-400 font-mono">
                  CONTENT CREATOR • VIDEO EDITOR • SMM
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm">
              Directing commercial films, viral retention cuts, and full-funnel content architectures that bridge cinematic emotion with algorithmic scale.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950 border border-white/10 text-cyan-300 font-mono text-[10px] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>{availability?.status || 'BOOKING Q2 / Q3 2026'}</span>
            </div>
          </div>

          {/* Scene Navigation Index (Col 4) */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase">
              {"// CINEMATIC SCENE INDEX"}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {FOOTER_NAV.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    onMouseEnter={() => sound.playHover()}
                    className={`text-left min-h-[38px] sm:min-h-0 py-2 sm:py-1 px-2.5 rounded-md transition-colors flex items-center gap-1.5 ${
                      isActive
                        ? 'text-cyan-400 bg-cyan-950/40 font-semibold border border-cyan-500/30'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="text-[10px] text-zinc-500">{item.code}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Production Credentials & Actions (Col 3) */}
          <div className="md:col-span-3 space-y-4 md:text-right flex flex-col md:items-end">
            <div className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase">
              {"// CREDITS & ACTIONS"}
            </div>

            <div className="flex flex-wrap md:justify-end gap-2.5">
              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="RESUME"
                className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 px-4 py-2 sm:px-3.5 sm:py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/50 hover:border-cyan-400 text-cyan-300 hover:text-white text-xs font-mono font-semibold tracking-wider uppercase shadow-[0_0_15px_rgba(56,189,248,0.25)] hover:shadow-[0_0_22px_rgba(56,189,248,0.5)] transition-all duration-300"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>RESUME (PDF)</span>
              </button>

              <button
                onClick={handleScrollTop}
                onMouseEnter={() => sound.playHover()}
                data-cursor="TOP"
                className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-0 px-3.5 py-2 sm:px-3 sm:py-1.5 rounded-full bg-zinc-900 border border-white/10 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs font-mono tracking-wider uppercase transition-all duration-300"
              >
                <span>TOP</span>
                <ArrowUp className="w-3 h-3 text-cyan-400" />
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {activeSocials.map((s, idx) => (
                <a
                  key={s.id || s.platform || s.name || idx}
                  href={s.url || s.href || `mailto:${settings?.adminEmail || 'theritiksoni@gmail.com'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform || s.name}
                  onMouseEnter={() => sound.playHover()}
                  className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:scale-105 transition-all duration-300"
                >
                  {renderSocialIcon(s.platform || s.name)}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Lower Footer: Telemetry, Legal & Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>© {new Date().getFullYear()} RITIK SONI. ALL RIGHTS RESERVED.</span>
            </div>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <button
              onClick={() => handleNav('/privacy')}
              onMouseEnter={() => sound.playHover()}
              className="py-1.5 sm:py-0 text-zinc-400 hover:text-cyan-300 underline underline-offset-4 decoration-white/15 hover:decoration-cyan-400 transition-colors"
            >
              PRIVACY POLICY
            </button>
            <span className="text-zinc-600">•</span>
            <button
              onClick={() => handleNav('/terms')}
              onMouseEnter={() => sound.playHover()}
              className="py-1.5 sm:py-0 text-zinc-400 hover:text-cyan-300 underline underline-offset-4 decoration-white/15 hover:decoration-cyan-400 transition-colors"
            >
              TERMS & CONDITIONS
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-zinc-400 text-[10px] sm:text-[11px]">
            <span>24.00 FPS MASTER</span>
            <span>•</span>
            <span>4K DCI CINEMA</span>
            <span>•</span>
            <span className="text-cyan-400 font-medium">WEBGL 3D ENVIRONMENT</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default CinematicFooter;
