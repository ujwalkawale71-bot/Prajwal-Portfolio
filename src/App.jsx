import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import ResearchProject from './components/ResearchProject';
import Achievements from './components/Achievements';
import Interests from './components/Interests';
import CareerObjective from './components/CareerObjective';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ResearchDetailPage = lazy(() => import('./pages/ResearchDetailPage'));

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (toPath, hash = '') => {
    const targetPath = normalizePath(toPath);
    const nextUrl = hash ? `${targetPath}${hash}` : targetPath;

    if (normalizePath(window.location.pathname) !== targetPath || hash) {
      window.history.pushState(null, '', nextUrl);
    }

    setRoute(targetPath);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (route === '/research/project') {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense
          fallback={
            <div className="min-h-screen bg-pure text-navy flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-8 h-8 mx-auto rounded-full border-2 border-royal border-t-transparent animate-spin" />
                <p className="text-sm font-medium text-navy/70">Loading research monograph…</p>
              </div>
            </div>
          }
        >
          <ResearchDetailPage onNavigate={navigate} />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-pure text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-royal focus:text-pure focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Education />
          <Skills />
          <ResearchProject onNavigate={navigate} />
          <Achievements />
          <Interests />
          <CareerObjective />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
