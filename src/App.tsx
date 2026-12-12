/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { OptimizationSection } from './components/OptimizationSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { ContactModal, PrivacyTrustSection } from './components/PrivacyAndContactModals';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { Footer } from './components/Footer';

function isPrivacyRoute(): boolean {
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  return (
    hash === '#privacy-policy' ||
    hash.startsWith('#pp-') ||
    path === '/privacy-policy' ||
    path === '/privacy'
  );
}

export default function App() {
  const [showPrivacyPage, setShowPrivacyPage] = useState<boolean>(() => isPrivacyRoute());
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      setShowPrivacyPage(isPrivacyRoute());
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPrivacyPage = useCallback(() => {
    if (window.location.hash !== '#privacy-policy') {
      window.history.pushState(null, '', '#privacy-policy');
    }
    setShowPrivacyPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback((href: string) => {
    const targetHash = href.startsWith('#') ? href : '#home';
    const wasOnPrivacy = isPrivacyRoute();

    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      window.history.pushState(null, '', `/${targetHash}`);
    } else {
      window.history.pushState(null, '', targetHash);
    }

    setShowPrivacyPage(false);

    const scrollToTarget = () => {
      if (targetHash === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(targetHash);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasOnPrivacy) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToTarget);
      });
    } else {
      scrollToTarget();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col">
      <Navbar
        isPrivacyPage={showPrivacyPage}
        onNavigateSection={navigateToHomeSection}
      />

      <main id="main-content" className="flex-1">
        {showPrivacyPage ? (
          <PrivacyPolicyPage
            onBackHome={() => navigateToHomeSection('#home')}
            onOpenContact={() => setContactOpen(true)}
          />
        ) : (
          <>
            <HeroSection />
            <FeaturesSection />
            <OptimizationSection />
            <ShowcaseSection />
            <DownloadSection />
            <FaqSection />
            <PrivacyTrustSection
              onOpenPrivacy={openPrivacyPage}
              onOpenContact={() => setContactOpen(true)}
            />
          </>
        )}
      </main>

      <Footer
        onOpenPrivacy={openPrivacyPage}
        onOpenContact={() => setContactOpen(true)}
        onNavigateSection={navigateToHomeSection}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
