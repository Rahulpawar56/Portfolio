import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import ProfileCard from './components/ProfileCard';
import NavMenu from './components/NavMenu';
import MobileBar from './components/MobileBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { useTheme } from './hooks/useTheme';
import './App.css';

// Views other than Home are split out so the first load ships less JavaScript.
const Expertise = lazy(() => import('./pages/Expertise'));
const Background = lazy(() => import('./pages/Background'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Approach = lazy(() => import('./pages/Approach'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Each view starts at the top. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MobileBar theme={theme} onToggleTheme={toggleTheme} />

      <div className="shell">
        <aside className="shell-side shell-profile" aria-label="Profile">
          <ProfileCard />
        </aside>

        <div className="shell-panel">
          <main id="main" className="panel-main" tabIndex={-1}>
            <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/expertise" element={<Expertise />} />
                <Route path="/background" element={<Background />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/approach" element={<Approach />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>

        <aside className="shell-side shell-nav" aria-label="Navigation">
          <NavMenu theme={theme} onToggleTheme={toggleTheme} />
        </aside>
      </div>
    </BrowserRouter>
  );
}

export default App;
