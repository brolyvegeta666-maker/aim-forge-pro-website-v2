import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Battery, Flame, Layers, SlidersHorizontal, Thermometer } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative py-20 lg:py-28 bg-[#060911]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400">Core Capabilities</p>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Focused tools built for real mobile matches.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Every feature in AIM FORGE PRO is designed to give Free Fire and Free Fire MAX players
            practical visibility and clear device configuration guidance without unnecessary bloat.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Gaming Sidebar (Wide marquee card) */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 glass-panel glass-panel-interactive rounded-2xl p-7 sm:p-8 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7">
                <div className="w-11 h-11 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-cyan-300">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-white">
                  Gaming Sidebar
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Access useful gaming information and controls while playing. Pull out the compact
                  edge overlay during a match to check battery percentage, inspect device
                  temperature, and review your active Free Fire profile without switching apps.
                </p>
                <p className="mt-4 text-xs text-slate-400">
                  Edge-swipe overlay <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                  Uses Android Display over other apps permission
                </p>
              </div>

              {/* Original SVG Illustration: Edge Gaming Sidebar Overlay */}
              <div className="sm:col-span-5">
                <svg
                  viewBox="0 0 220 170"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Illustration of the AIM FORGE PRO Gaming Sidebar sliding over a phone display"
                >
                  <rect x="6" y="10" width="208" height="150" rx="18" fill="#080E1E" stroke="#1E293B" strokeWidth="1.5" />
                  {/* Subtle tactical horizon & sightline cues */}
                  <path d="M126 32H194M126 52H182M126 138H194" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="164" cy="94" r="24" stroke="#3B82F6" strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="164" cy="94" r="5.5" fill="#22D3EE" fillOpacity="0.32" />
                  {/* Sliding Gaming Sidebar Panel */}
                  <rect x="14" y="18" width="96" height="134" rx="12" fill="#0E172E" stroke="#3B82F6" strokeOpacity="0.6" strokeWidth="1.5" />
                  <rect x="24" y="30" width="46" height="5" rx="2.5" fill="#22D3EE" />
                  <rect x="24" y="40" width="32" height="3" rx="1.5" fill="#64748B" />
                  {/* Battery & Temp mini blocks */}
                  <rect x="24" y="54" width="36" height="32" rx="7" fill="#080D1B" stroke="#1E293B" />
                  <rect x="30" y="62" width="16" height="4" rx="2" fill="#38BDF8" />
                  <rect x="30" y="72" width="22" height="6" rx="2" fill="#F8FAFC" />

                  <rect x="64" y="54" width="36" height="32" rx="7" fill="#080D1B" stroke="#1E293B" />
                  <rect x="70" y="62" width="16" height="4" rx="2" fill="#818CF8" />
                  <rect x="70" y="72" width="22" height="6" rx="2" fill="#F8FAFC" />

                  {/* Control toggle bars */}
                  <rect x="24" y="96" width="76" height="18" rx="6" fill="#172554" fillOpacity="0.65" stroke="#3B82F6" strokeOpacity="0.45" />
                  <rect x="32" y="103" width="38" height="4" rx="2" fill="#BAE6FD" />
                  <rect x="84" y="102" width="10" height="6" rx="3" fill="#22D3EE" />

                  <rect x="24" y="121" width="76" height="18" rx="6" fill="#080D1B" stroke="#1E293B" />
                  <rect x="32" y="128" width="42" height="4" rx="2" fill="#94A3B8" />
                  <rect x="84" y="127" width="10" height="6" rx="3" fill="#475569" />
                </svg>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Free Fire Profiles */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.04 }}
            className="lg:col-span-5 glass-panel glass-panel-interactive rounded-2xl p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-violet-300">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-white">
                Free Fire Profiles
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Separate guidance tailored specifically for{' '}
                <span className="text-slate-100 font-medium">Free Fire India</span> and{' '}
                <span className="text-slate-100 font-medium">Free Fire MAX</span>. Because visual
                effects, texture density, and audio packages differ between editions, each profile
                offers clear, dedicated setup notes.
              </p>
            </div>

            {/* Dual Profile Comparison */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-2 gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-cyan-300">Free Fire India</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Lightweight visual focus aimed at consistency on entry and mid-tier hardware.
                </p>
              </div>
              <div className="border-l border-slate-800/80 pl-4">
                <p className="font-display text-sm font-semibold text-violet-300">Free Fire MAX</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Balanced graphics and thermal notes tuned for higher-detail HD textures and effects.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Card 3: Battery Monitoring */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-4 glass-panel glass-panel-interactive rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                <Battery className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                Battery Monitoring
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                View your current battery percentage directly inside the app and Gaming Sidebar so
                you always know how much power remains before queueing into another ranked match.
              </p>
            </div>

            {/* Precision Segmented Battery Cell Graphic */}
            <div className="mt-6 pt-5 border-t border-slate-800/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Illustrative battery readout</span>
                <span className="font-mono text-lg font-semibold text-cyan-300 tabular-nums">78%</span>
              </div>
              <div className="mt-2.5 grid grid-cols-10 gap-1" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-sm ${
                      i < 8
                        ? i < 4
                          ? 'bg-blue-500'
                          : 'bg-cyan-400'
                        : 'bg-slate-800/90'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 4: Temperature Monitoring */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.11 }}
            className="lg:col-span-4 glass-panel glass-panel-interactive rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-blue-300">
                <Thermometer className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                Temperature Monitoring
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Monitor device temperature as you play. Tracking heat buildup makes it easier to
                step down visual settings or take short cooling breaks before thermal throttling sets in.
              </p>
            </div>

            {/* Clean inline thermal scale schematic */}
            <div className="mt-6 pt-5 border-t border-slate-800/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Illustrative thermal readout</span>
                <span className="font-mono text-lg font-semibold text-blue-300 tabular-nums">36.4°C</span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[11px] font-mono text-slate-400 tabular-nums">
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-cyan-400/85" />
                  <span>Cool &lt;37°</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-blue-500/75" />
                  <span>Warm 37–41°</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-violet-500/65" />
                  <span>Hot 42°+</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 5: Device Optimization */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.14 }}
            className="lg:col-span-4 glass-panel glass-panel-interactive rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-500/12 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                Device Optimization
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Explore device-specific recommendations covering graphics quality, refresh rate, and
                Android system modes—organized clearly so you know which toggles actually matter on your phone.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs text-slate-300">
              <span>Graphics · Refresh Rate · Modes</span>
              <a
                href="#optimization"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
              >
                <span>View guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
