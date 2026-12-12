import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Battery,
  BellOff,
  ChevronRight,
  Flame,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Thermometer,
} from 'lucide-react';
import { ASSETS } from '../config/siteConfig';

type ShowcaseScreenId = 'home' | 'sidebar' | 'optimization' | 'vitals';

interface ShowcaseScreenMeta {
  id: ShowcaseScreenId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

const SHOWCASE_SCREENS: ShowcaseScreenMeta[] = [
  {
    id: 'home',
    index: '01',
    title: 'App Home Screen',
    subtitle: 'Central Companion Hub',
    description:
      'Start from a clean dashboard where you choose between your Free Fire India and Free Fire MAX guidance profiles, prepare the Gaming Sidebar, and inspect battery and temperature status before launching.',
    highlights: [
      'Separate profile cards for Free Fire India and Free Fire MAX',
      'Direct toggle to prepare the Gaming Sidebar overlay',
      'Quick at-a-glance battery percentage and temperature summary',
    ],
  },
  {
    id: 'sidebar',
    index: '02',
    title: 'Gaming Sidebar',
    subtitle: 'In-Match Slide-Out Overlay',
    description:
      'Swipe out a compact translucent panel during gameplay to view live battery percentage and device temperature, switch profile checklists, or access distraction controls without leaving your match.',
    highlights: [
      'Compact side drawer designed to stay clear of thumb combat zones',
      'Shows current battery percentage and device temperature clearly',
      'Quick access to Focus DND and screen brightness lock cues',
    ],
  },
  {
    id: 'optimization',
    index: '03',
    title: 'Device Optimization Section',
    subtitle: 'Hardware-Aware Settings Guide',
    description:
      'Browse structured recommendations for Graphics Quality, High FPS where supported, Experimental Frame Rate Boost where available, Performance Mode, and display Refresh Rate guidance.',
    highlights: [
      'Clear checklists adapted for your selected Free Fire edition',
      'Plain-language notes on which options depend on phone model & Android version',
      'Does not alter game files or make unsupported performance promises',
    ],
  },
  {
    id: 'vitals',
    index: '04',
    title: 'Battery & Temperature Info',
    subtitle: 'Thermal & Power Visibility',
    description:
      'Inspect detailed battery percentage and temperature readouts alongside straightforward thermal comfort thresholds so you can spot heat buildup early during longer play sessions.',
    highlights: [
      'Clear numeric battery percentage and Celsius temperature readout',
      'Visual thermal zones: Cool, Warm, and High Heat awareness',
      'Practical tips for maintaining steadier device temperatures',
    ],
  },
];

export const ShowcaseSection: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<ShowcaseScreenId>('home');
  const [sceneError, setSceneError] = useState(false);

  const currentIdx = SHOWCASE_SCREENS.findIndex((s) => s.id === activeScreen);
  const activeMeta = SHOWCASE_SCREENS[currentIdx] ?? SHOWCASE_SCREENS[0];

