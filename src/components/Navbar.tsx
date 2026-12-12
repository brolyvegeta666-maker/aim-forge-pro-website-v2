import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Device Optimization', href: '#optimization' },
  { label: 'App Showcase', href: '#showcase' },
  { label: 'FAQ', href: '#faq' },
] as const;

interface NavbarProps {
  isPrivacyPage?: boolean;
  onNavigateSection?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isPrivacyPage = false, onNavigateSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = ['#home', '#features', '#optimization', '#showcase', '#download', '#faq'];
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.querySelector(sectionIds[i]);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(href);
    if (isPrivacyPage && onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <>
      {/* Accessible Skip-to-Content link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#060911]/92 backdrop-blur-md border-b border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#060911]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md py-1 whitespace-nowrap shrink-0"
            aria-label="AIM FORGE PRO Home"
          >
            <BrandLogo />
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = !isPrivacyPage && activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.apkDownloadUrl}
              download={SITE_CONFIG.apkSuggestedFilename}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg shadow-[0_0_20px_-6px_rgba(37,99,235,0.75)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060911]"
            >
              Download APK
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Menu + click-away overlay */}
        {mobileMenuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-black/55 backdrop-blur-[2px] -z-10"
            />
            <div
              id="mobile-navigation-drawer"
              className="lg:hidden bg-[#080D1A]/98 backdrop-blur-xl border-b border-slate-800/90 px-4 pt-2 pb-5 shadow-2xl"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1 max-w-7xl mx-auto">
                {NAV_LINKS.map((item) => {
                  const isActive = !isPrivacyPage && activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`flex items-center min-h-[44px] px-3.5 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-500/15 text-cyan-300'
                          : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="pt-3 mt-2 border-t border-slate-800/80">
                  <a
                    href={SITE_CONFIG.apkDownloadUrl}
                    download={SITE_CONFIG.apkSuggestedFilename}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center w-full min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                  >
                    Download APK
                  </a>
                </div>
              </nav>
            </div>
          </>
        )}
      </header>
    </>
  );
};
