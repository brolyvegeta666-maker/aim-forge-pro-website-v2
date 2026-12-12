import React from 'react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../config/siteConfig';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenContact: () => void;
  onNavigateSection: (href: string) => void;
}

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Device Optimization', href: '#optimization' },
  { label: 'App Showcase', href: '#showcase' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Download', href: '#download' },
] as const;

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenContact,
  onNavigateSection,
}) => {
  return (
    <footer className="bg-[#050810] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Description */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#home');
              }}
              aria-label="AIM FORGE PRO Home"
              className="inline-block"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-sm">
              An Android gaming optimization companion built for Free Fire India and Free Fire MAX
              players—bringing together an in-game Gaming Sidebar, battery and temperature
              monitoring, and clear device settings guidance.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.href);
                    }}
                    className="text-sm text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust, Legal & Support */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Legal &amp; Support</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPrivacy();
                  }}
                  className="text-sm text-slate-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="text-sm text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('AIM FORGE PRO Support Inquiry')}`}
                  className="font-mono text-xs text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/35 underline-offset-4 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Independence Disclaimer */}
        <div className="mt-12 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            AIM FORGE PRO is an independent Android companion application and is not affiliated
            with, sponsored by, or endorsed by Garena, Free Fire, or Free Fire MAX.
          </p>
        </div>
      </div>
    </footer>
  );
};