  const handleStep = (delta: number) => {
    const nextIdx = (currentIdx + delta + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length;
    setActiveScreen(SHOWCASE_SCREENS[nextIdx].id);
  };

  return (
    <section id="showcase" className="relative py-20 lg:py-28 bg-[#060911]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">App Showcase</p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Inside the AIM FORGE PRO interface.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Explore four illustrative concept mockups showing how AIM FORGE PRO organizes your
              home dashboard, in-game Gaming Sidebar, device optimization guidance, and battery &amp;
              temperature monitoring.
            </p>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xs lg:text-right">
            Illustrative UI mockups created to demonstrate app layout and functionality — not actual
            screenshots of the finished app.
          </p>
        </div>

        {/* Interactive Screen Selector Tabs */}
        <div
          role="tablist"
          aria-label="App Showcase Mockups"
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#0B1120] border border-slate-800/90"
        >
          {SHOWCASE_SCREENS.map((screen) => {
            const isSelected = activeScreen === screen.id;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveScreen(screen.id)}
                className={`px-4 py-3 rounded-xl text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'bg-blue-600/20 border border-blue-400/50 text-white'
                    : 'bg-transparent border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/70'
                }`}
              >
                <span className="block font-mono text-[11px] text-cyan-400 tabular-nums">
                  {screen.index}.
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold truncate">
                  {screen.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Spotlight Showcase Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Original CSS Smartphone Mockup */}
          <div className="lg:col-span-7 flex justify-center">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex flex-col items-center"
            >
              {/* Soft electric blue aura behind phone */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-blue-600/18 blur-[90px] pointer-events-none"
              />

              {activeScreen === 'sidebar' ? (
                /* Landscape Smartphone Mockup for In-Game Gaming Sidebar */
                <div className="relative w-full max-w-[565px] rounded-[1.85rem] sm:rounded-[2.05rem] p-[6px] sm:p-[8px] bg-gradient-to-b from-slate-500/75 via-slate-800 to-slate-900 border border-slate-700/65 shadow-[0_26px_68px_-16px_rgba(0,0,0,0.92)]">
                  <div className="relative min-h-[272px] sm:min-h-0 sm:aspect-[16/10] w-full rounded-[1.4rem] sm:rounded-[1.6rem] overflow-hidden bg-[#070B14] border border-slate-950">
                    {!sceneError ? (
                      <img
                        src={ASSETS.showcaseGameScene}
                        alt="Illustrative landscape game backdrop behind the Gaming Sidebar mockup"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setSceneError(true)}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#0B172A] to-[#060911]" />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#050811]/82 via-[#050811]/25 to-[#050811]/45"
                    />
                    <div aria-hidden="true" className="absolute inset-0 oled-sheen pointer-events-none" />

                    {/* Sidebar Drawer Overlay */}
                    <div className="absolute top-2.5 bottom-2.5 left-2.5 sm:top-3 sm:bottom-3 sm:left-3 w-[218px] sm:w-[255px] rounded-xl sm:rounded-2xl bg-[#070E1E]/94 backdrop-blur-xl border border-cyan-400/35 p-3 sm:p-3.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                          <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.07em] text-white">
                            AIM FORGE <span className="text-cyan-400">PRO</span>
                          </span>
                          <span className="text-[10px] text-cyan-300">Sidebar</span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-2.5 sm:mt-3">
                          <div className="rounded-lg sm:rounded-xl bg-slate-900/90 border border-slate-800 p-2 sm:p-2.5">
                            <div className="flex items-center gap-1 text-[10px] text-slate-400">
                              <Battery className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                              <span>Battery</span>
                            </div>
                            <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                              78%
                            </p>
                          </div>
                          <div className="rounded-lg sm:rounded-xl bg-slate-900/90 border border-slate-800 p-2 sm:p-2.5">
                            <div className="flex items-center gap-1 text-[10px] text-slate-400">
                              <Thermometer className="w-3 h-3 text-blue-400" aria-hidden="true" />
                              <span>Temp</span>
                            </div>
                            <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                              36.4°C
                            </p>
                          </div>
                        </div>

                        <div className="mt-2.5 sm:mt-3 rounded-lg sm:rounded-xl bg-blue-500/12 border border-blue-400/30 p-2 sm:p-2.5">
                          <p className="text-[10px] text-slate-400">Selected Profile</p>
                          <p className="mt-0.5 text-xs font-semibold text-white">Free Fire MAX</p>
                          <p className="text-[10px] text-cyan-300">Standard · 90Hz Guidance</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-800">
                        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[10px] text-slate-200">
                          <BellOff className="w-3 h-3 text-cyan-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">DND Cue</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[10px] text-slate-200">
                          <Sun className="w-3 h-3 text-violet-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">Luminance</span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-3 right-4 text-[10px] font-medium text-slate-200/80">
                      Illustrative Gameplay View
                    </div>
                  </div>
                </div>
              ) : (
                /* Portrait Android Smartphone Mockup for Home, Device Optimization, and Battery & Temp */
                <div className="relative w-full max-w-[314px] rounded-[2.6rem] p-[8px] bg-gradient-to-b from-slate-500/75 via-slate-800 to-slate-900 border border-slate-700/65 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.95)]">
                  {/* Side Hardware Buttons */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-[3px] top-28 w-[3px] h-14 rounded-r bg-slate-500/80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-[3px] top-46 w-[3px] h-9 rounded-r bg-slate-500/80"
                  />

                  {/* OLED Portrait Screen */}
                  <div className="relative rounded-[2.15rem] bg-[#070C18] border border-slate-950 overflow-hidden min-h-[550px] flex flex-col">
                    <div aria-hidden="true" className="absolute inset-0 oled-sheen pointer-events-none z-10" />

                    {/* Top Android Status Bar + Camera Punch-Hole */}
                    <div className="flex items-center justify-between px-5 pt-3.5 pb-2 text-[11px] font-mono text-slate-300 tabular-nums">
                      <span>21:40</span>
                      <div
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full bg-black border border-slate-800"
                      />
                      <span>78%</span>
                    </div>

                    {/* Screen Body */}
                    <div className="flex-1 px-4 pb-3 pt-2 flex flex-col justify-between relative z-20">
                      {activeScreen === 'home' && (
                        <div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-display text-sm font-bold tracking-[0.06em] text-white">
                                AIM FORGE <span className="text-cyan-400">PRO</span>
                              </p>
                              <p className="text-[11px] text-slate-400">Gaming Companion Hub</p>
                            </div>
                            <ShieldCheck className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                          </div>

                          {/* Live Summary Row */}
                          <button
                            type="button"
                            onClick={() => setActiveScreen('vitals')}
                            className="mt-4 w-full grid grid-cols-2 gap-2.5 text-left cursor-pointer group"
                            aria-label="Inspect Battery and Temperature mockup screen"
                          >
                            <div className="rounded-xl bg-[#0D1528] border border-slate-800 group-hover:border-cyan-400/40 transition-colors p-3">
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                <Battery className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                                <span>Battery</span>
                              </div>
                              <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                                78%
                              </p>
                              <p className="text-[10px] text-slate-400">Unplugged</p>
                            </div>
                            <div className="rounded-xl bg-[#0D1528] border border-slate-800 group-hover:border-blue-400/40 transition-colors p-3">
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                <Thermometer className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                                <span>Temp</span>
                              </div>
                              <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                                36.4°C
                              </p>
                              <p className="text-[10px] text-cyan-300">Cool Range</p>
                            </div>
                          </button>

                          {/* Sidebar Control Row (interactive jump to Sidebar screen) */}
                          <button
                            type="button"
                            onClick={() => setActiveScreen('sidebar')}
                            className="mt-3.5 w-full rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-500/12 border border-blue-400/35 hover:border-cyan-300/60 transition-colors p-3.5 flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <Layers className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
                              <div>
                                <p className="text-xs font-semibold text-white">Gaming Sidebar</p>
                                <p className="text-[10px] text-slate-300">Tap to preview overlay</p>
                              </div>
                            </div>
                            <div className="w-9 h-5 rounded-full bg-blue-500 p-0.5 flex justify-end">
                              <div className="w-4 h-4 rounded-full bg-white" />
                            </div>
                          </button>

                          {/* Game Profiles */}
                          <p className="mt-4 text-[11px] font-medium text-slate-400">
                            Select Free Fire Profile
                          </p>
                          <div className="mt-2 space-y-2">
                            <button
                              type="button"
                              onClick={() => setActiveScreen('optimization')}
                              className="w-full rounded-xl bg-[#0D1528] border border-slate-800 hover:border-cyan-400/40 transition-colors p-3 flex items-center justify-between text-left cursor-pointer"
                            >
                              <div className="flex items-center gap-2.5">
                                <Flame className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                                <div>
                                  <p className="text-xs font-semibold text-white">Free Fire India</p>
                                  <p className="text-[10px] text-slate-400">Smooth &amp; Balanced guide</p>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveScreen('optimization')}
                              className="w-full rounded-xl bg-[#0D1528] border border-blue-500/40 hover:border-cyan-300/60 transition-colors p-3 flex items-center justify-between text-left cursor-pointer"
                            >
                              <div className="flex items-center gap-2.5">
                                <Flame className="w-4 h-4 text-violet-400" aria-hidden="true" />
                                <div>
                                  <p className="text-xs font-semibold text-white">Free Fire MAX</p>
                                  <p className="text-[10px] text-cyan-300">HD Texture &amp; Thermal guide</p>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}

                      {activeScreen === 'optimization' && (
                        <div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-display text-sm font-bold text-white">
                                Device Optimization
                              </p>
                              <p className="text-[11px] text-cyan-300">Free Fire MAX · Mid-Range</p>
                            </div>
                            <SlidersHorizontal className="w-4 h-4 text-blue-400" aria-hidden="true" />
                          </div>

                          <div className="mt-4 space-y-2.5">
                            {[
                              { label: 'Graphics Quality', value: 'Standard (Shadows Off)' },
                              { label: 'High FPS Setting', value: 'Enable if supported' },
                              { label: 'Frame Rate Boost', value: 'Experimental · Optional' },
                              { label: 'Performance Mode', value: 'OEM Game Mode On' },
                              { label: 'Refresh Rate Guide', value: '90Hz Panel Target' },
                            ].map((row) => (
                              <div
                                key={row.label}
                                className="rounded-xl bg-[#0D1528] border border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2"
                              >
                                <span className="text-[11px] text-slate-300">{row.label}</span>
                                <span className="text-[11px] font-medium text-cyan-300 text-right">
                                  {row.value}
                                </span>
                              </div>
                            ))}
                          </div>

                          <p className="mt-3.5 text-[10px] leading-relaxed text-slate-400 px-1">
                            Options depend on phone model, Android version, and game version. No
                            game files are altered and no guaranteed FPS increase is claimed.
                          </p>
                        </div>
                      )}

                      {activeScreen === 'vitals' && (
                        <div>
                          <p className="font-display text-sm font-bold text-white">
                            Battery &amp; Temperature
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Live Device Power &amp; Thermal Overview
                          </p>

                          {/* Battery Telemetry Panel */}
                          <div className="mt-4 rounded-2xl bg-[#0D1528] border border-slate-800 p-4">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                                <Battery className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                                Battery Level
                              </span>
                              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                                78%
                              </span>
                            </div>
                            <div className="mt-3 h-2.5 w-full rounded-full bg-slate-950 overflow-hidden">
                              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
                            </div>
                            <p className="mt-2.5 text-[10px] text-slate-400">
                              Charging state: Discharging · Sufficient headroom for ranked play
                            </p>
                          </div>

                          {/* Temperature Telemetry Panel */}
                          <div className="mt-3 rounded-2xl bg-[#0D1528] border border-blue-500/35 p-4">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                                <Thermometer className="w-4 h-4 text-blue-400" aria-hidden="true" />
                                Device Temperature
                              </span>
                              <span className="font-mono text-2xl font-bold text-cyan-300 tabular-nums">
                                36.4°C
                              </span>
                            </div>
                            <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px] font-mono tabular-nums">
                              <div className="rounded-lg bg-cyan-500/15 border border-cyan-400/40 px-2 py-1.5 text-center text-cyan-200">
                                Cool
                              </div>
                              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2 py-1.5 text-center text-slate-400">
                                Warm
                              </div>
                              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2 py-1.5 text-center text-slate-400">
                                Hot
                              </div>
                            </div>
                            <p className="mt-2.5 text-[10px] leading-relaxed text-slate-400">
                              Tip: Avoid playing while fast-charging to prevent extra battery heat.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Interactive Bottom App Tab Bar + Android Gesture Indicator */}
                      <div className="mt-4">
                        <div className="pt-2.5 border-t border-slate-800/90 grid grid-cols-3 text-center text-[10px] font-medium">
                          <button
                            type="button"
                            onClick={() => setActiveScreen('home')}
                            className={`py-1 rounded cursor-pointer transition-colors ${
                              activeScreen === 'home' ? 'text-cyan-400 font-semibold' : 'text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            Home
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveScreen('optimization')}
                            className={`py-1 rounded cursor-pointer transition-colors ${
                              activeScreen === 'optimization' ? 'text-cyan-400 font-semibold' : 'text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            Optimize
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveScreen('vitals')}
                            className={`py-1 rounded cursor-pointer transition-colors ${
                              activeScreen === 'vitals' ? 'text-cyan-400 font-semibold' : 'text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            Device Info
                          </button>
                        </div>
                        <div aria-hidden="true" className="mt-2 flex justify-center">
                          <div className="w-24 h-1 rounded-full bg-slate-700/80" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-4 text-xs text-slate-400 text-center">
                Illustrative concept mockup ({activeMeta.title}) — not an actual app screenshot.
              </p>
            </motion.div>
          </div>

          {/* Right: Screen Explanation & Highlights */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-7 sm:p-8">
              <p className="font-mono text-xs font-medium text-cyan-400 tabular-nums">
                Screen {activeMeta.index} of 04 · {activeMeta.subtitle}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {activeMeta.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {activeMeta.description}
              </p>

              <ul className="mt-6 space-y-3 pt-6 border-t border-slate-800/80">
                {activeMeta.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-4 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="text-slate-300 hover:text-white font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  ← Previous
                </button>
                <span className="text-slate-500 hidden sm:inline">Interactive mockup</span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  Next screen →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
