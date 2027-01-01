import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

export function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Innovation & Research"
        title="Applied research tracks and open exploration"
        description="We separate live production experimentation from early-stage concepts without claiming unverified breakthroughs, awards, or publications."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {siteConfig.researchTracks.map((track) => (
          <article key={track.index} className="surface-card flex flex-col justify-between rounded-xl p-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-mono tabular-nums text-[#d4af37]">{track.index}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#38bdf8]">{track.status}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                {track.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {track.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 border-t hairline pt-10">
        <h2 className="font-display text-xl font-semibold text-white">
          Open to collaborative inquiry
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Students, educators, and independent researchers interested in exploring any track above
          can share proposals or technical notes through our collaboration channel.
        </p>
        <Link
          to="/contact?topic=research"
          className="mt-5 inline-flex items-center rounded-md border border-[#d4af37]/45 px-4 py-2 text-sm font-medium text-[#e2c56c] transition-colors hover:border-[#d4af37] hover:text-white"
        >
          Propose a research collaboration
        </Link>
      </div>
    </div>
  );
}
