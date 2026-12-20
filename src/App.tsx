import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import type { PricingPlan } from './data/plans';
import {
  applySeoForPath,
  getCachedOrderModal,
  normalizeBasePath,
  preloadOrderModal,
  preloadRoute,
  resolveRouteSync,
} from './routeLoader';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizeBasePath(initialPath);
    if (typeof window !== 'undefined') return normalizeBasePath(window.location.pathname);
    return '/';
  });
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [blogResetCount, setBlogResetCount] = useState(0);
  const isInitialMount = useRef(true);

  const navigate = useCallback(async (path: string, hash?: string) => {
    const clean = await preloadRoute(path);
    const targetUrl = hash ? `${clean}${hash}` : clean;

    if (clean !== normalizeBasePath(window.location.pathname) || hash || window.location.search) {
      window.history.pushState({}, '', targetUrl);
    }

    if (clean === '/blog') {
      setBlogResetCount((c) => c + 1);
    }

    setCurrentPath(clean);

    if (hash) {
      const targetId = hash.replace(/^#/, '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectPlan = useCallback(async (plan: PricingPlan) => {
    await preloadOrderModal();
    setSelectedPlan(plan);
  }, []);

  useEffect(() => {
    const onPopState = async () => {
      const clean = await preloadRoute(window.location.pathname);
      setCurrentPath(clean);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace(/^#/, '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      const expectedCanonical = `https://iboplayerpro.store${currentPath === '/' ? '/' : currentPath}`;
      const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute('href');
      if (
        document.getElementById('seo-jsonld') &&
        currentPath === normalizeBasePath(window.location.pathname) &&
        existingCanonical === expectedCanonical
      ) {
        return;
      }
    }
    if (typeof window !== 'undefined' && currentPath !== window.location.pathname && window.location.pathname.startsWith('/blog/')) {
      window.history.replaceState({}, '', currentPath);
    }
    void applySeoForPath(currentPath);
  }, [currentPath]);

  const renderPage = () => {
    const match = resolveRouteSync(currentPath);
    if (match.kind === 'activation') {
      const ActivationPage = match.Component;
      return <ActivationPage onNavigate={navigate} />;
    }
    if (match.kind === 'blog') {
      const BlogPage = match.Component;
      return <BlogPage key={blogResetCount} onNavigate={navigate} />;
    }
    if (match.kind === 'article') {
      const ArticlePage = match.Component;
      return <ArticlePage article={match.article} onNavigate={navigate} />;
    }
    if (match.kind === 'contact') {
      const ContactPage = match.Component;
      return <ContactPage onNavigate={navigate} />;
    }
    if (match.kind === 'help') {
      const HelpCenterPage = match.Component;
      return <HelpCenterPage onNavigate={navigate} />;
    }
    if (match.kind === 'legal') {
      const LegalInfoPage = match.Component;
      return <LegalInfoPage slug={match.slug} onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
  };

  const OrderModal = selectedPlan ? getCachedOrderModal() : null;

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      {OrderModal && (
        <OrderModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onGoToActivation={() => navigate('/activation')}
        />
      )}
    </div>
  );
}
