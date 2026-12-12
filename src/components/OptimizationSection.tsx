import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Check } from 'lucide-react';
import { ASSETS } from '../config/siteConfig';

type GameEdition = 'free-fire-india' | 'free-fire-max';
type DeviceTier = 'entry' | 'mid' | 'flagship';

interface GuidanceProfile {
  summaryGraphics: string;
  summaryRefresh: string;
  summaryFocus: string;
  graphicsQuality: string;
  highFps: string;
  frameRateBoost: string;
  performanceMode: string;
  refreshRate: string;
  deviceNotes: string;
}

const GUIDANCE_MATRIX: Record<GameEdition, Record<DeviceTier, GuidanceProfile>> = {
  'free-fire-india': {
    entry: {
      summaryGraphics: 'Smooth',
      summaryRefresh: '60Hz',
      summaryFocus: 'Thermal Stability',
      graphicsQuality: 'Smooth graphics recommended to keep frame pacing steady and lower GPU heat.',
      highFps: 'Keep on Normal by default; test High FPS only if supported in-game and temperatures stay comfortable.',
      frameRateBoost: 'Not recommended on entry-level chipsets unless explicitly supported without excess heating.',
      performanceMode: 'Use standard or balanced system mode; disable heavy background sync while playing.',
      refreshRate: '60Hz display setting recommended to match hardware headroom and preserve battery.',
      deviceNotes: 'Lower shadow detail and keep at least 15–20% free internal storage for smooth asset loading.',
    },
    mid: {
      summaryGraphics: 'Standard',
      summaryRefresh: '60–90Hz',
      summaryFocus: 'Balanced Clarity',
      graphicsQuality: 'Standard graphics provide clear target visibility while maintaining reliable thermal balance.',
      highFps: 'Enable High FPS in Free Fire settings where your device model and game build allow it.',
      frameRateBoost: 'Experimental Frame Rate Boost can be tested on supported OEMs; revert if phone warms rapidly.',
      performanceMode: 'Enable your phone’s built-in Game Mode or Balanced Performance Mode before launching.',
      refreshRate: 'Set display refresh rate to 90Hz where supported, or lock to 60Hz for longer battery life.',
      deviceNotes: 'Disable adaptive brightness during matches so screen luminance stays consistent in bright zones.',
    },
    flagship: {
      summaryGraphics: 'Standard / Ultra',
      summaryRefresh: '90–120Hz',
      summaryFocus: 'High Responsiveness',
      graphicsQuality: 'Standard or Ultra graphics with crisp resolution depending on whether you prefer clarity or lower heat.',
      highFps: 'High FPS setting recommended where supported by the current Free Fire India build.',
      frameRateBoost: 'Experimental Frame Rate Boost may be available on select high-refresh flagship devices.',
      performanceMode: 'Use manufacturer Performance / Gaming Mode during ranked sessions while watching device temperature.',
      refreshRate: '90Hz or 120Hz panel mode recommended if supported by your screen and battery budget.',
      deviceNotes: 'Flagship SoCs still throttle if played while fast-charging; play unplugged for steadier thermals.',
    },
  },
  'free-fire-max': {
    entry: {
      summaryGraphics: 'Smooth',
      summaryRefresh: '60Hz',
      summaryFocus: 'Lower GPU Load',
      graphicsQuality: 'Smooth graphics strongly recommended due to Free Fire MAX’s heavier textures and visual effects.',
      highFps: 'Start at Normal; test High FPS only when your device supports it and stays below 40°C.',
      frameRateBoost: 'Usually unavailable or thermally demanding on entry-level hardware; prioritize stability first.',
      performanceMode: 'Balanced mode with notifications silenced via Do Not Disturb to reduce mid-match interruptions.',
      refreshRate: '60Hz recommended for predictable input pacing and lower battery drain.',
      deviceNotes: 'Turn off optional HD lobby effects and extra MAX visual animations if you notice stutters.',
    },
    mid: {
      summaryGraphics: 'Smooth / Standard',
      summaryRefresh: '60–90Hz',
      summaryFocus: 'Balanced Thermal',
      graphicsQuality: 'Smooth or Standard graphics—disable extra shadows if you prioritize steadier combat responsiveness.',
      highFps: 'Enable High FPS inside Free Fire MAX settings wherever supported by your phone and game version.',
      frameRateBoost: 'Experimental Frame Rate Boost can be evaluated where available; monitor temperature closely.',
      performanceMode: 'Enable Android / OEM Game Mode or Performance Mode for priority foreground scheduling.',
      refreshRate: '90Hz display mode where available; step down to 60Hz if playing extended multi-hour sessions.',
      deviceNotes: 'Free Fire MAX uses larger shader caches—keep battery above 20% to avoid system power-saver throttling.',
    },
    flagship: {
      summaryGraphics: 'Standard / Ultra',
      summaryRefresh: '90–120Hz',
      summaryFocus: 'Visual & Cooling Balance',
      graphicsQuality: 'Standard or Ultra with high resolution; toggle shadows off for competitive clarity and cooler operation.',
      highFps: 'Enable High FPS where supported by the game build and Android firmware.',
      frameRateBoost: 'Experimental Frame Rate Boost available on select flagship models with supported display pipelines.',
      performanceMode: 'Performance Mode recommended for competitive play; keep an eye on the Temperature Monitor.',
      refreshRate: '90Hz or 120Hz panel guidance aligned with supported OEM per-app refresh controls.',
      deviceNotes: 'Pair high refresh rate guidance with moderate screen brightness (65–80%) to curb thermal buildup.',
    },
  },
};

