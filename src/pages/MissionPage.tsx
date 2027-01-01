import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

export function MissionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Our Mission"
        title="Why Mallik Group exists"
        description={siteConfig.missionStatement}
      />

      <div className="mt-14 divide-y divide-slate-800/70 border-y hairline">
        {siteConfig.missionPillars.map((pillar) => (
          <article
            key={pillar.index}
            className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <p className="font-mono text-sm tabular-nums text-[#d4af37] md:col-span-2">
              Pillar {pillar.index}
            </p>
            <h2 className="font-display text-2xl font-semibold text-white md:col-span-4">
              {pillar.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 md:col-span-6">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-xl text-sm leading-relaxed text-slate-400">
          “{siteConfig.closingTagline}”
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/policies"
            className="inline-flex items-center rounded-md border border-[#d4af37]/45 px-5 py-2.5 text-sm font-medium text-[#e2c56c] transition-colors hover:border-[#d4af37] hover:text-white whitespace-nowrap shrink-0"
          >
            Inclusion &amp; accessibility policy
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center rounded-md bg-[#f8fafc] px-5 py-2.5 text-sm font-semibold text-[#040711] transition-colors hover:bg-[#38bdf8] whitespace-nowrap shrink-0"
          >
            Discover our projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md border border-slate-600/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] whitespace-nowrap shrink-0"
          >
            Collaborate with us
          </Link>
        </div>
      </div>
    </div>
  );
}
