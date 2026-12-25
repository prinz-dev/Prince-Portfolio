import { useState } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Send } from 'lucide-react';
import type { ContactInquiry, PortfolioProfile } from '../data/defaultPortfolio';
import { validateContactForm, type ValidationErrors } from '../utils/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
  inquiries: ContactInquiry[];
  onSubmitInquiry: (inquiry: ContactInquiry) => void;
  onOpenExport: () => void;
}

const PROJECT_TYPES = [
  'Portfolio Website',
  'Landing Page',
  'Small Business Site',
  'Front-End Collaboration',
];

export default function ContactSection({
  profile,
  inquiries,
  onSubmitInquiry,
  onOpenExport,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm({ name, email, projectType, message });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setSubmittedName(null);
      return;
    }

    const cleanName = name.trim();
    onSubmitInquiry({
      id: `inq-${Date.now()}`,
      name: cleanName,
      email: email.trim(),
      projectType,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });

    setSubmittedName(cleanName);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-[#262433] bg-[#0B0A10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial contact info + export card */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#948FA5]">Contact</p>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#F5F4F9] text-balance sm:text-4xl"
              >
                Let’s build something bold and lasting.
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-[#B8B4C6]">
                {profile.availability}. Reach out directly by email or send a quick project note through the form.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-base font-semibold text-[#F5F4F9] underline decoration-[#7C6CF6] decoration-2 underline-offset-4 transition-colors hover:text-[#A295FF]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#2C293D] bg-[#13121A] px-3 py-1.5 text-xs font-medium text-[#B8B4C6] transition-colors hover:border-[#7C6CF6] hover:text-[#F5F4F9]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A295FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-5 pt-2 text-sm font-medium text-[#B8B4C6]">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F4F9]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F4F9]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#262433] bg-[#13121A] p-6">
              <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                Download as plain HTML, CSS &amp; JS
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B8B4C6]">
                Export a clean standalone dark-mode copy of this portfolio ready to host anywhere.
              </p>
              <button
                type="button"
                onClick={onOpenExport}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#2C293D] bg-[#1B1926] px-4 py-2 text-sm font-medium text-[#F5F4F9] whitespace-nowrap transition-colors hover:border-[#7C6CF6] hover:text-[#A295FF]"
              >
                <Code2 className="h-4 w-4" />
                Export HTML, CSS &amp; JS
              </button>
            </div>
          </div>

          {/* Right validated contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#262433] bg-[#13121A] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F5F4F9]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#0B0A10] px-3.5 py-2.5 text-sm text-[#F5F4F9] placeholder:text-[#746F85] focus:border-[#7C6CF6] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#F5F4F9]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#0B0A10] px-3.5 py-2.5 text-sm text-[#F5F4F9] placeholder:text-[#746F85] focus:border-[#7C6CF6] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-type" className="block text-sm font-medium text-[#F5F4F9]">
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#0B0A10] px-3.5 py-2.5 text-sm text-[#F5F4F9] focus:border-[#7C6CF6] focus:outline-none"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F5F4F9]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick overview of your timeline, goals, or site you have in mind."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#2C293D] bg-[#0B0A10] px-3.5 py-2.5 text-sm text-[#F5F4F9] placeholder:text-[#746F85] focus:border-[#7C6CF6] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6A5AE6]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submittedName && (
                  <p className="text-sm font-medium text-[#A295FF]" role="status">
                    Thanks, {submittedName}. Your message has been saved locally.
                  </p>
                )}
              </div>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-6 border-t border-[#262433] pt-5">
                <p className="text-xs font-medium text-[#948FA5]">
                  Recent saved notes ({inquiries.length})
                </p>
                <ul className="mt-3 divide-y divide-[#262433]">
                  {inquiries.slice(0, 3).map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-2.5 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-[#F5F4F9]">
                          {item.name} ·{' '}
                          <span className="font-normal text-[#948FA5]">{item.projectType}</span>
                        </p>
                        <p className="truncate text-xs text-[#B8B4C6]">{item.message}</p>
                      </div>
                      <span className="shrink-0 text-xs tabular-nums text-[#948FA5]">
                        {item.submittedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
