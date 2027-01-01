import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MissionPage } from './pages/MissionPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResearchPage } from './pages/ResearchPage';
import { OpenSourcePage } from './pages/OpenSourcePage';
import { ImpactPage } from './pages/ImpactPage';
import { FounderPage } from './pages/FounderPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Mallik Group for Humanity – Global Innovation',
    description:
      'Building a better world through technology, intelligence, education, sustainability, and human collaboration.',
  },
  '/about': {
    title: 'About – Mallik Group for Humanity',
    description:
      'Learn about Mallik Group for Humanity, our philosophy, and how we preserve existing live platforms.',
  },
  '/mission': {
    title: 'Our Mission – Mallik Group for Humanity',
    description:
      'Explore the five mission pillars guiding human-centred technology, education, sustainability, open source, and collaboration.',
  },
  '/projects': {
    title: 'Projects – Mallik Group for Humanity',
    description:
      'Discover Agrimind, Eco Thread, Humanity Nepal Software Factory, 2026 AI Studio Passport, and Shikshya Global AI.',
  },
  '/research': {
    title: 'Innovation & Research – Mallik Group for Humanity',
    description:
      'Active exploration and proposed research tracks across applied AI, education, agriculture, and circular systems.',
  },
  '/open-source': {
    title: 'Open Source – Build With Humanity',
    description:
      'Join developers, researchers, students, and creators contributing to open technology for humanity.',
  },
  '/impact': {
    title: 'Global Innovation Network – Mallik Group for Humanity',
    description:
      'Interactive 3D view of conceptual global collaboration across technology, education, agriculture, and sustainability.',
  },
  '/founder': {
    title: 'Niraj Mallik – Founder, Mallik Group for Humanity',
    description: 'Read the vision statement from founder Niraj Mallik.',
  },
  '/policies': {
    title: 'Inclusion & Accessibility Policy – Mallik Group for Humanity',
    description:
      'Our anti-discrimination commitment, minimum-data non-biometric educational access principle, and accessibility standards.',
  },
  '/contact': {
    title: 'Contact & Collaboration – Mallik Group for Humanity',
    description:
      'Reach out for partnerships, open-source developer collaboration, media enquiries, or idea submissions.',
  },
};

export default function App() {
  const location = useLocation();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [skip3D, setSkip3D] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    const meta = ROUTE_META[location.pathname] ?? ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="flex min-h-screen flex-col bg-[#040711] text-[#f1f5f9]">
      <Navbar
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((v) => !v)}
        skip3D={skip3D}
        onToggleSkip3D={() => setSkip3D((v) => !v)}
      />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                reducedMotion={reducedMotion}
                skip3D={skip3D}
                onToggleSkip3D={() => setSkip3D((v) => !v)}
                onToggleReducedMotion={() => setReducedMotion((v) => !v)}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/mission" element={<MissionPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/open-source" element={<OpenSourcePage />} />
          <Route
            path="/impact"
            element={
              <ImpactPage
                reducedMotion={reducedMotion}
                skip3D={skip3D}
                onToggleSkip3D={() => setSkip3D((v) => !v)}
              />
            }
          />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-2xl px-4 py-24 text-center">
                <p className="font-mono text-xs tabular-nums text-[#d4af37]">404</p>
                <h1 className="mt-2 font-display text-3xl font-semibold text-white">
                  Page not found
                </h1>
                <p className="mt-3 text-sm text-slate-400">
                  The requested page does not exist on Mallik Group for Humanity.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-flex rounded-md bg-[#f8fafc] px-4 py-2 text-xs font-semibold text-[#040711] hover:bg-[#38bdf8]"
                >
                  Return home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      </div>
    </MotionConfig>
  );
}
