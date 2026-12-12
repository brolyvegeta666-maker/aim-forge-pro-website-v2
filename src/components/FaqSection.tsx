import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is AIM FORGE PRO?',
    answer:
      'AIM FORGE PRO is an Android gaming optimization companion built primarily for Free Fire and Free Fire MAX players. It combines an in-game Gaming Sidebar overlay, battery percentage and device temperature monitoring, and structured device optimization guidance to help you understand and manage your phone settings without modifying game files.',
  },
  {
    question: 'Does it support Free Fire MAX?',
    answer:
      'Yes. AIM FORGE PRO includes dedicated, separate configuration profiles and recommendations for both Free Fire India and Free Fire MAX, since each version places different graphical and thermal demands on your device.',
  },
  {
    question: 'Is AIM FORGE PRO free?',
    answer:
      'Yes, AIM FORGE PRO version 1.0 is distributed as a free Android APK download. Please verify any updates or distribution terms directly on this official site before installing future versions.',
  },
  {
    question: 'Is it compatible with all Android devices?',
    answer:
      'No app can guarantee compatibility across every Android phone. Availability of specific settings—such as High FPS options, Experimental Frame Rate Boost, manufacturer Performance Modes, and refresh rate controls—depends on your phone model, processor, Android version, manufacturer restrictions, and current game version.',
  },
  {
    question: 'Why does the app need Display over other apps permission?',
    answer:
      'Android requires the "Display over other apps" permission so the optional Gaming Sidebar can appear cleanly over your game while you play. You can review and control this permission at any time in your Android system settings, and you only need to enable it if you choose to use the Gaming Sidebar.',
  },
  {
    question: 'How do I install the APK?',
    answer:
      'Download the AIM FORGE PRO APK file from the Download section, tap the downloaded file in your browser or file manager, allow installation from that source if Android prompts you, complete the installation, and review and grant permissions only when required and understood. Because the app is distributed outside Google Play, Android shows a standard security prompt before installation.',
  },
  {
    question: 'Does it guarantee higher FPS?',
    answer:
      'No. AIM FORGE PRO does not guarantee higher FPS or eliminate lag. Actual frame rates and smoothness depend heavily on your device hardware, thermal conditions, background workload, Android OS, and the game itself. AIM FORGE PRO helps you monitor temperature and battery while configuring supported settings more intelligently.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allExpanded = openIndices.length === FAQ_ITEMS.length;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const toggleAll = () => {
    setOpenIndices(allExpanded ? [] : FAQ_ITEMS.map((_, idx) => idx));
  };

  return (
    <section id="faq" className="relative py-20 lg:py-28 bg-[#060911]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Frequently Asked Questions</p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Straight answers, no inflated claims.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Everything you should know about compatibility, permissions, APK installation, and what
              AIM FORGE PRO realistically delivers.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-end text-xs sm:text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1 py-1"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-10 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            const itemNumber = String(idx + 1).padStart(2, '0');

            return (
              <div key={item.question} className="py-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-medium text-slate-500 group-hover:text-cyan-400 transition-colors tabular-nums shrink-0">
                      {itemNumber}.
                    </span>
                    <span className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-slate-400 group-hover:text-cyan-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-cyan-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 pl-8 sm:pl-9 pr-4 sm:pr-8 text-sm sm:text-base leading-relaxed text-slate-300"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
