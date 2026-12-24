import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SanitySeoData, useSeo } from '../hooks/useSeo';
import { CookieBanner } from './CookieBanner';
import { FloatingQuoteCue } from './FloatingQuoteCue';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { getScrollBehavior } from '../lib/motion';

interface LayoutProps {
  children: ReactNode;
  hideFloatingCue?: boolean;
  seo?: SanitySeoData;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
}

export function Layout({
  children,
  hideFloatingCue = false,
  seo,
  seoTitle,
  seoDescription,
  seoImage,
}: LayoutProps) {
  const location = useLocation();
  const [progressPercent, setProgressPercent] = useState(0);
  const [hasShadow, setHasShadow] = useState(false);
  const [showFloatingCue, setShowFloatingCue] = useState(false);

  useRevealOnScroll(location.pathname);
  useSeo({
    seo,
    fallbackTitle: seoTitle,
    fallbackDescription: seoDescription,
    fallbackImage: seoImage,
  });

  // Scroll to hash or top on navigation
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  // Reading progress bar, sticky header shadow, and floating quote cue
  useEffect(() => {
    function updateScrollWayfinding() {
      const y = window.scrollY || window.pageYOffset || 0;
      setHasShadow(y > 8);

      const quoteSection = document.getElementById('quote');
      const docH = document.documentElement.scrollHeight - window.innerHeight;

      if (quoteSection) {
        const targetY = Math.max(1, quoteSection.offsetTop - window.innerHeight * 0.35);
        const pct = Math.max(0, Math.min(100, (y / targetY) * 100));
        setProgressPercent(pct);

        const qRect = quoteSection.getBoundingClientRect();
        const pastHero = y > 520;
        const nearQuote = qRect.top < window.innerHeight * 0.88;
        setShowFloatingCue(!hideFloatingCue && pastHero && !nearQuote);
      } else {
        const pct = docH > 0 ? Math.max(0, Math.min(100, (y / docH) * 100)) : 0;
        setProgressPercent(pct);

        const pastHero = y > 360;
        const nearBottom = docH > 0 && docH - y < 420;
        setShowFloatingCue(!hideFloatingCue && pastHero && !nearBottom);
      }
    }

    window.addEventListener('scroll', updateScrollWayfinding, { passive: true });
    window.addEventListener('resize', updateScrollWayfinding, { passive: true });
    updateScrollWayfinding();
    return () => {
      window.removeEventListener('scroll', updateScrollWayfinding);
      window.removeEventListener('resize', updateScrollWayfinding);
    };
  }, [location.pathname, hideFloatingCue]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-light-surface focus:px-gutter-lg focus:py-gutter-md focus:text-light-primary focus:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        Saltar al contenido
      </a>
      <Navbar progressPercent={progressPercent} hasShadow={hasShadow} />
      <div className="flex-1 flex flex-col min-w-0">
        <main id="top" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </div>
      <FloatingQuoteCue visible={showFloatingCue} />
      <FloatingWhatsApp />
      <CookieBanner />
    </div>
  );
}
