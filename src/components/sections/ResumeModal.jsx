import React, { useState, useEffect } from 'react';
import { Download, Mail, Check, Copy, Sun, Moon, Printer, X } from 'lucide-react';
import sound from '../../utils/SoundEngine';
import usePortfolioData from '../../utils/usePortfolioData';
import ResumeDocument, { ATS_RESUME_TEXT } from '../common/ResumeDocument';

const ResumeModal = ({ isOpen, onClose }) => {
  const { experience: liveExperiences, settings, availability } = usePortfolioData();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAts, setCopiedAts] = useState(false);
  const [showAtsView, setShowAtsView] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('resume-modal-open');

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      document.body.classList.remove('resume-modal-open');
      document.body.classList.remove('printing-resume');
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-resume');
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', 'dark');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  if (!isOpen) return null;

  const handleDownload = () => {
    sound.playClick();
    document.body.classList.add('printing-resume');
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', 'light');
    window.print();
  };

  const handleCopyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText('theritiksoni@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyAtsText = () => {
    sound.playClick();
    navigator.clipboard.writeText(ATS_RESUME_TEXT);
    setCopiedAts(true);
    setTimeout(() => setCopiedAts(false), 2200);
  };

  const handleBackdropClick = (e) => {
    if (e.target.id === 'modal-backdrop-overlay' || e.target.id === 'modal-scroll-wrapper') {
      sound.playLensClick();
      onClose();
    }
  };

  return (
    <div
      id="modal-backdrop-overlay"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/90 backdrop-blur-2xl animate-fadeIn custom-scrollbar select-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        id="modal-scroll-wrapper"
        onClick={handleBackdropClick}
        className="min-h-screen w-full flex flex-col items-center py-5 sm:py-8 md:py-10 px-3 sm:px-6"
      >
        <header className="sticky top-3 sm:top-4 z-40 w-full max-w-[210mm] mb-5 sm:mb-7 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-zinc-950/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex items-center justify-between gap-2 sm:gap-3 no-print select-none">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-shrink">
            <div className="relative flex items-center justify-center w-2 h-2 sm:w-2.5 sm:h-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-cyan-500" />
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-white truncate">
              <span className="font-bold tracking-wider hidden lg:inline">RITIK SONI</span>
              <span className="text-zinc-500 hidden lg:inline">•</span>
              <span className="text-cyan-400 font-semibold tracking-wider text-[11px] sm:text-xs">RESUME</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <div className="flex items-center p-0.5 rounded-xl bg-zinc-900 border border-white/10 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowAtsView(false);
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="DOC"
                className={`px-2 sm:px-2.5 py-1 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold transition-all duration-200 ${
                  !showAtsView ? 'bg-cyan-500 text-black shadow-sm' : 'text-zinc-400 hover:text-white'
                }`}
                title="View formatted A4 document"
              >
                A4
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowAtsView(true);
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="ATS"
                className={`px-2 sm:px-2.5 py-1 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold transition-all duration-200 ${
                  showAtsView ? 'bg-cyan-500 text-black shadow-sm' : 'text-zinc-400 hover:text-white'
                }`}
                title="View ATS plain-text format"
              >
                ATS
              </button>

              <div className="w-[1px] h-3.5 bg-white/10 mx-0.5 sm:mx-1" />

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setIsDarkMode(!isDarkMode);
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="THEME"
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                title={isDarkMode ? 'Switch to Light A4 Paper' : 'Switch to Dark A4 Paper'}
              >
                {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-cyan-400" />}
              </button>
            </div>

            {showAtsView && (
              <button
                type="button"
                onClick={handleCopyAtsText}
                onMouseEnter={() => sound.playHover()}
                data-cursor="COPY"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 font-mono text-[10px] sm:text-[11px] font-medium transition-all duration-200 hover:border-cyan-500/40 flex-shrink-0"
              >
                {copiedAts ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-zinc-400" />
                    <span className="hidden sm:inline">COPY</span>
                  </>
                )}
              </button>
            )}

            {!showAtsView && (
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => sound.playHover()}
                data-cursor="COPY EMAIL"
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/10 hover:border-white/20 font-mono text-[11px] font-medium transition-all duration-200 active:scale-95 flex-shrink-0"
                title="Copy theritiksoni@gmail.com to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">COPIED!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-zinc-400" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleDownload}
              onMouseEnter={() => sound.playHover()}
              data-cursor="PRINT"
              className="hidden sm:inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/10 hover:border-white/20 font-mono text-[10px] sm:text-[11px] font-medium transition-all duration-200 active:scale-95 flex-shrink-0"
              title="Print or Save as PDF via browser"
            >
              <Printer className="w-3.5 h-3.5 text-zinc-400" />
              <span>PRINT</span>
            </button>

            <a
              href="/Ritik_Soni_Resume.pdf"
              download="Ritik_Soni_Resume.pdf"
              data-cursor="DOWNLOAD"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-black font-mono text-[10px] sm:text-[11px] font-bold tracking-wide shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all duration-200 active:scale-95 flex-shrink-0"
              title="Download official PDF file directly"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>PDF</span>
              <span className="hidden sm:inline">DOWNLOAD</span>
            </a>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="CLOSE"
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-zinc-900 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 border border-white/10 hover:border-red-500/40 transition-all duration-200 active:scale-95 flex-shrink-0 ml-0.5"
              title="Close (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        <ResumeDocument
          showAtsView={showAtsView}
          isDarkMode={isDarkMode}
          copiedAts={copiedAts}
          copiedEmail={copiedEmail}
          onCopyAts={handleCopyAtsText}
          onCopyEmail={handleCopyEmail}
          onDownload={handleDownload}
          settings={settings}
          availability={availability}
          liveExperiences={liveExperiences}
          titleId="resume-modal-title"
          maxWidthClass="max-w-[210mm]"
          footerStatusText="Available for Full-time Roles, Brand Retainers & Strategic Directing."
        />
      </div>
    </div>
  );
};

export default ResumeModal;
