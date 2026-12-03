import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';

// Every page except Home is split into its own chunk and loaded on demand
const About = lazy(() => import('./pages/About/About'));
const Events = lazy(() => import('./pages/Events/Events'));
const Gallery = lazy(() => import('./pages/Gallery/Gallery'));
const Socials = lazy(() => import('./pages/Socials/Socials'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const Trailer = lazy(() => import('./pages/Trailer/Trailer'));
const SuccessPage = lazy(() => import('./pages/Status/StatusPage').then((m) => ({ default: m.SuccessPage })));
const NotFoundPage = lazy(() => import('./pages/Status/StatusPage').then((m) => ({ default: m.NotFoundPage })));

/** Scroll to the top on navigation, or to #anchor if the URL has one. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so lazily loaded content is in the DOM
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/socials" element={<Socials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/video" element={<Trailer />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
