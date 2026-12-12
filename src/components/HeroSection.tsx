import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Battery,
  ChevronLeft,
  ChevronRight,
  Download,
  SlidersHorizontal,
  Thermometer,
  BellOff,
  Sun,
  ShieldCheck,
} from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '../config/siteConfig';

type GameProfile = 'Free Fire India' | 'Free Fire MAX';

export const HeroSection: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeProfile, setActiveProfile] = useState<GameProfile>('Free Fire MAX');
  const [dndActive, setDndActive] = useState(true);
  const [brightnessLocked, setBrightnessLocked] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const [sceneImgError, setSceneImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24 bg-[#060911]"
    >
      {/* Background visual layer: generated obsidian architectural backdrop + electric blue/violet lighting */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {!heroImgError && (
          <img
            src={ASSETS.heroBackdrop}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="w-full h-full object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060911]/86 via-[#060911]/72 to-[#060911]" />
        <div className="absolute inset-0 tech-grid-bg opacity-50" />
        {/* Electric blue and subtle purple lighting accents */}
        <div className="absolute -top-24 right-[6%] w-[560px] h-[420px] rounded-full bg-blue-600/20 blur-[135px]" />
        <div className="absolute top-[20%] right-[16%] w-[380px] h-[300px] rounded-full bg-cyan-400/14 blur-[110px]" />
        <div className="absolute top-[40%] -left-24 w-[420px] h-[320px] rounded-full bg-violet-600/12 blur-[125px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Value Proposition & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Unboxed metadata line — clean typography without pill clutter */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-cyan-300/95 mb-5">
              <span>Android Gaming Companion</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">Free Fire India &amp; Free Fire MAX</span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-white max-w-2xl">
              TAKE YOUR MOBILE{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                GAMING FURTHER.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Optimize your gaming experience with AIM FORGE PRO — a companion built for mobile
              gamers who want better control over their device settings.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.apkDownloadUrl}
                download={SITE_CONFIG.apkSuggestedFilename}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-[0_0_32px_-6px_rgba(37,99,235,0.8)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060911]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download APK</span>
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 hover:border-cyan-400/50 rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060911]"
              >
                <span>Explore Features</span>
              </a>
            </div>

            <p className="mt-5 font-mono text-xs text-slate-400 tabular-nums">
              {SITE_CONFIG.platform} {SITE_CONFIG.format}{' '}
              <span aria-hidden="true" className="mx-1.5 text-slate-600">/</span> v{SITE_CONFIG.version}{' '}
              <span aria-hidden="true" className="mx-1.5 text-slate-600">/</span> Approx. 16 MB{' '}
              <span aria-hidden="true" className="mx-1.5 text-slate-600">/</span> Direct Download
            </p>
          </motion.div>

          {/* Right Column: Original Interactive CSS Landscape Smartphone Mockup with Gaming Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[615px]">
              {/* Backlighting halo behind chassis */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/25 via-cyan-400/18 to-violet-500/20 blur-2xl opacity-80"
              />

              {/* Anodized Aluminum Smartphone Chassis (Landscape Gaming Orientation) */}
              <div className="relative rounded-[1.85rem] sm:rounded-[2.1rem] p-[6px] sm:p-[8px] bg-gradient-to-b from-slate-500/75 via-slate-800 to-slate-900 shadow-[0_30px_75px_-18px_rgba(0,0,0,0.95)] border border-slate-700/65">
                {/* Physical top-edge volume & power buttons */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-[3px] left-24 w-12 h-[3px] rounded-t bg-slate-500/80"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-[3px] left-40 w-8 h-[3px] rounded-t bg-slate-500/80"
                />

                {/* Inner OLED Display Bezel (min-h ensures zero clipping on narrow 360px phones) */}
                <div className="relative min-h-[278px] sm:min-h-0 sm:aspect-[16/10] w-full rounded-[1.4rem] sm:rounded-[1.6rem] overflow-hidden bg-[#070B14] border border-slate-950">
                  {/* Tactical Game Scene Backdrop */}
                  {!sceneImgError ? (
                    <img
                      src={ASSETS.showcaseGameScene}
                      alt="Illustrative mobile battle royale match environment behind the AIM FORGE PRO Gaming Sidebar"
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setSceneImgError(true)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0B172A] via-[#0F1E38] to-[#070C18]" />
                  )}

                  {/* Measured contrast scrim + subtle OLED glass reflection */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#050811]/78 via-[#050811]/20 to-[#050811]/45"
                  />
                  <div aria-hidden="true" className="absolute inset-0 oled-sheen pointer-events-none" />

                  {/* Subtle camera punch-hole & speaker slit on right bezel edge */}
                  <div
                    aria-hidden="true"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-black border border-slate-700/80"
                  />

                  {/* Minimal non-intrusive profile cue on top right */}
                  <div className="absolute top-3 right-4 text-right pointer-events-none select-none">
                    <span className="text-[11px] font-medium tracking-wide text-slate-100/85 drop-shadow">
                      {activeProfile}
                    </span>
                  </div>

                  {/* Interactive Edge Pull Handle when sidebar is collapsed */}
                  {!sidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      aria-label="Open Gaming Sidebar preview"
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center gap-1 pl-1.5 pr-2 py-4 rounded-r-xl bg-[#091224]/92 border-y border-r border-cyan-400/50 text-cyan-300 hover:bg-blue-600/30 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {/* AIM FORGE PRO Interactive Gaming Sidebar Overlay */}
                  <div
                    className={`absolute top-2 bottom-2 left-2 sm:top-2.5 sm:bottom-2.5 sm:left-2.5 z-20 w-[218px] sm:w-[258px] rounded-xl sm:rounded-2xl bg-[#070D1B]/94 backdrop-blur-xl border border-blue-400/35 shadow-[0_12px_40px_rgba(0,0,0,0.78)] flex flex-col justify-between p-2.5 sm:p-3.5 transition-transform duration-200 ease-out ${
                      sidebarOpen ? 'translate-x-0' : '-translate-x-[285px]'
                    }`}
                  >
                    {/* Sidebar Header & Vitals */}
                    <div>
                      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
                        <div className="min-w-0">
                          <p className="font-display text-[11px] sm:text-xs font-bold tracking-[0.08em] text-white truncate">
                            AIM FORGE <span className="text-cyan-400">PRO</span>
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">Gaming Sidebar</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSidebarOpen(false)}
                          aria-label="Collapse Gaming Sidebar preview"
                          className="w-7 h-7 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Device Vitals: Battery & Temperature ONLY */}
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                        <div className="rounded-lg sm:rounded-xl bg-slate-900/90 border border-slate-800 p-2 sm:p-2.5">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <Battery className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                            <span>Battery</span>
                          </div>
                          <p className="mt-0.5 sm:mt-1 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                            78%
                          </p>
                        </div>

                        <div className="rounded-lg sm:rounded-xl bg-slate-900/90 border border-slate-800 p-2 sm:p-2.5">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <Thermometer className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                            <span>Temp</span>
                          </div>
                          <p className="mt-0.5 sm:mt-1 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                            {activeProfile === 'Free Fire MAX' ? '37.2°C' : '35.8°C'}
                          </p>
                        </div>
                      </div>

                      {/* Profile Switcher inside Sidebar */}
                      <div className="mt-2 sm:mt-3">
                        <p className="text-[10px] font-medium text-slate-400 mb-1">Active Profile Guide</p>
                        <div className="grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-slate-950/90 border border-slate-800">
                          {(['Free Fire India', 'Free Fire MAX'] as const).map((profile) => (
                            <button
                              key={profile}
                              type="button"
                              onClick={() => setActiveProfile(profile)}
                              className={`px-2 py-1 sm:py-1.5 rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                                activeProfile === profile
                                  ? 'bg-blue-600 text-white'
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {profile === 'Free Fire India' ? 'FF India' : 'FF MAX'}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Quick Companion Controls */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDndActive((prev) => !prev)}
                          aria-pressed={dndActive}
                          className={`flex items-center gap-1.5 px-2 py-1.5 sm:px-2.5 sm:py-2 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            dndActive
                              ? 'bg-blue-500/18 border-blue-400/45 text-cyan-200'
                              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <BellOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">Focus DND</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setBrightnessLocked((prev) => !prev)}
                          aria-pressed={brightnessLocked}
                          className={`flex items-center gap-1.5 px-2 py-1.5 sm:px-2.5 sm:py-2 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            brightnessLocked
                              ? 'bg-violet-500/18 border-violet-400/45 text-violet-200'
                              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Sun className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">Screen Lock</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-slate-900/65 text-[10px] text-slate-300">
                        <span className="flex items-center gap-1.5 truncate">
                          <SlidersHorizontal className="w-3 h-3 text-cyan-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {activeProfile === 'Free Fire MAX'
                              ? 'Standard · Thermal Watch'
                              : 'Smooth · Balanced Mode'}
                          </span>
                        </span>
                        <ShieldCheck className="w-3 h-3 text-blue-400 shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transparent Illustrative Label & Interactive Cue */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
                <span>Illustrative concept mockup of the in-game Gaming Sidebar.</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen((prev) => !prev)}
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  {sidebarOpen ? 'Hide sidebar preview' : 'Show sidebar preview'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Feature Highlights Strip below hero split */}
        <div className="mt-16 lg:mt-20 pt-8 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-sm font-semibold text-cyan-400">01. Gaming Sidebar</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Slide open an unobtrusive overlay during matches to check battery, temperature, and quick companion shortcuts.
            </p>
          </div>

          <div className="md:border-l md:border-slate-800/80 md:pl-8">
            <p className="font-display text-sm font-semibold text-blue-400">02. Device Optimization</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Review structured graphics, refresh rate, and system performance mode recommendations matched to your phone.
            </p>
          </div>

          <div className="md:border-l md:border-slate-800/80 md:pl-8">
            <p className="font-display text-sm font-semibold text-violet-400">03. Performance Insights</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Keep an eye on live thermal behavior and power levels so you can tune settings sensibly for longer sessions.
            </p>
          </div>
        </div>
      </div>

      {/* Subtle hairline bottom transition */}
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[1px] electric-hairline opacity-40" />
    </section>
  );
};
