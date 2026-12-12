import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { PRIVACY_POLICY_META, PRIVACY_POLICY_SECTIONS } from '../data/privacyPolicy';
import { SITE_CONFIG } from '../config/siteConfig';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
  onOpenContact: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackHome,
  onOpenContact,
}) => {
  const pendingCount = PRIVACY_POLICY_SECTIONS.filter((s) => s.needsConfirmation).length;

  const renderParagraphWithEmail = (text: string) => {
    const email = SITE_CONFIG.contactEmail;
    if (!text.includes(email)) {
      return text;
    }

    const parts = text.split(email);
    return (
      <>
        {parts[0]}
        <a
          href={`mailto:${email}?subject=${encodeURIComponent('AIM FORGE PRO Privacy Policy Inquiry')}`}
          className="font-mono text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          {email}
        </a>
        {parts.slice(1).join(email)}
      </>
    );
  };

  return (
    <section
      aria-labelledby="privacy-page-heading"
      className="relative pt-28 pb-20 lg:pt-32 lg:pb-28 bg-[#060911] min-h-[75vh]"
    >
      {/* Subtle top ambient lighting consistent with AIM FORGE PRO aesthetic */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-[10%] w-[460px] h-[320px] rounded-full bg-blue-600/14 blur-[130px]" />
        <div className="absolute top-28 -left-24 w-[360px] h-[260px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <div className="mb-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded py-1"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to {SITE_CONFIG.brandName}</span>
          </a>
        </div>

        {/* Page Header */}
        <header className="max-w-3xl pb-8 border-b border-slate-800/80">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-cyan-400">
            <span>Legal &amp; Trust</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono text-xs sm:text-sm text-slate-300 tabular-nums">
              Effective {PRIVACY_POLICY_META.effectiveDate}
            </span>
          </div>

          <h1
            id="privacy-page-heading"
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
          >
            {SITE_CONFIG.brandName} {PRIVACY_POLICY_META.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Clear, plain-language documentation covering how this website and the AIM FORGE PRO
            Android companion handle information, permissions, and external services.
          </p>
        </header>

        {/* Publisher Verification Transparency Banner */}
        {pendingCount > 0 && (
          <div className="mt-8 glass-panel-subtle rounded-2xl p-5 sm:p-6 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm leading-relaxed text-slate-300">
              <p className="font-display font-semibold text-white">
                Pre-publication verification status ({pendingCount} Android / hosting checkpoints remaining)
              </p>
              <p className="mt-1">{PRIVACY_POLICY_META.verificationBanner}</p>
            </div>
          </div>
        )}

        {/* Responsive 2-Column Reading Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sticky Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-sm font-semibold text-white">On this page</h2>
              <nav aria-label="Privacy Policy sections" className="mt-4">
                <ul className="space-y-2.5">
                  {PRIVACY_POLICY_SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#pp-${section.id}`}
                        className="block text-sm text-slate-300 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded py-0.5"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-3">
                <p className="text-xs text-slate-400">Support &amp; Privacy Contact</p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('AIM FORGE PRO Privacy Policy Inquiry')}`}
                  className="block font-mono text-xs text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/35 underline-offset-4 break-all transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Send Support Message</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-8 space-y-8">
            {PRIVACY_POLICY_SECTIONS.map((section) => (
              <article
                key={section.id}
                id={`pp-${section.id}`}
                className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-800/80">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {section.heading}
                  </h2>
                  <span
                    className={`font-mono text-xs ${
                      section.needsConfirmation ? 'text-amber-300' : 'text-cyan-400'
                    }`}
                  >
                    {section.needsConfirmation
                      ? 'Confirm APK / hosting detail before launch'
                      : 'Verified from website'}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-sm sm:text-base leading-relaxed ${
                        paragraph.startsWith('[CONFIRM BEFORE PUBLICATION]')
                          ? 'text-amber-200/95 bg-amber-500/8 border border-amber-400/25 rounded-xl p-4'
                          : 'text-slate-300'
                      }`}
                    >
                      {renderParagraphWithEmail(paragraph)}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((bullet, idx) => {
                        const isPending = bullet.startsWith('[CONFIRM BEFORE PUBLICATION]');
                        return (
                          <li
                            key={idx}
                            className={`flex items-start gap-3 text-sm sm:text-base leading-relaxed ${
                              isPending
                                ? 'text-amber-200/95 bg-amber-500/8 border border-amber-400/25 rounded-xl p-3.5'
                                : 'text-slate-300'
                            }`}
                          >
                            {!isPending && (
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"
                              />
                            )}
                            <span>{renderParagraphWithEmail(bullet)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </article>
            ))}

            {/* Bottom Return Action */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Return to Home</span>
              </a>

              <p className="font-mono text-xs text-slate-400">
                Effective Date: {PRIVACY_POLICY_META.effectiveDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
