import { FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from '../components/SectionHeader';

const INQUIRY_CATEGORIES = [
  'Partnership enquiry',
  'Developer collaboration',
  'Media enquiry',
  'Idea submission',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const projectParam = searchParams.get('project');
  const topicParam = searchParams.get('topic');

  const initialCategory =
    topicParam === 'idea-submission'
      ? 'Idea submission'
      : projectParam
        ? 'Developer collaboration'
        : 'Partnership enquiry';

  const initialMessage = projectParam
    ? `I would like to collaborate on ${projectParam}.`
    : topicParam === 'research'
      ? 'I would like to discuss a research collaboration.'
      : '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [message, setMessage] = useState(initialMessage);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'info' | 'success' | 'error';
    text: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        tone: 'error',
        text: 'Please complete your name, email address, and message before submitting.',
      });
      return;
    }

    if (!siteConfig.contact.formEndpoint) {
      setFeedback({
        tone: 'info',
        text: 'Frontend demonstration mode: No backend form endpoint is connected yet (set VITE_CONTACT_FORM_ENDPOINT to enable live submissions). Your message was validated locally and was not transmitted.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const response = await fetch(siteConfig.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          message: message.trim(),
        }),
      });
      if (!response.ok) {
        throw new Error(`Endpoint returned HTTP ${response.status}`);
      }
      setFeedback({
        tone: 'success',
        text: 'Your enquiry has been sent successfully.',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setFeedback({
        tone: 'error',
        text:
          err instanceof Error
            ? `Submission failed: ${err.message}`
            : 'Unable to submit right now. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        kicker="Contact & Collaboration"
        title="Connect with Mallik Group for Humanity"
        description="Get in touch for partnerships, open-source developer collaboration, media enquiries, or new ideas."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        {/* Left: Honest Contact Placeholders & Security Guidance */}
        <div className="space-y-8 lg:col-span-5">
          <dl className="divide-y divide-slate-800/70 border-y hairline">
            <div className="py-5">
              <dt className="text-xs font-medium text-slate-400">Official email</dt>
              <dd className="mt-1.5 text-sm text-white">
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[#38bdf8] hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    Placeholder — configure{' '}
                    <code className="font-mono text-xs text-slate-200">VITE_CONTACT_EMAIL</code>
                  </span>
                )}
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-xs font-medium text-slate-400">GitHub profile</dt>
              <dd className="mt-1.5 text-sm text-white">
                {siteConfig.contact.githubOrgUrl ? (
                  <a
                    href={siteConfig.contact.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#38bdf8] hover:underline"
                  >
                    <span>{siteConfig.contact.githubOrgUrl}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-slate-400">
                    Placeholder — configure{' '}
                    <code className="font-mono text-xs text-slate-200">VITE_GITHUB_ORG_URL</code>
                  </span>
                )}
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-xs font-medium text-slate-400">Verified social channels</dt>
              <dd className="mt-2.5 space-y-2">
                {siteConfig.contact.socialChannels.map((channel) => (
                  <div
                    key={channel.label}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-slate-200">{channel.label}</span>
                    {channel.url ? (
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#38bdf8] hover:underline"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">{channel.placeholderNote}</span>
                    )}
                  </div>
                ))}
              </dd>
            </div>
          </dl>

          <div className="surface-card rounded-xl p-5">
            <h2 className="font-display text-sm font-semibold text-[#d4af37]">
              Connecting a secure contact backend
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Never place SMTP credentials, private tokens, or API keys in frontend code. To
              enable live form delivery, deploy a serverless endpoint (such as Netlify Functions,
              Cloudflare Workers, or an Express API route) and set{' '}
              <code className="font-mono text-slate-200">VITE_CONTACT_FORM_ENDPOINT</code> to its
              public HTTPS URL.
            </p>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="surface-card rounded-xl p-6 sm:p-8" noValidate>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b hairline pb-4">
              <h2 className="font-display text-xl font-semibold text-white">Send an enquiry</h2>
              {!siteConfig.contact.formEndpoint && (
                <span className="text-xs text-[#e2c56c]">Frontend demonstration mode</span>
              )}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-md border border-slate-700 bg-[#040711] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38bdf8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="mt-2 w-full rounded-md border border-slate-700 bg-[#040711] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38bdf8] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-category" className="block text-xs font-medium text-slate-300">
                Enquiry type
              </label>
              <select
                id="contact-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 w-full rounded-md border border-slate-700 bg-[#040711] px-3.5 py-2.5 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
              >
                {INQUIRY_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share how you would like to collaborate..."
                className="mt-2 w-full rounded-md border border-slate-700 bg-[#040711] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38bdf8] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 rounded-md border px-4 py-3 text-xs leading-relaxed ${
                  feedback.tone === 'success'
                    ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                    : feedback.tone === 'error'
                      ? 'border-rose-500/40 bg-rose-950/40 text-rose-200'
                      : 'border-sky-500/40 bg-sky-950/40 text-sky-200'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#f8fafc] px-5 py-2.5 text-sm font-semibold text-[#040711] transition-colors hover:bg-[#38bdf8] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {submitting ? 'Submitting…' : 'Submit enquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
