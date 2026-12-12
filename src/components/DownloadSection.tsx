import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Download, ShieldAlert } from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '../config/siteConfig';

const INSTALL_STEPS = [
  'Download the APK.',
  'Open the downloaded file.',
  'Allow installation from the relevant source if Android asks.',
  'Install AIM FORGE PRO.',
  'Grant permissions when required and understood.',
] as const;

const PACKAGE_SPECS = [
  { label: 'App name', value: SITE_CONFIG.brandName },
  { label: 'Version', value: SITE_CONFIG.version },
  { label: 'Format', value: SITE_CONFIG.format },
  { label: 'File size', value: SITE_CONFIG.fileSize },
  { label: 'Platform', value: SITE_CONFIG.platform },
] as const;

const SAFETY_NOTES = [
  'Does not modify Free Fire or Free Fire MAX game files',
  'Distributed directly outside Google Play as a standalone APK',
  'Permissions are explained clearly and optional where not used',
] as const;

export const DownloadSection: React.FC = () => {
  const [surfaceImgError, setSurfaceImgError] = useState(false);

  return (
    <section
      id="download"
      className="relative py-20 lg:py-28 bg-[#080D1B] overflow-hidden"
    >
      {/* Top & bottom precision hairlines */}
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[1px] electric-hairline opacity-45" />
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[1px] electric-hairline opacity-45" />

      {/* Subtle geometric forged surface background */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {!surfaceImgError && (
          <img
            src={ASSETS.downloadTechSurface}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setSurfaceImgError(true)}
            className="w-full h-full object-cover opacity-22"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080D1B] via-[#080D1B]/80 to-[#080D1B]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] rounded-full bg-blue-600/14 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          {/* Subtle top electric accent hairline */}
          <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[1px] electric-hairline" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Heading, Specs & Download CTA */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-cyan-400">Direct Android Release</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.08] tracking-tight text-white">
                READY TO UPGRADE YOUR GAMING SETUP?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-xl">
                Get the official AIM FORGE PRO Android package directly from this site. Please note
                that AIM FORGE PRO is distributed outside Google Play as a direct APK download.
              </p>

              {/* Structured Package Specifications (Tabular Numerals, No Pill Clutter) */}
              <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 pt-6 border-t border-slate-800/80">
                {PACKAGE_SPECS.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs font-medium text-slate-400">{spec.label}</dt>
                    <dd className="mt-1 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="text-xs font-medium text-slate-400">Distribution</dt>
                  <dd className="mt-1 text-sm font-semibold text-cyan-300">Outside Google Play</dd>
                </div>
              </dl>

              {/* Prominent Direct Download APK Action */}
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={SITE_CONFIG.apkDownloadUrl}
                  download={SITE_CONFIG.apkSuggestedFilename}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-[0_0_36px_-6px_rgba(37,99,235,0.85)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1B]"
                >
                  <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Download APK</span>
                </a>

                <p className="font-mono text-xs leading-relaxed text-slate-400">
                  Direct download · {SITE_CONFIG.apkSuggestedFilename}
                </p>
              </div>

              {/* Honest Package Safety & Scope Checklist */}
              <ul className="mt-7 pt-6 border-t border-slate-800/80 space-y-2">
                {SAFETY_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Clear 5-Step Installation Guide */}
            <div className="lg:col-span-5 lg:border-l lg:border-slate-800/80 lg:pl-10">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                Installation Instructions
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Follow these steps to install the APK safely on your Android device:
              </p>

              <ol className="mt-6 space-y-4">
                {INSTALL_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-blue-500/14 border border-blue-400/30 font-mono text-xs font-semibold text-cyan-300 flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-200 pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-start gap-3 text-xs leading-relaxed text-slate-400">
                <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Because AIM FORGE PRO is distributed outside Google Play, Android may prompt you
                  to allow app installation from your browser or file manager. Always verify you are
                  downloading from the official site.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
