import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t hairline bg-[#03060f]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold tracking-tight text-white">
              {siteConfig.brandName}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {siteConfig.brandMessage}
            </p>
            <p className="mt-4 text-xs font-medium text-[#d4af37]">
              “{siteConfig.closingTagline}”
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold text-slate-200">Organisation</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/mission" className="hover:text-white transition-colors">Our Mission</Link></li>
              <li><Link to="/founder" className="hover:text-white transition-colors">Founder</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold text-slate-200">Initiatives</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/research" className="hover:text-white transition-colors">Research</Link></li>
              <li><Link to="/open-source" className="hover:text-white transition-colors">Open Source</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Global Impact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-slate-200">Verified Channels</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href={siteConfig.existingReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#38bdf8] hover:underline"
                >
                  <span>Shikshya Global AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/policies" className="hover:text-white transition-colors">
                  Inclusion &amp; Accessibility
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Collaboration
                </Link>
              </li>
              {siteConfig.contact.githubOrgUrl ? (
                <li>
                  <a
                    href={siteConfig.contact.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ) : (
                <li className="text-xs text-slate-500">
                  GitHub profile URL pending configuration
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t hairline pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Founded by {siteConfig.founder.name}.
          </p>
          <p>
            Unverified URLs, achievements, and contact details are never fabricated.
          </p>
        </div>
      </div>
    </footer>
  );
}