const OPTIMIZATION_PILLARS: Array<{
  key:
    | 'graphicsQuality'
    | 'highFps'
    | 'frameRateBoost'
    | 'performanceMode'
    | 'refreshRate'
    | 'deviceNotes';
  index: string;
  title: string;
}> = [
  { key: 'graphicsQuality', index: '01', title: 'Graphics Quality Recommendations' },
  { key: 'highFps', index: '02', title: 'High FPS Settings (Where Supported)' },
  { key: 'frameRateBoost', index: '03', title: 'Experimental Frame Rate Boost (Where Available)' },
  { key: 'performanceMode', index: '04', title: 'Performance Mode Recommendations' },
  { key: 'refreshRate', index: '05', title: 'Refresh Rate Guidance' },
  { key: 'deviceNotes', index: '06', title: 'Device-Specific Recommendations' },
];

export const OptimizationSection: React.FC = () => {
  const [edition, setEdition] = useState<GameEdition>('free-fire-max');
  const [tier, setTier] = useState<DeviceTier>('mid');
  const [hardwareImgError, setHardwareImgError] = useState(false);

  const currentGuidance = GUIDANCE_MATRIX[edition][tier];

  return (
    <section
      id="optimization"
      className="relative py-20 lg:py-28 bg-[#090F1E] overflow-hidden"
    >
      {/* Top & bottom precision hairlines */}
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[1px] electric-hairline opacity-45" />
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[1px] electric-hairline opacity-45" />

      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[520px] h-[380px] rounded-full bg-blue-600/12 blur-[130px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Overview + Generated Hardware Architecture Artwork */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-400">Device Optimization</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Understand and tune your Android settings with clarity.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Modern Android phones scatter gaming-relevant controls across in-game menus, display
                settings, and manufacturer performance panels. AIM FORGE PRO organizes clear,
                device-specific configuration recommendations for Free Fire and Free Fire MAX so you
                can make informed adjustments without guesswork.
              </p>
            </div>

            {/* Interactive Configuration Preview Controls */}
            <div className="mt-8 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Preview guidance by game edition
                </p>
                <div
                  role="tablist"
                  aria-label="Game edition selector"
                  className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#060911] border border-slate-800"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'free-fire-india'}
                    onClick={() => setEdition('free-fire-india')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      edition === 'free-fire-india'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Free Fire India
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'free-fire-max'}
                    onClick={() => setEdition('free-fire-max')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      edition === 'free-fire-max'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Free Fire MAX
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Select sample hardware tier
                </p>
                <div
                  role="tablist"
                  aria-label="Hardware tier selector"
                  className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#060911] border border-slate-800"
                >
                  {(
                    [
                      { id: 'entry', label: 'Entry-Level' },
                      { id: 'mid', label: 'Mid-Range' },
                      { id: 'flagship', label: 'Flagship' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={tier === item.id}
                      onClick={() => setTier(item.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        tier === item.id
                          ? 'bg-slate-800 text-cyan-300 border border-cyan-400/35'
                          : 'text-slate-300 hover:text-white border border-transparent'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Generated Chipset & Cooling Architecture Visual + Live Summary Strip */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-800 bg-[#060911]">
              {!hardwareImgError ? (
                <img
                  src={ASSETS.optimizationHardware}
                  alt="Technical rendering of mobile smartphone processor chipset and thermal cooling fins"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHardwareImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#0A1328] via-[#0F1B36] to-[#060911] flex items-center justify-center p-8">
                  <p className="font-display text-lg font-semibold text-cyan-300">
                    Hardware-Aware Configuration Guidance
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060911]/95 via-[#060911]/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-cyan-300">
                    Active Preview · {edition === 'free-fire-max' ? 'Free Fire MAX' : 'Free Fire India'}
                  </p>
                  <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                    {tier === 'entry'
                      ? 'Entry-Level Android Profile'
                      : tier === 'mid'
                        ? 'Mid-Range Android Profile'
                        : 'Flagship Android Profile'}
                  </p>
                </div>

                {/* Live Summary Specs synced to selected Edition + Tier */}
                <dl className="grid grid-cols-3 gap-3 pt-3.5 border-t border-slate-700/60">
                  <div>
                    <dt className="text-[11px] text-slate-400">Graphics</dt>
                    <dd className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-white truncate">
                      {currentGuidance.summaryGraphics}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Refresh Target</dt>
                    <dd className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-cyan-300 tabular-nums truncate">
                      {currentGuidance.summaryRefresh}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Priority</dt>
                    <dd className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-slate-100 truncate">
                      {currentGuidance.summaryFocus}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Structured Optimization Guidance Pillars */}
        <motion.div
          key={`${edition}-${tier}`}
          initial={{ opacity: 0.45, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {OPTIMIZATION_PILLARS.map((pillar) => (
            <div
              key={pillar.key}
              className="glass-panel-subtle rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-cyan-400 tabular-nums">
                    {pillar.index}.
                  </span>
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base sm:text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {currentGuidance[pillar.key]}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Honest Transparency, Non-Modification & Hardware Dependency Notice */}
        <div className="mt-8 rounded-2xl bg-[#060911]/90 border border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-cyan-300 shrink-0">
            <AlertCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Honest compatibility &amp; safety notice
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Available settings, toggle access, and actual in-game behavior depend on your specific
              phone model, chipset, Android version, manufacturer restrictions, and current game
              version. AIM FORGE PRO provides structured configuration guidance and device
              monitoring—it does not modify Free Fire or Free Fire MAX game files, and it never
              promises guaranteed FPS increases or lag elimination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
