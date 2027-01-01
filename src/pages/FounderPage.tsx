import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

export function FounderPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Founder"
        title={siteConfig.founder.name}
        description={siteConfig.founder.role}
      />

      <figure className="mt-14 border-y hairline py-12 sm:py-16">
        <blockquote className="font-display text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
          “{siteConfig.founder.message}”
        </blockquote>
        <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-medium text-[#d4af37]">{siteConfig.founder.name}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-400">Founder, Mallik Group for Humanity</span>
        </figcaption>
      </figure>

      <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <p className="max-w-xl text-xs leading-relaxed text-slate-400">
          {siteConfig.founder.editorialNote}
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-md border border-slate-600/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] whitespace-nowrap shrink-0"
        >
          Reach out for collaboration
        </Link>
      </div>
    </div>
  );
}
