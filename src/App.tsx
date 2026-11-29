import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PerformanceTierProvider } from './context/PerformanceTier';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { ShadowPage } from './sections/ShadowPage';
import { NotFound } from './sections/NotFound';
import { EmptyStatePage } from './sections/EmptyStatePage';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, useSEO } from './hooks/useSEO';

export const MainPortfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const hiringManagerMode = true;

  // Track active nav section
  useIntersectionObserver(
    (id) => setActiveSection(id),
    () => {},
    { threshold: 0.3, rootMargin: '0px' },
    [true]
  );

  // Ensure Hiring Manager Mode styles and classes are active
  useEffect(() => {
    document.documentElement.classList.add('hiring-manager-mode');
  }, []);

  // Keep canonical document title & meta description stable across scroll positions
  useSEO({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 transition-colors duration-500">
      {/* 1. Header Navigation */}
      <Navbar
        activeSection={activeSection}
        hiringManagerMode={hiringManagerMode}
      />

      {/* 2. Professional Section Stack */}
      <main>
        <Hero hiringManagerMode={hiringManagerMode} />

        <About hiringManagerMode={hiringManagerMode} />

        <Skills hiringManagerMode={hiringManagerMode} />

        <Projects hiringManagerMode={hiringManagerMode} />

        <Contact hiringManagerMode={hiringManagerMode} />
      </main>

      <Footer />
    </div>
  );
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<MainPortfolio />} />
    <Route path="/index.html" element={<MainPortfolio />} />
    <Route path="/shadow" element={<ShadowPage />} />
    <Route path="/empty" element={<EmptyStatePage />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const App: React.FC = () => {
  return (
    <PerformanceTierProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <AppRoutes />
      </Router>
    </PerformanceTierProvider>
  );
};

export default App;
