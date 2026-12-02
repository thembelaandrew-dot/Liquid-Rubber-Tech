import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import { useEffect, useRef, lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminGallery = lazy(() => import('./pages/AdminGallery'));
const AdminResetPassword = lazy(() => import('./pages/AdminResetPassword'));

/**
 * ScrollManager:
 * - Scrolls immediately to top when navigating forward (PUSH/REPLACE) to a different page pathname.
 * - Preserves scroll position on same-page query parameter changes (e.g., gallery lightbox modal or admin tab).
 * - Restores saved scroll offset when returning via Browser or Android Back/Forward (POP) navigation.
 */
const SCROLL_STORAGE_PREFIX = 'lrt_scroll_';

function ScrollManager() {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const prevPathnameRef = useRef<string>(pathname);

  const saveScrollPosition = (entryKey: string, y: number) => {
    scrollPositionsRef.current.set(entryKey, y);
    try {
      sessionStorage.setItem(`${SCROLL_STORAGE_PREFIX}${entryKey}`, String(y));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  const getSavedScrollPosition = (entryKey: string): number | undefined => {
    const inMem = scrollPositionsRef.current.get(entryKey);
    if (typeof inMem === 'number') return inMem;
    try {
      const stored = sessionStorage.getItem(`${SCROLL_STORAGE_PREFIX}${entryKey}`);
      if (stored !== null) {
        const parsed = Number(stored);
        if (Number.isFinite(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return undefined;
  };

  useEffect(() => {
    const handleScroll = () => {
      saveScrollPosition(key, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      saveScrollPosition(key, window.scrollY);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [key]);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!pathnameChanged) {
      return;
    }

    if (navigationType === 'POP') {
      const savedY = getSavedScrollPosition(key);
      if (typeof savedY === 'number') {
        let raf1 = 0;
        let raf2 = 0;
        raf1 = requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, left: 0, behavior: 'instant' as ScrollBehavior });
          raf2 = requestAnimationFrame(() => {
            if (Math.abs(window.scrollY - savedY) > 2) {
              window.scrollTo({ top: savedY, left: 0, behavior: 'instant' as ScrollBehavior });
            }
          });
        });
        return () => {
          cancelAnimationFrame(raf1);
          cancelAnimationFrame(raf2);
        };
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, key, navigationType]);

  return null;
}

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center pt-20 bg-brand-dark">
    <div className="w-12 h-12 border-4 border-brand-green/20 border-t-brand-green rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollManager />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Admin routes without marketing header clutter */}
            <Route path="/admin" element={<Navigate to="/admin/gallery" replace />} />
            <Route path="/admin/gallery" element={<AdminGallery />} />
            <Route path="/admin/update-password" element={<AdminResetPassword />} />
            <Route path="/admin/reset-password" element={<Navigate to="/admin/update-password" replace />} />

            {/* Public marketing pages */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:id" element={<ServiceDetail />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}
