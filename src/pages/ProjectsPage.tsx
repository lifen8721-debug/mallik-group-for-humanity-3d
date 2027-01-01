import { KeyboardEvent, useRef, useState } from 'react';
import { siteConfig, type ProjectStatus } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All initiatives' },
  { value: 'Live (Verified)', label: 'Live (Verified)' },
  { value: 'Development in Progress', label: 'In development' },
  { value: 'Concept & Planning', label: 'Concept & planning' },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filtered =
    filter === 'all'
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.status === filter);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % FILTERS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + FILTERS.length) % FILTERS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = FILTERS.length - 1;
    else return;

    e.preventDefault();
    setFilter(FILTERS[nextIndex].value);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeader
          kicker="Global project universe"
          title="Five initiatives shaping the ecosystem"
          description="Only verified HTTPS URLs and repositories are linked as active. Unverified destinations are explicitly labelled so no control misleads visitors."
        />

        {/* Keyboard-accessible segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border hairline bg-[#070e1d] p-1"
        >
          {FILTERS.map((item, idx) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`projects-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="projects-tabpanel"
                tabIndex={active ? 0 : -1}
                onClick={() => setFilter(item.value)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0f1d38] text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="projects-tabpanel"
        role="tabpanel"
        aria-labelledby={`projects-tab-${Math.max(0, FILTERS.findIndex((f) => f.value === filter))}`}
        className="mt-12 grid gap-6 md:grid-cols-2"
      >
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 rounded-xl border hairline bg-[#080f1f] p-10 text-center">
          <p className="text-sm text-slate-400">No initiatives currently match this filter.</p>
        </div>
      )}
    </div>
  );
}
