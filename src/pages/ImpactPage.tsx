import { Suspense, lazy, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

const EarthScene = lazy(() =>
  import('../components/EarthScene').then((m) => ({ default: m.EarthScene }))
);

interface ImpactPageProps {
  reducedMotion: boolean;
  skip3D: boolean;
  onToggleSkip3D: () => void;
}

export function ImpactPage({ reducedMotion, skip3D, onToggleSkip3D }: ImpactPageProps) {
  const [selectedId, setSelectedId] = useState(siteConfig.networkDomains[0].id);

  const selectedDomain =
    siteConfig.networkDomains.find((d) => d.id === selectedId) ?? siteConfig.networkDomains[0];

  const markers = useMemo(
    () =>
      siteConfig.networkDomains.map((d) => ({
        id: d.id,
        label: d.title,
        coords: d.coords,
        accentHex: d.classification.includes('Active Live') ? '#38BDF8' : '#D4AF37',
      })),
    []
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Global innovation network"
        title="Six thematic domains connected without borders"
        description="Select a domain to rotate the globe smoothly toward its conceptual collaboration marker. Points illustrate thematic vision—not physical offices, branches, or staff locations."
      />

      <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
        {/* Interactive 3D Globe */}
        <div className="flex flex-col lg:col-span-6">
          <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center rounded-2xl border hairline bg-[#060c1a] text-sm text-slate-400">
                  Loading global network globe…
                </div>
              }
            >
              <EarthScene
                reducedMotion={reducedMotion}
                skip3D={skip3D}
                markers={markers}
                activeCoords={selectedDomain.coords}
                onSelectMarker={(id) => {
                  if (siteConfig.networkDomains.some((d) => d.id === id)) {
                    setSelectedId(id);
                  }
                }}
                compact
                onSwitchTo2D={onToggleSkip3D}
              />
            </Suspense>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">
            Active marker: <span className="text-slate-300">{selectedDomain.title}</span> ·{' '}
            <span className="font-mono tabular-nums">
              {selectedDomain.coords[0].toFixed(2)}°, {selectedDomain.coords[1].toFixed(2)}°
            </span>
          </p>
        </div>

        {/* Domain Selector List */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div className="divide-y divide-slate-800/70 border-y hairline" role="listbox" aria-label="Innovation network domains">
            {siteConfig.networkDomains.map((domain) => {
              const active = domain.id === selectedDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => setSelectedId(domain.id)}
                  className={`block w-full px-4 py-4 text-left transition-colors ${
                    active ? 'bg-[#0b162e]' : 'hover:bg-[#070f21]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className={`font-display text-lg font-medium ${
                        active ? 'text-[#38bdf8]' : 'text-white'
                      }`}
                    >
                      {domain.title}
                    </span>
                    <span className="text-xs text-[#d4af37]">{domain.classification}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {domain.summary}
                  </p>
                  {active && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span>{domain.detail}</span>
                      {domain.linkedInitiative && (
                        <>
                          <span aria-hidden="true">·</span>
                          <Link
                            to="/projects"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#38bdf8] hover:underline"
                          >
                            Initiative: {domain.linkedInitiative}
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-slate-400">
            Transparency note: Mallik Group for Humanity does not claim physical headquarters,
            regional offices, or confirmed partner organisations that have not been verified.
          </p>
        </div>
      </div>
    </div>
  );
}
