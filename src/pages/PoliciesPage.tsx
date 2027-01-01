import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

export function PoliciesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Policies & Standards"
        title="Anti-Discrimination, Inclusion and Accessibility"
        description="Mallik Group for Humanity is committed to welcoming every person with dignity, keeping ordinary educational access free from unnecessary biometric barriers, and building interfaces usable by everyone."
      />

      <div className="mt-14 divide-y divide-slate-800/70 border-y hairline">
        {/* Section 1: Equality, Human Dignity & Anti-Discrimination */}
        <section className="py-10" aria-labelledby="policy-equality">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">01</p>
          <h2 id="policy-equality" className="mt-2 font-display text-2xl font-semibold text-white">
            Equality, Human Dignity &amp; Non-Discrimination
          </h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-slate-300">
            Participation in Mallik Group for Humanity initiatives, open-source discussions, and
            public educational resources must be free from discrimination, harassment, or unfair
            exclusion. Every contributor, learner, farmer, educator, and visitor deserves equal
            respect regardless of race, ethnicity, caste, nationality, language, religion or belief,
            gender, sexual orientation, age, disability, or socioeconomic background.
          </p>
          <ul className="mt-5 max-w-prose space-y-2.5 text-sm leading-relaxed text-slate-400">
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>
                Plain, respectful international English and multilingual accessibility are
                prioritised wherever feasible.
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>
                No contributor or learner is expected to disclose sensitive personal identity
                traits to ask questions or learn.
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>
                Project status and limitations are communicated honestly so communities can make
                informed decisions.
              </span>
            </li>
          </ul>
        </section>

        {/* Section 2: Privacy & Non-Biometric Educational Access */}
        <section className="py-10" aria-labelledby="policy-biometrics">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">02</p>
          <h2 id="policy-biometrics" className="mt-2 font-display text-2xl font-semibold text-white">
            Minimum-Data &amp; Non-Biometric Educational Access
          </h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-slate-300">
            Ordinary educational access must not require unnecessary biometric data. Learners,
            students, and community members should be able to read materials, explore public
            resources, and participate in standard learning experiences without mandatory facial
            recognition, fingerprints, iris scans, voiceprints, or continuous camera surveillance.
          </p>
          <ul className="mt-5 max-w-prose space-y-2.5 text-sm leading-relaxed text-slate-400">
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#38bdf8]" aria-hidden="true">·</span>
              <span>
                <strong className="font-medium text-slate-200">No mandatory biometrics:</strong>{' '}
                Core educational and informational tools must remain accessible using standard,
                non-biometric interactions (text, keyboard, touch, or optional audio).
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#38bdf8]" aria-hidden="true">·</span>
              <span>
                <strong className="font-medium text-slate-200">Data minimisation:</strong> Collect
                only what is genuinely necessary for a requested feature, and avoid retaining
                sensitive personal identifiers without explicit, informed, revocable consent.
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#38bdf8]" aria-hidden="true">·</span>
              <span>
                <strong className="font-medium text-slate-200">Separate live deployments:</strong>{' '}
                Where external live services such as{' '}
                <a
                  href={siteConfig.existingReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#38bdf8] hover:underline"
                >
                  Shikshya Global AI
                </a>{' '}
                offer optional voice or file features, those features should remain strictly
                opt-in with clear alternatives.
              </span>
            </li>
          </ul>
        </section>

        {/* Section 3: Accessibility Commitment */}
        <section className="py-10" aria-labelledby="policy-accessibility">
          <p className="font-mono text-xs tabular-nums text-[#d4af37]">03</p>
          <h2
            id="policy-accessibility"
            className="mt-2 font-display text-2xl font-semibold text-white"
          >
            Digital Accessibility Standards
          </h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-slate-300">
            We design this platform to work across mobile phones, tablets, desktops, assistive
            technologies, and ordinary internet connections, guided by WCAG 2.1 Level AA principles.
          </p>
          <ul className="mt-5 max-w-prose space-y-2.5 text-sm leading-relaxed text-slate-400">
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>Semantic HTML landmarks, descriptive heading hierarchy, and skip-to-content navigation.</span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>Full keyboard navigation with visible focus outlines and Escape-key dismissal for menus.</span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>Respect for operating-system <code className="font-mono text-xs text-slate-200">prefers-reduced-motion</code> settings plus an explicit in-app motion toggle.</span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>A lightweight 2D globe alternative whenever users opt out of 3D or WebGL is unavailable.</span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="text-[#d4af37]" aria-hidden="true">·</span>
              <span>Status labels paired with explicit text rather than colour alone.</span>
            </li>
          </ul>
          <p className="mt-5 max-w-prose text-xs leading-relaxed text-slate-500">
            Audit note: Automated build and TypeScript checks are executed here; formal manual
            screen-reader testing (NVDA, VoiceOver, TalkBack) and full Lighthouse scoring should be
            performed against your deployed preview site before asserting formal compliance.
          </p>
        </section>
      </div>

      {/* Feedback & Reporting */}
      <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-relaxed text-slate-400">
          Encountered an accessibility barrier or inclusion concern? Let us know so it can be
          reviewed and improved.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact?topic=accessibility"
            className="inline-flex items-center justify-center rounded-md bg-[#f8fafc] px-5 py-2.5 text-sm font-semibold text-[#040711] transition-colors hover:bg-[#38bdf8] whitespace-nowrap shrink-0"
          >
            Report a barrier
          </Link>
          <Link
            to="/mission"
            className="inline-flex items-center justify-center rounded-md border border-slate-600/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] whitespace-nowrap shrink-0"
          >
            Back to mission
          </Link>
        </div>
      </div>
    </div>
  );
}
