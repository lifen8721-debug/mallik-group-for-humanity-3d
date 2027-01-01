import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

const CONTRIBUTION_STEPS = [
  {
    step: '01',
    title: 'Inspect verified repositories',
    detail:
      'Review the repository directory below. Only verified GitHub URLs configured in environment variables are active.',
  },
  {
    step: '02',
    title: 'Open a clear issue',
    detail:
      'Document bugs, accessibility improvements, localisation ideas, or proposed features before starting large edits.',
  },
  {
    step: '03',
    title: 'Submit clean pull requests',
    detail:
      'Fork, work in a focused branch, keep TypeScript types strict, verify locally, and include concise test notes.',
  },
];

export function OpenSourcePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Open Source & Community"
        title="Build With Humanity"
        description="Developers, researchers, students, creators, and organisations are invited to participate through open engineering, clear documentation, and collaborative problem-solving."
      />

      {/* Three Core Open-Source Pillars */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="surface-card rounded-xl p-7">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">01</p>
          <h2 className="mt-3 font-display text-xl font-semibold text-white">
            Open-source philosophy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Knowledge improves when shared openly. Transparent codebases let communities audit
            security, translate tools locally, and learn real-world engineering standards.
          </p>
        </div>

        <div className="surface-card rounded-xl p-7">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">02</p>
          <h2 className="mt-3 font-display text-xl font-semibold text-white">
            Community collaboration
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Contributions extend beyond code: design critique, accessibility reviews, translation,
            documentation, and field insight from educators or farmers are equally valuable.
          </p>
        </div>

        <div className="surface-card rounded-xl p-7">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">03</p>
          <h2 className="mt-3 font-display text-xl font-semibold text-white">
            Ideas &amp; submissions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Have an idea for accessible education, sustainable agriculture, or public-utility
            tooling? Share structured proposals directly with the team.
          </p>
          <Link
            to="/contact?topic=idea-submission"
            className="mt-4 inline-flex items-center text-sm font-medium text-[#38bdf8] hover:underline"
          >
            Submit an idea →
          </Link>
        </div>
      </div>

      {/* Contribution Instructions */}
      <div className="mt-16 border-t hairline pt-12">
        <h2 className="font-display text-2xl font-semibold text-white">Contribution workflow</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {CONTRIBUTION_STEPS.map((item) => (
            <div key={item.step} className="space-y-2">
              <p className="font-mono text-xs tabular-nums text-[#38bdf8]">Step {item.step}</p>
              <h3 className="font-display text-lg font-medium text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Repository Directory */}
      <div className="surface-card mt-16 rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Repository directory
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Proposed flagship repository:{' '}
              <span className="font-mono text-slate-200">{siteConfig.proposedRepoName}</span>
            </p>
          </div>
          {siteConfig.contact.githubOrgUrl ? (
            <a
              href={siteConfig.contact.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#f8fafc] px-4 py-2 text-xs font-semibold text-[#040711] hover:bg-[#38bdf8] whitespace-nowrap shrink-0"
            >
              <span>GitHub organisation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-slate-500">
              Organisation URL pending (VITE_GITHUB_ORG_URL)
            </span>
          )}
        </div>

        <ul className="divide-y divide-slate-800/70">
          {siteConfig.projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-wrap items-center justify-between gap-4 py-4"
            >
              <div>
                <p className="text-sm font-medium text-white">{project.name}</p>
                <p className="text-xs text-slate-400">
                  {project.category} · {project.status}
                </p>
              </div>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#38bdf8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Open repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                  Verified repository link pending
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
