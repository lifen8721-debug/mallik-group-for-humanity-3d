import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import type { ProjectItem } from '../config/siteConfig';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-xl ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Visual Portal Header (16:9 with resilient fallback) */}
      <div
        className={`relative aspect-video overflow-hidden bg-[#060c1a] ${
          featured ? 'lg:col-span-6 lg:aspect-auto lg:h-full' : ''
        }`}
      >
        {!imgFailed ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${project.accentHex}26, #060c1a 72%)`,
            }}
          >
            <Globe2 className="h-7 w-7 text-slate-400" aria-hidden="true" />
            <span className="font-display text-sm font-medium text-slate-200">{project.name}</span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080f1f] via-[#080f1f]/20 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          {/* Zero-pill unboxed metadata with typographic separator */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span className="font-mono tabular-nums text-[#d4af37]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className={project.isVerifiedLive ? 'text-[#38bdf8]' : 'text-slate-300'}>
              {project.status}
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {project.name}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {featured ? project.description : project.summary}
          </p>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Focus: {project.focusAreas.join(' · ')}
          </p>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
            {project.verificationNote}
          </p>
        </div>

        {/* Actions: Honest links only — never make inactive placeholders look clickable */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#38bdf8] transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Live website</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-slate-500 whitespace-nowrap shrink-0">
                Website pending verification
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-[#38bdf8] whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-slate-500 whitespace-nowrap shrink-0">
                Repo pending
              </span>
            )}
          </div>

          <Link
            to={`/contact?project=${encodeURIComponent(project.name)}`}
            className="text-xs font-medium text-[#d4af37] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            Collaborate →
          </Link>
        </div>
      </div>
    </article>
  );
}
