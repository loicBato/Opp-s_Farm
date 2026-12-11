import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { FARM_PRODUCTS, PAGE_METADATA } from './data/farmData';
import { PageRoute, StaticPageRoute } from './types/farm';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CulturesPage } from './pages/CulturesPage';
import { ElevagePage } from './pages/ElevagePage';
import { StagesPage } from './pages/StagesPage';
import { StageApplicationSuccessPage } from './pages/StageApplicationSuccessPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const VALID_STATIC_ROUTES: StaticPageRoute[] = [
  '/',
  '/cultures',
  '/elevage',
  '/stages',
  '/candidature-stage',
  '/candidature-confirmee',
  '/a-propos',
  '/contact',
  '/mentions-legales',
];

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_STATIC_ROUTES.includes(cleaned as StaticPageRoute)) {
    return cleaned as StaticPageRoute;
  }
  if (cleaned.startsWith('/produit/')) {
    const productId = cleaned.slice('/produit/'.length);
    if (FARM_PRODUCTS.some((p) => p.id === productId)) {
      return `/produit/${productId}`;
    }
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [detailPhotoIndex, setDetailPhotoIndex] = useState<number>(0);

  const navigate = useCallback((route: PageRoute, options?: { photoIndex?: number }) => {
    setDetailPhotoIndex(options?.photoIndex ?? 0);
    setCurrentRoute(route);
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setDetailPhotoIndex(0);
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update per-page SEO title & meta description
  useEffect(() => {
    let title = PAGE_METADATA['/'].title;
    let description = PAGE_METADATA['/'].description;

    if (currentRoute.startsWith('/produit/')) {
      const productId = currentRoute.slice('/produit/'.length);
      const product = FARM_PRODUCTS.find((p) => p.id === productId);
      if (product) {
        title = `${product.name} — Opp's Farm Togo`;
        description = product.shortDescription;
      }
    } else {
      const meta = PAGE_METADATA[currentRoute as StaticPageRoute];
      if (meta) {
        title = meta.title;
        description = meta.description;
      }
    }

    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [currentRoute]);

  const renderPage = () => {
    if (currentRoute.startsWith('/produit/')) {
      const productId = currentRoute.slice('/produit/'.length);
      const product = FARM_PRODUCTS.find((p) => p.id === productId);
      if (product) {
        return (
          <ProductDetailPage
            product={product}
            initialPhotoIndex={detailPhotoIndex}
            onNavigate={navigate}
          />
        );
      }
      return <HomePage onNavigate={navigate} />;
    }

    switch (currentRoute as StaticPageRoute) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/cultures':
        return <CulturesPage onNavigate={navigate} />;
      case '/elevage':
        return <ElevagePage onNavigate={navigate} />;
      case '/stages':
        return <StagesPage onNavigate={navigate} />;
      case '/candidature-stage':
        return <StagesPage onNavigate={navigate} showApplicationForm />;
      case '/candidature-confirmee':
        return <StageApplicationSuccessPage onNavigate={navigate} />;
      case '/a-propos':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Layout currentRoute={currentRoute} onNavigate={navigate}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}
