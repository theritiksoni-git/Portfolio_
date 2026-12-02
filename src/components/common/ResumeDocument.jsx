import React from 'react';
import { Download, Mail, Globe, Phone, Check, Copy, Sparkles, Briefcase, Award, GraduationCap, Printer } from 'lucide-react';
import sound from '../../utils/SoundEngine';

export const ATS_RESUME_TEXT = `RITIK SONI
Social Media Executive | Video Production Lead | Content Creator | Digital Strategist
Phone: +91 7007864962 | Email: theritiksoni@gmail.com | Location: Open for Full-Time & Remote
Website: www.ritiksoni.in | Channels: instagram.com/theritiksoni | instagram.com/thesameerap

PROFESSIONAL SUMMARY:
Creative and results-driven Social Media Executive, Video Production Lead, and Content Creator with hands-on experience in high-retention content creation, personal branding, and organic audience growth across Instagram, YouTube, and LinkedIn. Skilled in short-form video production, content psychology, 3-second hook writing, and platform strategy. Proven ability to direct end-to-end post-production pipelines, manage corporate social channels (Vishwa Vinayak Group, Yukio Co-Living), deliver polished promotional edits for premier brands (Arentech, Reliance, Red Bull), and build loyal engaged communities that drive real business outcomes.

CORE SKILLS & COMPETENCIES:
- Platforms: Instagram, LinkedIn, YouTube, Pinterest, Twitter/X, Meta Business Suite, YouTube Studio
- Software & NLE Tools: Adobe Premiere Pro (Advanced Multicam, Dynamic Trim, Lumetri Color), Adobe After Effects (Motion VFX, Kinetic Typography), DaVinci Resolve, Canva
- Content & Production: Short-Form Vertical Video (9:16), Cinematic Storytelling, Hook Writing, Scripting, Filming, Foley & Sound Design
- Strategy & Growth: Content Psychology, Audience Retention Diagnostics, Trend Adaptation, Editorial Content Calendars, Engagement Optimization
- Soft Skills: Creative Direction, Cross-Functional Communication, Platform Expertise, Brand Storytelling

WORK EXPERIENCE:
Content Creator (Contract) | Yukio Co-Living (Feb 2026 — May 2026)
- Produced engaging short-form videos using creative storytelling to boost audience retention and drive resident inquiries.
- Delivered conversion-focused, experience-driven content aligned with Yukio's brand identity to attract potential residents.
- Managed end-to-end content production — ideation, scripting, filming, and editing — for consistent brand output.

Video Production Executive & Social Media Lead | Vishwa Vinayak Group (2023 — Present)
- Directing end-to-end video production workflows for corporate communications and marketing campaigns.
- Managing brand social media channels across Instagram, LinkedIn, and YouTube with structured editorial calendars.
- Editing high-retention vertical reels, corporate showcases, and executive keynotes.
- Analyzing retention curves and drop-off metrics to iteratively scale organic engagement.

Instagram Content Creator & Personal Brand Builder | Self-Employed / Freelance (2022 — Present) | Pune, Maharashtra
- Built and scaled personal brand channels (@theritiksoni & @thesameerap) through high-impact short-form content on psychology, self-improvement, and cinematic storytelling.
- Produced scroll-stopping videos using strong hooks, storytelling structures, and audience retention techniques to maintain a loyal niche audience.
- Secured paid content creation contracts (including Yukio Co-Living) based purely on organic content quality and reach.

Lead Video Editor & Content Specialist (Selected Client Engagements) | (2026 — Present)
- Arentech Projects: Edited corporate tech showcase films highlighting infrastructure and technological innovation with custom kinetic typography.
- Reliance Related Projects: Synchronized and cut multi-camera live footage from corporate conferences and leadership sessions with fast turnaround.
- Red Bull Event Content: Crafted high-octane action cuts with speed ramping and layered Foley sound design.

KEY ACHIEVEMENTS:
- @theritiksoni: Grew personal Instagram page with niche content on psychology and self-improvement.
- @thesameerap: Scaled a second Instagram page, demonstrating ability to build and manage distinct brand identities.
- Brand Contracts: Secured a paid content creation contract with Yukio Co-Living and executed commercial edits for Arentech, Reliance, and Red Bull based purely on organic content quality and reach.

EDUCATION:
Bachelor of Computer Applications (BCA) | 2020 — 2023
ITM University | Score: 78%`;

const EXPERIENCE_COLOR_STYLES = [
  { borderDark: 'border-emerald-400', borderLight: 'border-emerald-600', textDark: 'text-emerald-400', textLight: 'text-emerald-700' },
  { borderDark: 'border-cyan-400', borderLight: 'border-sky-600', textDark: 'text-cyan-400', textLight: 'text-sky-700' },
  { borderDark: 'border-purple-400', borderLight: 'border-purple-600', textDark: 'text-purple-300', textLight: 'text-purple-700' },
  { borderDark: 'border-amber-400', borderLight: 'border-amber-600', textDark: 'text-amber-300', textLight: 'text-amber-700' },
];

