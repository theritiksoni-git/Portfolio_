import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Download, Mail, Check, Copy, Send, ArrowRight, ArrowLeft, Sun, Moon, Printer, X } from 'lucide-react';
import sound from '../utils/SoundEngine';
import usePortfolioData from '../utils/usePortfolioData';
import ResumeDocument, { ATS_RESUME_TEXT } from '../components/common/ResumeDocument';

const ResumePage = () => {
  const navigate = useNavigate();
  const { experience: liveExperiences, settings, availability } = usePortfolioData();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAts, setCopiedAts] = useState(false);
  const [showAtsView, setShowAtsView] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-resume');
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', 'dark');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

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

  return (
    <div className="pt-28 sm:pt-32 pb-20 cinematic-page-enter">
      <div className="max-w-[210mm] mx-auto px-4 sm:px-6 mb-6 no-print">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] tracking-widest uppercase mb-3">
          <FileText className="w-3.5 h-3.5 text-cyan-400" />
          <span>SCENE 07 // OFFICIAL DOSSIER • A4 CURRICULUM VITAE</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight">
              OFFICIAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">
                RESUME
              </span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
              Standard A4 Curriculum Vitae with full platform strategy, creative editing, and brand campaign records.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[210mm] mx-auto px-4 sm:px-6 mb-6 sticky top-20 sm:top-24 z-30 no-print select-none">
        <header className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-zinc-950/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-shrink">
            <button
              type="button"
              onClick={() => {
                sound.playLensClick();
                navigate(-1);
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="BACK"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 font-mono text-[11px] transition-all flex-shrink-0"
              title="Go back"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">BACK</span>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 truncate">
              <div className="relative flex items-center justify-center w-2 h-2 sm:w-2.5 sm:h-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-cyan-500" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-white truncate">
                <span className="font-bold tracking-wider hidden lg:inline">RITIK SONI</span>
                <span className="text-zinc-500 hidden lg:inline">•</span>
                <span className="text-cyan-400 font-semibold tracking-wider text-[11px] sm:text-xs">A4 RESUME</span>
              </div>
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
                navigate('/');
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="CLOSE"
              aria-label="Exit resume"
              className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-zinc-900 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 border border-white/10 hover:border-red-500/40 transition-all duration-200 active:scale-95 flex-shrink-0 ml-0.5"
              title="Exit to home"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>
      </div>

      <div className="max-w-[210mm] mx-auto px-2 sm:px-6">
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
          footerStatusText="DOCUMENT VERIFIED • RITIK SONI"
        />
      </div>

      <div className="max-w-[210mm] mx-auto px-4 sm:px-6 mt-14 text-center no-print">
        <div className="rounded-3xl bg-zinc-950/80 border border-white/10 p-8 sm:p-12 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="text-[11px] font-mono text-cyan-400 tracking-widest uppercase mb-1">
              CONNECT WITH RITIK
            </div>
            <h3 className="font-syne text-2xl sm:text-3xl font-bold uppercase text-white">
              NEED STRATEGIC CONTENT &amp; PRODUCTION?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1">
              Transmit your production brief directly to Ritik's terminal.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              onClick={() => {
                sound.playLensClick();
                navigate('/work');
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="WORK"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 font-mono text-xs tracking-wider uppercase transition-all"
            >
              <span>INSPECT WORK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                sound.playLensClick();
                navigate('/contact');
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="CONTACT"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105"
            >
              <span>LAUNCH BRIEF TERMINAL</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
