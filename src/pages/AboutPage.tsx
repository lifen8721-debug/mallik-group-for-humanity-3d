import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="About Mallik Group"
        title="Technology and collaboration dedicated to lasting human value"
        description={siteConfig.brandMessage}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="max-w-prose text-base leading-relaxed text-slate-300">
            Mallik Group for Humanity is a global technology and humanitarian innovation movement
            founded by {siteConfig.founder.name}. Rather than pursuing hype or inflated metrics,
            we focus on practical initiatives across education, agriculture, sustainability, and
            open-source software engineering.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-slate-300">
            Credibility starts with honesty. Every project portal on this platform clearly
            identifies whether a deployment is already live and verified or remains in development
            and planning. Unverified URLs, repositories, partnerships, and achievements are never
            invented.
          </p>

          <div className="pt-4">
            <h2 className="font-display text-xl font-semibold text-white">Core principles</h2>
            <ol className="mt-4 divide-y divide-slate-800/70 border-y hairline">
              {siteConfig.corePhilosophy.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-4 py-4">
                  <span className="font-mono text-xs tabular-nums text-[#d4af37]">0{idx + 1}</span>
                  <span className="text-base text-slate-100">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="surface-card rounded-xl p-7">
            <p className="text-xs font-medium tracking-[0.06em] text-[#38bdf8]">
              Preservation record
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-white">
              Existing live platform
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {siteConfig.existingPlatformPreservation.summary}
            </p>

            <ul className="mt-5 space-y-2 border-t hairline pt-5 text-sm text-slate-400">
              {siteConfig.existingPlatformPreservation.observedCapabilities.map((cap) => (
                <li key={cap} className="flex items-baseline gap-2">
                  <span className="text-[#d4af37]" aria-hidden="true">
                    ·
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t hairline pt-5">
              <a
                href={siteConfig.existingPlatformPreservation.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#38bdf8] hover:underline"
              >
                <span>Open Shikshya Global AI</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/projects"
                className="text-sm font-medium text-slate-300 hover:text-white"
              >
                View all initiatives
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