/**
 * Shared A4 / ATS printable resume document used by both ResumeModal and ResumePage.
 */
export default function ResumeDocument({
  showAtsView,
  isDarkMode,
  copiedAts,
  copiedEmail,
  onCopyAts,
  onCopyEmail,
  onDownload,
  settings,
  availability,
  liveExperiences,
  titleId,
  maxWidthClass = '',
  footerStatusText = 'DOCUMENT VERIFIED • RITIK SONI',
}) {
  return (
    <div
      id="printable-resume"
      className={`w-full ${maxWidthClass} min-h-[297mm] p-4 sm:p-10 md:p-12 transition-colors duration-300 ${
        isDarkMode
          ? 'bg-zinc-950 text-zinc-200 border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.95)]'
          : 'bg-white text-zinc-900 border border-zinc-200 shadow-[0_25px_70px_rgba(0,0,0,0.45)]'
      } rounded-xl sm:rounded-2xl space-y-6 sm:space-y-8 select-text`}
    >
      {showAtsView ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
            <div className={`font-mono text-xs ${isDarkMode ? 'text-cyan-400' : 'text-sky-700 font-bold'}`}>
              {'// ATS OPTIMIZED PLAIN-TEXT FORMAT'}
            </div>
            <button
              type="button"
              onClick={onCopyAts}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500 text-black font-mono text-xs font-bold hover:bg-cyan-400"
            >
              {copiedAts ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedAts ? 'COPIED TO CLIPBOARD' : 'COPY ALL TEXT'}</span>
            </button>
          </div>
          <pre
            className={`p-4 sm:p-6 rounded-xl font-mono text-xs whitespace-pre-wrap leading-relaxed select-text overflow-x-auto ${
              isDarkMode ? 'bg-zinc-900/90 text-zinc-300 border border-white/10' : 'bg-zinc-50 text-zinc-800 border border-zinc-200'
            }`}
          >
            {ATS_RESUME_TEXT}
          </pre>
        </div>
      ) : (
        <>
          {/* Resume Header */}
          <div
            className={`border-b pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6 ${
              isDarkMode ? 'border-white/10' : 'border-zinc-200'
            }`}
          >
            <div className="min-w-0 flex-1">
              <h2
                id={titleId}
                className={`font-syne font-extrabold text-3xl sm:text-4xl tracking-tight uppercase ${
                  isDarkMode ? 'text-white' : 'text-zinc-950'
                }`}
              >
                {settings?.name?.toUpperCase() || 'RITIK SONI'}
              </h2>
              <p
                className={`font-mono text-xs sm:text-sm font-semibold tracking-wider mt-1.5 ${
                  isDarkMode ? 'text-cyan-400' : 'text-sky-700'
                }`}
              >
                {settings?.title || 'Social Media Executive • Video Production Lead • Digital Strategist'}
              </p>
            </div>

            <div
              className={`font-mono text-xs space-y-1.5 sm:text-right flex-shrink-0 ${
                isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              <div className="flex items-center sm:justify-end gap-2 whitespace-nowrap">
                <Globe className={`w-3.5 h-3.5 flex-shrink-0 ${isDarkMode ? 'text-cyan-400' : 'text-sky-700'}`} />
                <a
                  href={settings?.website ? (settings.website.startsWith('http') ? settings.website : `https://${settings.website}`) : 'https://www.ritiksoni.in'}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline font-semibold"
                >
                  {settings?.website || 'www.ritiksoni.in'}
                </a>
              </div>
              <div className="flex items-center sm:justify-end gap-2 whitespace-nowrap">
                <Mail className={`w-3.5 h-3.5 flex-shrink-0 ${isDarkMode ? 'text-cyan-400' : 'text-sky-700'}`} />
                <a
                  href={`mailto:${settings?.email || 'theritiksoni@gmail.com'}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onCopyEmail();
                  }}
                  className="hover:underline text-left sm:text-right"
                  title="Click to copy email"
                >
                  {settings?.email || 'theritiksoni@gmail.com'}
                </a>
                {copiedEmail && (
                  <span className="text-[10px] text-emerald-500 font-bold no-print">COPIED!</span>
                )}
              </div>
              <div className="flex items-center sm:justify-end gap-2 whitespace-nowrap">
                <Phone className={`w-3.5 h-3.5 flex-shrink-0 ${isDarkMode ? 'text-cyan-400' : 'text-sky-700'}`} />
                <a href={`tel:${settings?.phone || '+917007864962'}`} className="hover:underline">
                  {settings?.phone || '+91 7007864962'}
                </a>
              </div>
              <div className="flex items-center sm:justify-end whitespace-nowrap pt-0.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium tracking-wide ${
                    isDarkMode
                      ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {availability?.status || 'Open for Full-Time & Remote'}
                </span>
              </div>
              <div
                className={`flex items-center sm:justify-end gap-2 pt-0.5 text-[11px] whitespace-nowrap ${
                  isDarkMode ? 'text-cyan-300' : 'text-sky-700'
                }`}
              >
                <a href="https://instagram.com/theritiksoni" target="_blank" rel="noreferrer" className="hover:underline">
                  @theritiksoni
                </a>
                <span className={isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}>•</span>
                <a href="https://instagram.com/thesameerap" target="_blank" rel="noreferrer" className="hover:underline">
                  @thesameerap
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="resume-section-block">
            <h3
              className={`font-mono text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-2 ${
                isDarkMode ? 'text-cyan-400' : 'text-sky-800'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>PROFESSIONAL SUMMARY</span>
            </h3>
            <p className={`text-xs sm:text-[13px] leading-relaxed font-light ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              Creative and results-driven <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Social Media Executive</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Video Production Lead</strong>, and{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Content Creator</strong> with hands-on experience in high-retention content creation, personal branding, and{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>organic audience growth</strong> across{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Instagram, YouTube, and LinkedIn</strong>. Skilled in{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>short-form vertical video (9:16)</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>content psychology</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>3-second hook writing</strong>, and{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>platform strategy</strong>. Proven ability to grow engaged communities from scratch, direct{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>end-to-end post-production pipelines</strong> for brands including{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Yukio Co-Living</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Vishwa Vinayak Group</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Arentech</strong>,{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Reliance</strong>, and{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Red Bull</strong>, and deliver{' '}
              <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>conversion-focused content</strong> that drives real business outcomes.
            </p>
          </div>

          {/* Skills Section */}
          <div className="resume-section-block">
            <h3
              className={`font-mono text-xs uppercase tracking-widest font-bold mb-2.5 flex items-center gap-2 ${
                isDarkMode ? 'text-cyan-400' : 'text-sky-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>SKILLS &amp; PLATFORM EXPERTISE</span>
            </h3>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs p-3.5 rounded-xl border ${
                isDarkMode ? 'bg-zinc-900/50 border-white/5' : 'bg-zinc-50/80 border-zinc-200'
              }`}
            >
              <div>
                <div className={`font-bold mb-1 ${isDarkMode ? 'text-cyan-300' : 'text-sky-900'}`}>PLATFORMS</div>
                <div className={`space-y-0.5 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <div>• Instagram / Reels</div>
                  <div>• LinkedIn</div>
                  <div>• YouTube / Shorts</div>
                  <div>• Meta Business Suite</div>
                  <div>• Pinterest, Twitter/X</div>
                </div>
              </div>
              <div>
                <div className={`font-bold mb-1 ${isDarkMode ? 'text-cyan-300' : 'text-sky-900'}`}>TOOLS</div>
                <div className={`space-y-0.5 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <div>• Adobe Premiere Pro</div>
                  <div>• Adobe After Effects</div>
                  <div>• DaVinci Resolve</div>
                  <div>• Canva</div>
                  <div>• YouTube Studio</div>
                </div>
              </div>
              <div>
                <div className={`font-bold mb-1 ${isDarkMode ? 'text-cyan-300' : 'text-sky-900'}`}>CONTENT</div>
                <div className={`space-y-0.5 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <div>• Short-Form Video (9:16)</div>
                  <div>• Hook Writing (3s Rule)</div>
                  <div>• Brand Storytelling</div>
                  <div>• Content Calendars</div>
                  <div>• End-to-End Production</div>
                </div>
              </div>
              <div>
                <div className={`font-bold mb-1 ${isDarkMode ? 'text-cyan-300' : 'text-sky-900'}`}>STRATEGY</div>
                <div className={`space-y-0.5 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <div>• Content Psychology</div>
                  <div>• Audience Retention</div>
                  <div>• Trend Adaptation</div>
                  <div>• Engagement Growth</div>
                  <div>• Brand Positioning</div>
                </div>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-5">
            <h3
              className={`font-mono text-xs uppercase tracking-widest font-bold flex items-center gap-2 ${
                isDarkMode ? 'text-cyan-400' : 'text-sky-800'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>WORK EXPERIENCE</span>
            </h3>

            {liveExperiences && liveExperiences.length > 0 ? (
              liveExperiences.map((exp, idx) => {
                const points =
                  exp.highlights && exp.highlights.length > 0
                    ? exp.highlights
                    : exp.responsibilities && exp.responsibilities.length > 0
                      ? exp.responsibilities
                      : exp.points || [];
                const period = exp.timelinePosition || exp.period || exp.durationLabel || '';
                const badge = exp.badge || exp.employmentType || '';
                const theme = EXPERIENCE_COLOR_STYLES[idx % EXPERIENCE_COLOR_STYLES.length];

                return (
                  <div
                    key={exp.id || idx}
                    className={`resume-job-block space-y-1.5 border-l-2 pl-4 py-0.5 ${
                      isDarkMode ? theme.borderDark : theme.borderLight
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className={`font-syne font-bold text-sm sm:text-base ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                        {exp.role}
                      </div>
                      <div
                        className={`font-mono text-xs font-semibold whitespace-nowrap flex-shrink-0 uppercase ${
                          isDarkMode ? theme.textDark : theme.textLight
                        }`}
                      >
                        {period}
                      </div>
                    </div>
                    <div className={`font-mono text-xs ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {exp.company} {badge ? `• ${badge}` : ''}
                    </div>
                    {points && points.length > 0 && (
                      <ul
                        className={`list-disc list-inside text-xs sm:text-[13px] space-y-1 font-light leading-relaxed ${
                          isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        {points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-xs text-zinc-500 font-mono py-2">No verified milestones registered yet.</div>
            )}
          </div>

          {/* Key Achievements */}
          <div className="resume-section-block">
            <h3
              className={`font-mono text-xs uppercase tracking-widest font-bold mb-2.5 flex items-center gap-2 ${
                isDarkMode ? 'text-cyan-400' : 'text-sky-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>KEY ACHIEVEMENTS</span>
            </h3>
            <div
              className={`p-4 rounded-xl border space-y-2 text-xs sm:text-[13px] ${
                isDarkMode ? 'bg-zinc-900/50 border-white/5 text-zinc-300' : 'bg-zinc-50/80 border-zinc-200 text-zinc-700'
              }`}
            >
              <div>
                • <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>@theritiksoni:</strong> Grew personal Instagram page with niche,{' '}
                <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>high-retention content</strong> centered on psychology and self-improvement.
              </div>
              <div>
                • <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>@thesameerap:</strong> Scaled a second Instagram page, demonstrating ability to{' '}
                <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>build and manage distinct brand identities</strong>.
              </div>
              <div>
                • <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Brand Contracts:</strong> Secured paid content creation contracts (
                <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Yukio Co-Living</strong>) and delivered commercial edits for{' '}
                <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>Arentech, Reliance, and Red Bull</strong> based purely on{' '}
                <strong className={`font-semibold ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>organic content quality and reach</strong>.
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="resume-section-block">
            <h3
              className={`font-mono text-xs uppercase tracking-widest font-bold mb-2.5 flex items-center gap-2 ${
                isDarkMode ? 'text-cyan-400' : 'text-sky-800'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>EDUCATION</span>
            </h3>
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs ${
                isDarkMode ? 'bg-zinc-900/50 border-white/5' : 'bg-zinc-50/80 border-zinc-200'
              }`}
            >
              <div>
                <div className={`font-syne font-bold text-sm ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                  Bachelor of Computer Applications (BCA)
                </div>
                <div className={isDarkMode ? 'text-cyan-400' : 'text-sky-700 font-semibold'}>ITM University</div>
              </div>
              <div className="sm:text-right flex-shrink-0">
                <div className={isDarkMode ? 'text-zinc-300' : 'text-zinc-800 font-semibold'}>Score: 78%</div>
                <div className="text-zinc-500">2020 — 2023</div>
              </div>
            </div>
          </div>

          {/* Bottom Quick Actions Strip */}
          <div
            className={`mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs no-print ${
              isDarkMode ? 'border-white/10 text-zinc-400' : 'border-zinc-200 text-zinc-600'
            }`}
          >
            <div className="flex items-center gap-2 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{footerStatusText}</span>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-end">
              <button
                type="button"
                onClick={onCopyEmail}
                data-cursor="COPY"
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs transition-all duration-200 ${
                  isDarkMode
                    ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-white/10'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-300'
                }`}
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Mail className="w-3.5 h-3.5 text-sky-600" />}
                <span>{copiedEmail ? 'COPIED!' : 'COPY EMAIL'}</span>
              </button>

              <button
                type="button"
                onClick={onDownload}
                data-cursor="PRINT"
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs transition-all duration-200 ${
                  isDarkMode
                    ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-white/10'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-300'
                }`}
              >
                <Printer className="w-3.5 h-3.5 text-zinc-500" />
                <span>PRINT / PDF</span>
              </button>

              <a
                href="/Ritik_Soni_Resume.pdf"
                download="Ritik_Soni_Resume.pdf"
                data-cursor="DOWNLOAD"
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all duration-200 active:scale-95"
              >
                <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
