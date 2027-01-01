import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ProjectCard } from '../components/ProjectCard';

const EarthScene = lazy(() =>
  import('../components/EarthScene').then((m) => ({ default: m.EarthScene }))
);

interface HomePageProps {
  reducedMotion: boolean;
  skip3D: boolean;
  onToggleSkip3D: () => void;
  onToggleReducedMotion: () => void;
}

export function HomePage({
  reducedMotion,
  skip3D,
  onToggleSkip3D,
  onToggleReducedMotion,
}: HomePageProps) {
  const verifiedProject = siteConfig.projects.find((p) => p.isVerifiedLive);
  const otherProjects = siteConfig.projects.filter((p) => !p.isVerifiedLive);

  return (
    <div>
      {/* Cinematic 3D Hero */}
      <section className="relative overflow-hidden border-b hairline bg-[#040711]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 42%, rgba(37, 99, 235, 0.16), transparent 52%), radial-gradient(circle at 18% 12%, rgba(212, 175, 55, 0.06), transparent 36%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-16">
          {/* Editorial Copy Zone */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="z-10 lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.06em] text-[#d4af37]">
              Global digital headquarters · {siteConfig.editionLabel}
            </p>

            <h1
              className="mt-4 font-display font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)', lineHeight: 1.06 }}
            >
              {siteConfig.heroHeadline}
            </h1>

            <p className="mt-4 font-display text-xl font-medium text-[#38bdf8] sm:text-2xl">
              {siteConfig.heroSubheadline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              {siteConfig.brandMessage}
            </p>

            {/* Primary Hero Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/mission"
                className="inline-flex items-center justify-center rounded-md bg-[#f8fafc] px-5 py-2.5 text-sm font-semibold text-[#040711] transition-colors hover:bg-[#38bdf8] whitespace-nowrap shrink-0"
              >
                Explore Our Mission
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-md border border-slate-600/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] whitespace-nowrap shrink-0"
              >
                Discover Our Projects
              </Link>

              <Link
                to="/open-source"
                className="inline-flex items-center justify-center rounded-md border border-[#d4af37]/45 px-5 py-2.5 text-sm font-medium text-[#e2c56c] transition-colors hover:border-[#d4af37] hover:text-white whitespace-nowrap shrink-0"
              >
                Join the Movement
              </Link>
            </div>

            {/* Quiet Accessibility Utility Row */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
              <button
                type="button"
                onClick={onToggleSkip3D}
                className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
              >
                {skip3D ? 'Enable 3D globe' : 'Skip 3D / use 2D view'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleReducedMotion}
                className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
              >
                {reducedMotion ? 'Motion reduced' : 'Reduce motion'}
              </button>
              <span aria-hidden="true">·</span>
              <span>Drag globe to rotate</span>
            </div>
          </motion.div>

          {/* Dominant 3D Earth Viewport */}
          <div className="relative h-[360px] w-full sm:h-[460px] lg:col-span-6 lg:h-[580px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl border hairline bg-[#060c1a] text-sm text-slate-400">
                  Preparing 3D Earth experience…
                </div>
              }
            >
              <EarthScene
                reducedMotion={reducedMotion}
                skip3D={skip3D}
                onSwitchTo2D={onToggleSkip3D}
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Core Philosophy Strip */}
      <section className="border-b hairline bg-[#050a16]">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-800/70 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {siteConfig.corePhilosophy.map((statement, idx) => (
            <div key={statement} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="font-mono text-xs tabular-nums text-[#d4af37]">0{idx + 1}</p>
              <p className="mt-2 font-display text-lg font-medium leading-snug text-white">
                {statement}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Project Universe */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#d4af37]">
              Global project universe
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Five initiatives with honest operational status
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Verified live deployments are clearly distinguished from initiatives still in
              development or planning.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38bdf8] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            <span>Explore all initiatives</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Featured Verified Live Initiative */}
        {verifiedProject && (
          <div className="mt-10">
            <ProjectCard project={verifiedProject} featured />
          </div>
        )}

        {/* Remaining 4 Initiatives */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Mission Statement & Pillars Band */}
      <section className="border-y hairline bg-[#050a16]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.06em] text-[#d4af37]">Our mission</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Better systems built around human dignity
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {siteConfig.missionStatement}
              </p>
              <Link
                to="/mission"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#38bdf8] transition-colors hover:text-white"
              >
                <span>Read the full mission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-slate-800/70 lg:col-span-7">
              {siteConfig.missionPillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid gap-2 py-5 first:pt-0 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#d4af37] sm:col-span-1">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-lg font-medium text-white sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400 sm:col-span-7">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Source Callout */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border hairline bg-[#080f1f] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.06em] text-[#d4af37]">
              Open source &amp; community
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
              Build With Humanity
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Developers, researchers, students, creators, and organisations can collaborate on
              open-source standards, accessibility improvements, and ideas for public benefit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              to="/open-source"
              className="inline-flex items-center justify-center rounded-md bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#040711] transition-colors hover:bg-white whitespace-nowrap shrink-0"
            >
              Get involved
            </Link>
            <Link
              to="/founder"
              className="inline-flex items-center justify-center rounded-md border border-slate-600/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white hover:text-white whitespace-nowrap shrink-0"
            >
              Founder’s note
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
