import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';
import SkillsSection from '../components/sections/SkillsSection';
import sound from '../utils/SoundEngine';

const SkillsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 cinematic-page-enter">
      <SkillsSection isStandalonePage={true} />

      {/* Clean Next Scene Transition */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="pt-10 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="text-[11px] font-mono text-cyan-400 tracking-widest uppercase mb-1">
              NEXT SCENE // 06
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl font-bold uppercase text-white">
              READY TO ELEVATE YOUR VIDEO PRODUCTION?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1 max-w-xl">
              Explore finished commercial cuts or launch a direct production inquiry.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playLensClick();
              navigate('/contact');
            }}
            onMouseEnter={() => sound.playHover()}
            data-cursor="CONTACT"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105 cursor-pointer shrink-0"
          >
            <span>LAUNCH CONTACT TERMINAL</span>
            <Send className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
