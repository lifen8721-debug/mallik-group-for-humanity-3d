import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  skip3D: boolean;
  onToggleSkip3D: () => void;
}

const PRIMARY_NAV = [
  { to: '/mission', label: 'Mission' },
  { to: '/projects', label: 'Projects' },
  { to: '/impact', label: 'Network' },
  { to: '/open-source', label: 'Open Source' },
  { to: '/founder', label: 'Founder' },
];

const ALL_PAGES = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Mallik Group' },
  { to: '/mission', label: 'Our Mission' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Innovation & Research' },
  { to: '/open-source', label: 'Open Source' },
  { to: '/impact', label: 'Global Impact' },
  { to: '/founder', label: 'Founder' },
  { to: '/policies', label: 'Inclusion & Accessibility Policy' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({
  reducedMotion,
  onToggleReducedMotion,
  skip3D,
  onToggleSkip3D,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b hairline bg-[#040711]/95">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#38bdf8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#040711]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-semibold tracking-tight text-white transition-colors hover:text-[#38bdf8] whitespace-nowrap shrink-0"
        >
          {siteConfig.brandWordmark}
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#d4af37]'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden rounded-md bg-[#f8fafc] px-4 py-2 text-xs font-semibold text-[#040711] transition-colors hover:bg-[#38bdf8] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Contact
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700/80 text-slate-200 transition-colors hover:border-slate-500 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with all 9 pages & accessibility preferences */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t hairline bg-[#050a16] px-4 py-5 lg:hidden"
        >
          <nav aria-label="All Pages" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {ALL_PAGES.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0e1830] text-[#38bdf8]'
                      : 'text-slate-300 hover:bg-[#0a1224] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap gap-2 border-t hairline pt-4">
            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              className="rounded-md border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
            >
              {reducedMotion ? 'Motion: Reduced' : 'Motion: Standard'}
            </button>
            <button
              type="button"
              onClick={onToggleSkip3D}
              aria-pressed={skip3D}
              className="rounded-md border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
            >
              {skip3D ? '2D mode active' : 'Switch to 2D mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
